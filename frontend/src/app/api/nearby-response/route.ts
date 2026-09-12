import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export interface NearbyUnit {
  name: string;
  type: 'FIRE' | 'POLICE' | 'DISTRICT_CONTROL';
  latitude: number;
  longitude: number;
  distanceKm: number;
}

export interface NearbyResponsePayload {
  fire: NearbyUnit | null;
  police: NearbyUnit | null;
  districtControl: NearbyUnit | null;
  resolved: boolean;
  error?: string;
}

// In-memory cache keyed by rounded coordinate pair
const responseCache = new Map<string, { timestamp: number; data: NearbyResponsePayload }>();
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

/**
 * Haversine formula for straight-line distance between two lat/lon pairs.
 * Returns distance in kilometers.
 */
function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

interface RawElement {
  name: string;
  lat: number;
  lon: number;
  amenity: string;
}

/**
 * Query OpenStreetMap Overpass API for nearby fire, police, and townhall amenities in a SINGLE call.
 * This avoids concurrency limits and timeouts.
 */
async function queryOverpassAll(lat: number, lon: number, radiusMeters = 60000): Promise<RawElement[]> {
  const query = `
    [out:json][timeout:15];
    (
      node["amenity"~"^(fire_station|police|townhall)$"](around:${radiusMeters},${lat},${lon});
      way["amenity"~"^(fire_station|police|townhall)$"](around:${radiusMeters},${lat},${lon});
    );
    out center 25;
  `;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 18000);

    const res = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      body: `data=${encodeURIComponent(query)}`,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'SanketSatelliteIntelligence/1.0',
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) return [];

    const data = await res.json();
    if (!data.elements || !Array.isArray(data.elements)) return [];

    return data.elements
      .map((el: any) => {
        const elLat = el.lat ?? el.center?.lat;
        const elLon = el.lon ?? el.center?.lon;
        const amenity = el.tags?.amenity || '';
        const name = el.tags?.name || el.tags?.['name:en'] || '';
        if (typeof elLat !== 'number' || typeof elLon !== 'number') return null;
        return { name, lat: elLat, lon: elLon, amenity };
      })
      .filter(Boolean) as RawElement[];
  } catch {
    return [];
  }
}

/**
 * Find the nearest result from Overpass results, calculating Haversine distance.
 */
function findNearest(
  results: Array<{ name: string; lat: number; lon: number }>,
  originLat: number,
  originLon: number,
  type: 'FIRE' | 'POLICE' | 'DISTRICT_CONTROL',
  fallbackLabel: string,
): NearbyUnit | null {
  if (results.length === 0) return null;

  let nearest: NearbyUnit | null = null;
  let minDist = Infinity;

  for (const r of results) {
    const dist = haversineKm(originLat, originLon, r.lat, r.lon);
    if (dist < minDist) {
      minDist = dist;
      nearest = {
        name: r.name || fallbackLabel,
        type,
        latitude: r.lat,
        longitude: r.lon,
        distanceKm: Math.round(dist * 10) / 10,
      };
    }
  }

  return nearest;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = parseFloat(searchParams.get('lat') || '');
  const lon = parseFloat(searchParams.get('lon') || '');

  if (isNaN(lat) || isNaN(lon)) {
    return NextResponse.json(
      { fire: null, police: null, districtControl: null, resolved: false, error: 'Invalid coordinates' } as NearbyResponsePayload,
      { status: 400 }
    );
  }

  // Check cache
  const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;
  const cached = responseCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return NextResponse.json(cached.data);
  }

  try {
    const elements = await queryOverpassAll(lat, lon, 60000);

    const fireResults = elements.filter((e) => e.amenity === 'fire_station');
    const policeResults = elements.filter((e) => e.amenity === 'police');
    const govResults = elements.filter((e) => e.amenity === 'townhall');

    const fire = findNearest(fireResults, lat, lon, 'FIRE', 'FIRE STATION');
    const police = findNearest(policeResults, lat, lon, 'POLICE', 'POLICE STATION');

    // District control: only resolve if Overpass returns a verified government office.
    let districtControl: NearbyUnit | null = null;
    const govFiltered = govResults.filter((r) => {
      if (!r.name) return false;
      const lower = r.name.toLowerCase();
      return (
        lower.includes('municipal') ||
        lower.includes('nagar') ||
        lower.includes('panchayat') ||
        lower.includes('collectorate') ||
        lower.includes('district') ||
        lower.includes('tehsil') ||
        lower.includes('taluk') ||
        lower.includes('corporation') ||
        lower.includes('office') ||
        lower.includes('block') ||
        lower.includes('government') ||
        lower.includes('gram') ||
        lower.includes('village') ||
        lower.includes('town hall') ||
        lower.includes('city hall')
      );
    });
    districtControl = findNearest(govFiltered, lat, lon, 'DISTRICT_CONTROL', 'DISTRICT OFFICE');

    const payload: NearbyResponsePayload = {
      fire,
      police,
      districtControl,
      resolved: true,
    };

    if (fire || police) {
      responseCache.set(cacheKey, { timestamp: Date.now(), data: payload });
    }

    return NextResponse.json(payload, {
      headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' },
    });
  } catch (err) {
    const errorPayload: NearbyResponsePayload = {
      fire: null,
      police: null,
      districtControl: null,
      resolved: false,
      error: 'Nearby response lookup failed',
    };
    return NextResponse.json(errorPayload);
  }
}
