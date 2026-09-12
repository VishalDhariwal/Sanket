'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';

export interface FireEvent {
  id: string | number;
  title: string;
  displayName?: string;
  city?: string;
  district?: string;
  state?: string;
  country?: string;
  countryCode?: string;
  location: string;
  latitude: number;
  longitude: number;
  type: string;
  date: string;
  time: string;
  coordinates: string;
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE';
  status: string;
  source: string;
  summary: string;
  image: string;
  bgPos: string;
  temp: string;
  frp: string;
  frpRaw?: number;
  satellite?: string;
  instrument?: string;
  confidence?: string;
  daynight?: string;
}


interface NearbyUnitData {
  name: string;
  distanceKm: number;
  latitude?: number;
  longitude?: number;
}

interface NearbyResponseData {
  fire: NearbyUnitData | null;
  police: NearbyUnitData | null;
  districtControl: NearbyUnitData | null;
  resolved: boolean;
}

interface LiveStatusState {
  isLive: boolean;
  statusText: string;
  lastUpdated: string;
  source: string;
  satellite: string;
}

const WEST = 68;
const EAST = 98;
const SOUTH = 6;
const NORTH = 38;

interface MapProjection {
  x: number;
  y: number;
  markerLeft: string;
  markerTop: string;
  clampLeft: string;
  clampTop: string;
  scale: number;
}

/**
 * Converts live FIRMS lat/lon into normalized India-map coordinates:
 * x = (longitude - WEST) / (EAST - WEST)
 * y = (NORTH - latitude) / (NORTH - SOUTH)
 *
 * Then calculates a dynamic regional raster crop scale & translation
 * so each card's satellite image is centered around its real detection location.
 */
function getMapProjection(latitude?: number, longitude?: number): MapProjection {
  const lat = typeof latitude === 'number' && !isNaN(latitude) ? latitude : 20.0;
  const lon = typeof longitude === 'number' && !isNaN(longitude) ? longitude : 78.0;

  const rawX = (lon - WEST) / (EAST - WEST);
  const rawY = (NORTH - lat) / (NORTH - SOUTH);

  const x = Math.min(1, Math.max(0, rawX));
  const y = Math.min(1, Math.max(0, rawY));

  const SCALE = 2.4;
  const minLeft = -(SCALE - 1) * 100;
  const minTop = -(SCALE - 1) * 100;
  const targetLeft = 50 - x * SCALE * 100;
  const targetTop = 50 - y * SCALE * 100;
  const clampLeft = Math.max(minLeft, Math.min(0, targetLeft));
  const clampTop = Math.max(minTop, Math.min(0, targetTop));

  return {
    x,
    y,
    markerLeft: `${(x * 100).toFixed(2)}%`,
    markerTop: `${(y * 100).toFixed(2)}%`,
    clampLeft: `${clampLeft.toFixed(2)}%`,
    clampTop: `${clampTop.toFixed(2)}%`,
    scale: SCALE,
  };
}

const FALLBACK_EVENTS: FireEvent[] = [
  {
    id: 'FALLBACK-01',
    title: 'Bandhavgarh, Madhya Pradesh',
    displayName: 'Bandhavgarh, Madhya Pradesh',
    city: 'Bandhavgarh',
    district: 'Umaria',
    state: 'Madhya Pradesh',
    country: 'India',
    location: 'Bandhavgarh, Madhya Pradesh',
    latitude: 23.2599,
    longitude: 77.4126,
    type: 'THERMAL ANOMALY',
    date: '2024-05-14',
    time: '14:22 UTC',
    coordinates: '23.2599° N, 77.4126° E',
    severity: 'HIGH',
    status: 'ARCHIVE RECORD',
    source: 'NASA FIRMS // Suomi NPP (ARCHIVE)',
    summary: 'Historical satellite-detected thermal anomaly recorded by NASA FIRMS archive. Ground verification completed.',
    image: '/maps/india-satellite.jpg',
    bgPos: '31.3% 46.1%',
    temp: '342.0 K',
    frp: '48.2 MW',
    frpRaw: 48.2,
    satellite: 'Suomi NPP',
    instrument: 'VIIRS',
    confidence: 'HIGH',
    daynight: 'DAY',
  },
  {
    id: 'FALLBACK-02',
    title: 'Haldia, West Bengal',
    displayName: 'Haldia, West Bengal',
    city: 'Haldia',
    district: 'Purba Medinipur',
    state: 'West Bengal',
    country: 'India',
    location: 'Haldia, West Bengal',
    latitude: 22.0667,
    longitude: 88.0698,
    type: 'THERMAL ANOMALY',
    date: '2024-04-22',
    time: '09:15 UTC',
    coordinates: '22.0667° N, 88.0698° E',
    severity: 'CRITICAL',
    status: 'ARCHIVE RECORD',
    source: 'NASA FIRMS // NOAA-20 (ARCHIVE)',
    summary: 'Historical satellite-detected thermal anomaly recorded by NASA FIRMS archive. Ground verification completed.',
    image: '/maps/india-satellite.jpg',
    bgPos: '66.9% 49.8%',
    temp: '368.0 K',
    frp: '62.4 MW',
    frpRaw: 62.4,
    satellite: 'NOAA-20',
    instrument: 'VIIRS',
    confidence: 'HIGH',
    daynight: 'DAY',
  },
  {
    id: 'FALLBACK-03',
    title: 'Pachpadra, Rajasthan',
    displayName: 'Pachpadra, Rajasthan',
    city: 'Pachpadra',
    district: 'Barmer',
    state: 'Rajasthan',
    country: 'India',
    location: 'Pachpadra, Rajasthan',
    latitude: 25.9286,
    longitude: 71.9147,
    type: 'THERMAL ANOMALY',
    date: '2024-06-03',
    time: '18:40 UTC',
    coordinates: '25.9286° N, 71.9147° E',
    severity: 'HIGH',
    status: 'ARCHIVE RECORD',
    source: 'NASA FIRMS // NOAA-20 (ARCHIVE)',
    summary: 'Historical satellite-detected thermal anomaly recorded by NASA FIRMS archive. Ground verification completed.',
    image: '/maps/india-satellite.jpg',
    bgPos: '13.0% 37.7%',
    temp: '355.0 K',
    frp: '54.1 MW',
    frpRaw: 54.1,
    satellite: 'NOAA-20',
    instrument: 'VIIRS',
    confidence: 'HIGH',
    daynight: 'NIGHT',
  },
  {
    id: 'FALLBACK-04',
    title: 'Faridabad, Haryana',
    displayName: 'Faridabad, Haryana',
    city: 'Faridabad',
    district: 'Faridabad',
    state: 'Haryana',
    country: 'India',
    location: 'Faridabad, Haryana',
    latitude: 28.4089,
    longitude: 77.3178,
    type: 'THERMAL ANOMALY',
    date: '2024-03-18',
    time: '21:05 UTC',
    coordinates: '28.4089° N, 77.3178° E',
    severity: 'MODERATE',
    status: 'ARCHIVE RECORD',
    source: 'NASA FIRMS // NOAA-21 (ARCHIVE)',
    summary: 'Historical satellite-detected thermal anomaly recorded by NASA FIRMS archive. Ground verification completed.',
    image: '/maps/india-satellite.jpg',
    bgPos: '31.1% 30.0%',
    temp: '338.0 K',
    frp: '39.8 MW',
    frpRaw: 39.8,
    satellite: 'NOAA-21',
    instrument: 'VIIRS',
    confidence: 'NOMINAL',
    daynight: 'NIGHT',
  },
  {
    id: 'FALLBACK-05',
    title: 'Nainital, Uttarakhand',
    displayName: 'Nainital, Uttarakhand',
    city: 'Nainital',
    district: 'Nainital',
    state: 'Uttarakhand',
    country: 'India',
    location: 'Nainital, Uttarakhand',
    latitude: 30.0668,
    longitude: 79.0193,
    type: 'THERMAL ANOMALY',
    date: '2024-04-09',
    time: '11:50 UTC',
    coordinates: '30.0668° N, 79.0193° E',
    severity: 'HIGH',
    status: 'ARCHIVE RECORD',
    source: 'NASA FIRMS // NOAA-21 (ARCHIVE)',
    summary: 'Historical satellite-detected thermal anomaly recorded by NASA FIRMS archive. Ground verification completed.',
    image: '/maps/india-satellite.jpg',
    bgPos: '36.7% 24.8%',
    temp: '349.0 K',
    frp: '51.7 MW',
    frpRaw: 51.7,
    satellite: 'NOAA-21',
    instrument: 'VIIRS',
    confidence: 'HIGH',
    daynight: 'DAY',
  },
];

const FILTER_TABS = [
  { id: 'ALL FIRES', label: 'ALL FIRES', pending: false },
  { id: 'FOREST FIRE', label: 'FOREST FIRE', pending: true },
  { id: 'INDUSTRIAL FIRE', label: 'INDUSTRIAL FIRE', pending: true },
  { id: 'AGRICULTURAL FIRE', label: 'AGRICULTURAL FIRE', pending: true },
  { id: 'URBAN FIRE', label: 'URBAN FIRE', pending: true },
  { id: 'LANDFILL FIRE', label: 'LANDFILL FIRE', pending: true },
] as const;

export default function GalleryPage() {
  const [events, setEvents] = useState<FireEvent[]>(FALLBACK_EVENTS);
  const [liveStatus, setLiveStatus] = useState<LiveStatusState>({
    isLive: false,
    statusText: 'CONNECTING...',
    lastUpdated: '',
    source: '',
    satellite: '',
  });
  const [activeFilter, setActiveFilter] = useState<string>('ALL FIRES');
  const [sortBy, setSortBy] = useState<'FRP' | 'LATEST' | 'OLDEST'>('FRP');
  const [sortOpen, setSortOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'GRID' | 'MAP'>('GRID');
  const nearbyClientCache = useRef(new Map<string, NearbyResponseData>());
  const [selectedEvent, setSelectedEvent] = useState<FireEvent | null>(null);
  const [nearbyResponse, setNearbyResponse] = useState<NearbyResponseData | null>(null);
  const [nearbyLoading, setNearbyLoading] = useState(false);
  const [responsePrepared, setResponsePrepared] = useState<boolean>(false);
  type TransmissionState = 'idle' | 'transmitting' | 'transmitted';
  const [transmissionState, setTransmissionState] = useState<TransmissionState>('idle');
  const [transmissionStep, setTransmissionStep] = useState<number>(0);
  const transmissionTimeoutsRef = useRef<NodeJS.Timeout[]>([]);

  const clearTransmissionTimers = () => {
    transmissionTimeoutsRef.current.forEach(clearTimeout);
    transmissionTimeoutsRef.current = [];
  };

  const handleTransmitPacket = () => {
    if (transmissionState !== 'idle') return;
    clearTransmissionTimers();
    setTransmissionState('transmitting');
    setTransmissionStep(0);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      // Deterministic sequence without packet motion
      const t1 = setTimeout(() => setTransmissionStep(1), 100);
      const t2 = setTimeout(() => setTransmissionStep(2), 200);
      const t3 = setTimeout(() => setTransmissionStep(3), 300);
      const t4 = setTimeout(() => setTransmissionStep(4), 400);
      const t5 = setTimeout(() => {
        setTransmissionStep(4);
        setTransmissionState('transmitted');
      }, 500);
      transmissionTimeoutsRef.current = [t1, t2, t3, t4, t5];
    } else {
      // Step 1: Incident data sent (at 400ms)
      const t1 = setTimeout(() => setTransmissionStep(1), 400);
      // Step 2: Fire response sent after packet travel (at 1300ms)
      const t2 = setTimeout(() => setTransmissionStep(2), 1300);
      // Step 3: Police response sent after packet travel (at 2200ms)
      const t3 = setTimeout(() => setTransmissionStep(3), 2200);
      // Step 4: District control status (at 2600ms)
      const t4 = setTimeout(() => setTransmissionStep(4), 2600);
      // Step 5: Final state (at 3000ms)
      const t5 = setTimeout(() => {
        setTransmissionState('transmitted');
      }, 3000);
      transmissionTimeoutsRef.current = [t1, t2, t3, t4, t5];
    }
  };

  // Fetch real NASA FIRMS data and server-side geocoded locations on mount
  useEffect(() => {
    let isMounted = true;
    async function fetchFires() {
      try {
        const res = await fetch('/api/fires');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (isMounted && data.fires && Array.isArray(data.fires)) {
          const mapped: FireEvent[] = data.fires.map((f: any, idx: number) => ({
            id: f.id || `FIRMS-${idx}`,
            title: f.title || f.displayName || 'LOCATION UNRESOLVED',
            displayName: f.displayName || f.title || 'LOCATION UNRESOLVED',
            city: f.city || '',
            district: f.district || '',
            state: f.state || '',
            country: f.country || '',
            countryCode: f.countryCode || '',
            location: f.location || f.displayName || f.coordinates,
            latitude: typeof f.latitude === 'number' ? f.latitude : parseFloat(f.latitude) || 20.0,
            longitude: typeof f.longitude === 'number' ? f.longitude : parseFloat(f.longitude) || 78.0,
            type: f.type || 'THERMAL ANOMALY',
            date: f.acqDate || '',
            time: f.acqTime || '',
            coordinates: f.coordinates || '',
            severity: f.severity || 'HIGH',
            status: f.status || 'ACTIVE DETECTION',
            source: f.source || 'NASA FIRMS // VIIRS',
            summary: f.summary || 'Satellite-detected thermal anomaly recorded by NASA FIRMS. Ground verification required.',
            image: f.image || '/maps/india-satellite.jpg',
            bgPos: f.bgPos || 'center center',
            temp: f.tempFormatted || `${f.brightness} K`,
            frp: f.frpFormatted || `${f.frp} MW`,
            frpRaw: typeof f.frp === 'number' ? f.frp : parseFloat(f.frp) || 0,
            satellite: f.satellite,
            instrument: f.instrument,
            confidence: f.confidence,
            daynight: f.daynight,
          }));

          setEvents(mapped);
          setLiveStatus({
            isLive: Boolean(data.isLive),
            statusText: data.statusText || (data.isLive ? 'NASA FIRMS // LIVE NRT' : 'NASA FIRMS // OFFLINE'),
            lastUpdated: data.lastUpdated || '',
            source: data.source || '',
            satellite: data.satellite || '',
          });
        }
      } catch {
        if (isMounted) {
          setLiveStatus({
            isLive: false,
            statusText: 'NASA FIRMS // OFFLINE',
            lastUpdated: '',
            source: 'USING FALLBACK DATA',
            satellite: '',
          });
        }
      }
    }

    fetchFires();
    return () => {
      isMounted = false;
    };
  }, []);


  // Fetch nearby response units when an event is selected
  useEffect(() => {
    setResponsePrepared(false);
    setTransmissionState('idle');
    setTransmissionStep(0);
    clearTransmissionTimers();
    if (!selectedEvent) {
      setNearbyResponse(null);
      return;
    }

    let isMounted = true;
    const lat = selectedEvent.latitude;
    const lon = selectedEvent.longitude;

    // Check client-side cache via ref to avoid duplicate fetches
    const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;
    const cachedData = nearbyClientCache.current.get(cacheKey);
    if (cachedData) {
      setNearbyResponse(cachedData);
      return;
    }

    setNearbyLoading(true);
    setNearbyResponse(null);

    fetch(`/api/nearby-response?lat=${lat}&lon=${lon}`)
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          const normalized: NearbyResponseData = {
            fire: data.fire ? {
              name: data.fire.name,
              distanceKm: data.fire.distanceKm,
              latitude: typeof data.fire.latitude === 'number' ? data.fire.latitude : parseFloat(data.fire.latitude),
              longitude: typeof data.fire.longitude === 'number' ? data.fire.longitude : parseFloat(data.fire.longitude),
            } : null,
            police: data.police ? {
              name: data.police.name,
              distanceKm: data.police.distanceKm,
              latitude: typeof data.police.latitude === 'number' ? data.police.latitude : parseFloat(data.police.latitude),
              longitude: typeof data.police.longitude === 'number' ? data.police.longitude : parseFloat(data.police.longitude),
            } : null,
            districtControl: data.districtControl ? {
              name: data.districtControl.name,
              distanceKm: data.districtControl.distanceKm,
              latitude: typeof data.districtControl.latitude === 'number' ? data.districtControl.latitude : parseFloat(data.districtControl.latitude),
              longitude: typeof data.districtControl.longitude === 'number' ? data.districtControl.longitude : parseFloat(data.districtControl.longitude),
            } : null,
            resolved: Boolean(data.resolved),
          };
          setNearbyResponse(normalized);
          nearbyClientCache.current.set(cacheKey, normalized);
          setNearbyLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setNearbyResponse({ fire: null, police: null, districtControl: null, resolved: false });
          setNearbyLoading(false);
        }
      });

    return () => {
      isMounted = false;
      clearTransmissionTimers();
    };
  }, [selectedEvent]);

  // Close panel on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEvent(null);
        setSortOpen(false);
        setResponsePrepared(false);
        setTransmissionState('idle');
        setTransmissionStep(0);
        clearTransmissionTimers();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter and Sort events
  const filteredEvents = useMemo(() => {
    const list = events.filter((event) => {
      if (activeFilter === 'ALL FIRES') return true;
      return event.type.toUpperCase() === activeFilter;
    });

    return list.sort((a, b) => {
      if (sortBy === 'FRP') {
        return (b.frpRaw ?? 0) - (a.frpRaw ?? 0);
      }
      const timeA = new Date(`${a.date}T${a.time.slice(0, 5)}:00Z`).getTime() || 0;
      const timeB = new Date(`${b.date}T${b.time.slice(0, 5)}:00Z`).getTime() || 0;
      return sortBy === 'LATEST' ? timeB - timeA : timeA - timeB;
    });
  }, [events, activeFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#040405] text-zinc-300 font-sans selection:bg-emerald-500/30">
      
      {/* ── TOP NAV ──────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 h-[60px] bg-[#06080d]/95 backdrop-blur-md border-b border-white/[0.06] z-30 flex items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full border border-zinc-600 flex items-center justify-center flex-shrink-0">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <div>
            <Link href="/" className="font-sans font-semibold text-[13px] tracking-[0.18em] text-zinc-100 uppercase leading-none hover:text-white transition-colors">
              SANKET
            </Link>
            <div className="font-mono text-[7px] tracking-[0.20em] text-zinc-500 uppercase leading-tight mt-0.5">
              SATELLITE THERMAL INTELLIGENCE SYSTEM
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center border border-zinc-800/80 bg-[#0a0c10] rounded px-3 py-1.5">
            <svg className="w-3.5 h-3.5 text-zinc-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search coords, sat..."
              className="bg-transparent text-[11px] text-white focus:outline-none w-36 placeholder-zinc-600 font-sans"
              readOnly
            />
          </div>

          {/* NASA FIRMS Live NRT Telemetry Status Indicator */}
          {liveStatus.isLive ? (
            <div className="flex items-center gap-2 border border-emerald-500/40 rounded px-2.5 py-1.5 bg-[#061410]/80">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[9px] tracking-[0.20em] text-emerald-300 uppercase font-semibold">
                NASA FIRMS // LIVE NRT
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 border border-amber-500/40 rounded px-2.5 py-1.5 bg-[#140e06]/80">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="font-mono text-[9px] tracking-[0.20em] text-amber-300 uppercase font-semibold">
                NASA FIRMS // OFFLINE
              </span>
            </div>
          )}
        </div>
      </nav>

      {/* ── MAIN CONTENT AREA ─────────────────────────────────────── */}
      <main className="pt-[60px] min-h-screen flex flex-col">
        
        {/* ── HERO SECTION ─────────────────────────────────────────── */}
        <section className="relative min-h-[340px] w-full border-b border-white/[0.06] flex items-center overflow-hidden bg-gradient-to-r from-[#040405] via-[#06080d] to-[#040405]">
          {/* India Satellite Background Visual (Right side) */}
          <div className="absolute inset-0 z-0 flex justify-end pointer-events-none">
            <div className="w-full lg:w-3/5 h-full relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#040405] via-[#040405]/80 to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040405] via-transparent to-[#040405]/70 z-10" />
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen"
                style={{ backgroundImage: "url('/maps/india-satellite.jpg')" }}
              />
              {/* Subtle Red/Orange Thermal Hotspot Accents */}
              <div className="absolute top-[38%] left-[28%] w-1.5 h-1.5 bg-orange-500 rounded-full shadow-[0_0_10px_#f97316] z-20 animate-pulse" />
              <div className="absolute top-[44%] left-[34%] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_#ef4444] z-20 animate-pulse" />
              <div className="absolute top-[58%] left-[24%] w-1 h-1 bg-amber-400 rounded-full shadow-[0_0_8px_#f59e0b] z-20" />
              <div className="absolute top-[32%] left-[48%] w-2 h-2 bg-red-600 rounded-full shadow-[0_0_12px_#dc2626] z-20 animate-pulse" />
              <div className="absolute top-[48%] left-[52%] w-1.5 h-1.5 bg-orange-400 rounded-full shadow-[0_0_8px_#fb923c] z-20" />
            </div>
          </div>

          <div className="relative z-10 flex flex-col justify-center px-8 lg:px-14 py-10 w-full max-w-5xl">
            {/* Archive Header + Restrained Live Telemetry Tag */}
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="font-mono text-zinc-500 text-[9px] tracking-[0.34em] uppercase select-none">
                FIRE EVENT ARCHIVE
              </span>
              <span className="text-zinc-700 font-mono text-[9px]">/</span>
              {liveStatus.isLive ? (
                <div className="flex items-center gap-2 font-mono text-[9px] text-emerald-400 tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-semibold">{liveStatus.statusText}</span>
                  {liveStatus.lastUpdated && (
                    <span className="text-zinc-500">· LAST UPDATED {liveStatus.lastUpdated}</span>
                  )}
                  {liveStatus.satellite && (
                    <span className="text-zinc-600">[{liveStatus.satellite}]</span>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2 font-mono text-[9px] text-amber-400 tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="font-semibold">NASA FIRMS // OFFLINE</span>
                  <span className="text-zinc-500">· USING FALLBACK DATA</span>
                </div>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-white mb-3 max-w-2xl leading-[1.05] uppercase">
              TRACKING FIRES <br />
              FOR A SAFER <span className="text-emerald-400">TOMORROW.</span>
            </h1>
            <p className="text-zinc-400 text-sm max-w-md mb-8 leading-relaxed">
              Real fire events. Real data. From space to action.
            </p>

            {/* 4 Stat Counters */}
            <div className="flex flex-wrap items-center gap-6 lg:gap-10">
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl font-bold font-sans text-white tracking-tight">
                  {liveStatus.isLive ? `${events.length}+` : '780+'}
                </span>
                <span className="text-[9px] text-zinc-500 font-mono tracking-[0.16em] uppercase">
                  {liveStatus.isLive ? 'ACTIVE DETECTIONS' : 'FIRE EVENTS'}
                </span>
              </div>
              <div className="w-px h-8 bg-zinc-800/80" />
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl font-bold font-sans text-white tracking-tight">28+</span>
                <span className="text-[9px] text-zinc-500 font-mono tracking-[0.16em] uppercase">STATES & UTS</span>
              </div>
              <div className="w-px h-8 bg-zinc-800/80" />
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl font-bold font-sans text-white tracking-tight">6+</span>
                <span className="text-[9px] text-zinc-500 font-mono tracking-[0.16em] uppercase">DATA SOURCES</span>
              </div>
              <div className="w-px h-8 bg-zinc-800/80" />
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl font-bold font-sans text-emerald-400 tracking-tight">100%</span>
                <span className="text-[9px] text-zinc-500 font-mono tracking-[0.16em] uppercase">SATELLITE-BASED</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── FILTER BAR ───────────────────────────────────────────── */}
        <section className="sticky top-[60px] z-20 bg-[#07090e]/95 backdrop-blur-md border-b border-white/[0.06] px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 select-none">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
            <div className="p-1.5 rounded border border-zinc-800 bg-[#0c0e14] text-zinc-400 flex-shrink-0">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </div>

            {/* Filter Tabs — ALL FIRES active; category filters marked CLASSIFICATION PENDING */}
            <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] whitespace-nowrap uppercase">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;

                if (tab.pending) {
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      disabled
                      className="px-3 py-1.5 rounded-full text-zinc-500 hover:text-zinc-400 border border-zinc-800/40 bg-white/[0.01] flex items-center gap-1.5 cursor-not-allowed opacity-60"
                      title="Classification pending: NASA FIRMS detects raw thermal radiation hotspots. Category classification requires secondary multispectral verification."
                    >
                      <span>{tab.label}</span>
                      <span className="text-[7.5px] font-mono px-1 py-0.2 rounded bg-zinc-900 border border-zinc-800 text-zinc-500">
                        PENDING
                      </span>
                    </button>
                  );
                }

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`
                      px-3 py-1.5 rounded-full transition-colors duration-150 cursor-pointer
                      ${
                        isActive
                          ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-semibold'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03] border border-transparent'
                      }
                    `}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
          
          <div className="flex items-center gap-3 text-[11px] font-medium self-end lg:self-auto">
            <div className="flex items-center gap-2.5 text-zinc-400 relative">
              <button type="button" className="flex items-center gap-1 hover:text-zinc-200 border border-zinc-800 rounded px-2.5 py-1 bg-[#0c0e14]">
                <span>DATE</span>
                <svg className="w-3 h-3 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <button type="button" className="flex items-center gap-1 hover:text-zinc-200 border border-zinc-800 rounded px-2.5 py-1 bg-[#0c0e14]">
                <span>REGION: INDIA</span>
                <svg className="w-3 h-3 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="h-3.5 w-px bg-zinc-800 mx-0.5" />
              
              {/* Functional Sort Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-1 text-zinc-300 hover:text-white border border-zinc-800 rounded px-2.5 py-1 bg-[#0c0e14] cursor-pointer"
                >
                  <span>SORT BY: {sortBy === 'FRP' ? 'FRP (POWER)' : sortBy}</span>
                  <svg className={`w-3 h-3 text-zinc-500 transition-transform duration-150 ${sortOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {sortOpen && (
                  <div className="absolute right-0 mt-1 py-1 w-40 bg-[#0c0e14] border border-zinc-800 rounded shadow-2xl z-30 flex flex-col">
                    <button
                      type="button"
                      onClick={() => { setSortBy('FRP'); setSortOpen(false); }}
                      className={`w-full text-left px-3 py-1.5 text-[11px] font-mono tracking-wider transition-colors cursor-pointer ${
                        sortBy === 'FRP' ? 'text-emerald-400 font-semibold bg-emerald-500/10' : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      FRP (STRONGEST)
                    </button>
                    <button
                      type="button"
                      onClick={() => { setSortBy('LATEST'); setSortOpen(false); }}
                      className={`w-full text-left px-3 py-1.5 text-[11px] font-mono tracking-wider transition-colors cursor-pointer ${
                        sortBy === 'LATEST' ? 'text-emerald-400 font-semibold bg-emerald-500/10' : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      LATEST ACQUISITION
                    </button>
                    <button
                      type="button"
                      onClick={() => { setSortBy('OLDEST'); setSortOpen(false); }}
                      className={`w-full text-left px-3 py-1.5 text-[11px] font-mono tracking-wider transition-colors cursor-pointer ${
                        sortBy === 'OLDEST' ? 'text-emerald-400 font-semibold bg-emerald-500/10' : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      OLDEST ACQUISITION
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Grid / Map View Toggle */}
            <div className="flex items-center bg-[#07090e] border border-zinc-800 rounded p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('GRID')}
                className={`px-2.5 py-1 rounded text-[10px] font-mono tracking-wider transition-colors cursor-pointer ${
                  viewMode === 'GRID' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                GRID
              </button>
              <button
                type="button"
                onClick={() => setViewMode('MAP')}
                className={`px-2.5 py-1 rounded text-[10px] font-mono tracking-wider transition-colors cursor-pointer ${
                  viewMode === 'MAP' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                MAP
              </button>
            </div>
          </div>
        </section>

        {/* ── CONTENT AREA: GRID OR MAP VIEW ────────────────────────── */}
        {viewMode === 'MAP' ? (
          <section className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 select-none">
            {/* Map Telemetry Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#06080d] border border-zinc-800/80 rounded-lg text-xs font-mono mb-4">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-zinc-200 uppercase tracking-[0.16em]">
                  LIVE FIRE MAP // INDIA
                </span>
                <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-zinc-700" />
                <span className="text-[10px] text-emerald-400 tracking-wider uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  NASA FIRMS // LIVE NRT
                </span>
              </div>

              <div className="flex items-center gap-4 text-[10.5px]">
                <div>
                  <span className="text-zinc-500 uppercase tracking-wider mr-1.5">VISIBLE DETECTIONS:</span>
                  <span className="text-zinc-200 font-semibold">{filteredEvents.length}</span>
                </div>
                {liveStatus.lastUpdated && (
                  <div className="hidden md:block">
                    <span className="text-zinc-500 uppercase tracking-wider mr-1.5">LAST UPDATED:</span>
                    <span className="text-zinc-300">{liveStatus.lastUpdated}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Map Canvas Container */}
            <div className="relative w-full max-w-[840px] aspect-square mx-auto bg-[#040508] border border-zinc-800/80 rounded-xl overflow-hidden shadow-2xl flex items-center justify-center">
              {/* India Satellite Raster Base */}
              <img
                src="/maps/india-satellite.jpg"
                alt="India Satellite Thermal Base Map"
                className="w-full h-full object-cover select-none pointer-events-none opacity-85"
              />

              {/* Atmospheric Vignette & Contrast Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none" />

              {/* Geographic Graticule Reticles */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="graticuleGrid" width="20%" height="20%" patternUnits="userSpaceOnUse">
                    <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2 3" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#graticuleGrid)" />
              </svg>

              {/* North Indicator */}
              <div className="absolute top-3 left-3 bg-[#06080d]/90 backdrop-blur border border-zinc-800/90 rounded px-2 py-1 font-mono text-[8px] text-zinc-400 tracking-wider select-none flex items-center gap-1 z-20">
                <span className="text-emerald-400 font-bold">▲</span>
                <span>N</span>
              </div>

              {/* Bounding Box Coordinates Micro-Badge */}
              <div className="absolute top-3 right-3 bg-[#06080d]/90 backdrop-blur border border-zinc-800/90 rounded px-2 py-1 font-mono text-[7.5px] text-zinc-500 tracking-wider select-none z-20">
                SUB-CONTINENT // 6°N–38°N
              </div>

              {/* FRP Legend Overlay (Restrained) */}
              <div className="absolute bottom-3 left-3 bg-[#06080d]/90 backdrop-blur border border-zinc-800/90 rounded px-3 py-1.5 font-mono text-[9px] select-none flex items-center gap-3 z-20">
                <span className="text-[7.5px] text-zinc-500 uppercase tracking-widest">FRP INTENSITY</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                  <span className="text-zinc-400 text-[8px]">LOW</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f97316]" />
                  <span className="text-zinc-400 text-[8px]">MEDIUM</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#ef4444]" />
                  <span className="text-zinc-400 text-[8px]">HIGH</span>
                </span>
              </div>

              {/* Projection Telemetry Micro-Badge */}
              <div className="absolute bottom-3 right-3 bg-[#06080d]/90 backdrop-blur border border-zinc-800/90 rounded px-2.5 py-1 font-mono text-[7.5px] text-zinc-500 tracking-wider select-none z-20">
                PROJECTION: EQUIDISTANT CYLINDRICAL
              </div>

              {/* Live Fire Markers Layer */}
              <div className="absolute inset-0 z-10">
                {filteredEvents.map((event) => {
                  const proj = getMapProjection(event.latitude, event.longitude);
                  const frpVal = event.frpRaw ?? (parseFloat(event.frp) || 15);

                  // Restrained core radius (5px to 8px) and halo (13px to 22px)
                  const isHigh = frpVal >= 30;
                  const isMed = frpVal >= 15 && frpVal < 30;
                  const coreSize = isHigh ? 8 : isMed ? 6.5 : 5;
                  const haloSize = isHigh ? 22 : isMed ? 17 : 13;
                  const coreColor = isHigh ? '#ef4444' : isMed ? '#f97316' : '#f59e0b';
                  const isSelected = selectedEvent?.id === event.id;

                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => setSelectedEvent(event)}
                      title={`${event.displayName || event.title} · FRP: ${event.frp} · ${event.coordinates}`}
                      aria-label={`Select incident ${event.displayName || event.title}`}
                      style={{
                        left: proj.markerLeft,
                        top: proj.markerTop,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none transition-transform duration-150 ${
                        isSelected ? 'z-30 scale-125' : 'z-10 hover:scale-125 hover:z-20'
                      }`}
                    >
                      {/* Restrained Halo */}
                      <span
                        style={{
                          width: `${haloSize}px`,
                          height: `${haloSize}px`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity pointer-events-none ${
                          isSelected
                            ? 'bg-orange-500/40 ring-1 ring-emerald-400 shadow-[0_0_14px_rgba(249,115,22,0.8)]'
                            : 'bg-orange-500/20 group-hover:bg-orange-500/40 shadow-[0_0_8px_rgba(249,115,22,0.4)]'
                        }`}
                      />

                      {/* Selected Thin Ring */}
                      {isSelected && (
                        <span
                          style={{
                            width: `${haloSize + 8}px`,
                            height: `${haloSize + 8}px`,
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400 pointer-events-none animate-pulse"
                        />
                      )}

                      {/* Core Point */}
                      <span
                        style={{
                          width: `${coreSize}px`,
                          height: `${coreSize}px`,
                          backgroundColor: coreColor,
                        }}
                        className={`relative block rounded-full shadow-sm transition-all ${
                          isSelected ? 'ring-1.5 ring-white' : 'group-hover:ring-1 group-hover:ring-white/80'
                        }`}
                      />

                      {/* Tooltip on Hover / Focus */}
                      <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:flex flex-col items-center z-40 whitespace-nowrap bg-[#06080d]/95 border border-zinc-700/80 px-2 py-1 rounded shadow-xl">
                        <span className="font-mono text-[9px] font-semibold text-zinc-100 leading-tight">
                          {event.displayName || event.title}
                        </span>
                        <span className="font-mono text-[7.5px] text-emerald-400 tracking-wider">
                          FRP: {event.frp} · {event.coordinates}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        ) : (
          <section className="flex-1 p-6 lg:p-8">
            {filteredEvents.length === 0 ? (
              <div className="py-20 text-center select-none">
                <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest">
                  No fire events match filter: {activeFilter}
                </span>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveFilter('ALL FIRES')}
                    className="px-3 py-1.5 bg-zinc-800 rounded text-xs text-white font-mono"
                  >
                    Reset Filter
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5">
                {filteredEvents.map((event) => {
                  const isSelected = selectedEvent?.id === event.id;
                  const proj = getMapProjection(event.latitude, event.longitude);

                  return (
                    <article
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className={`
                        group relative flex flex-col bg-[#0a0c10] rounded-lg overflow-hidden transition-all duration-150 h-[290px] select-none cursor-pointer
                        ${
                          isSelected
                            ? 'border-2 border-emerald-500/80 shadow-[0_0_16px_rgba(52,211,153,0.15)] bg-[#0c1017]'
                            : 'border border-zinc-800/60 hover:border-zinc-600/80 hover:bg-[#0c0e14]'
                        }
                      `}
                    >
                      {/* Upper ~58% Image Thumbnail with Dynamic Regional Crop & Geographic Hotspot Marker */}
                      <div className="h-[58%] w-full relative overflow-hidden bg-black">
                        {/* Dynamic Scaled Map Container Centered on Detection Region */}
                        <div
                          className="absolute pointer-events-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          style={{
                            width: `${proj.scale * 100}%`,
                            height: `${proj.scale * 100}%`,
                            left: proj.clampLeft,
                            top: proj.clampTop,
                          }}
                        >
                          {/* India Satellite Raster Image Crop */}
                          <img
                            src={event.image || '/maps/india-satellite.jpg'}
                            alt="Satellite detection region"
                            className="w-full h-full object-cover opacity-55 select-none"
                          />

                          {/* Soft atmospheric thermal bloom at exact coordinate */}
                          <div
                            className="absolute -translate-x-1/2 -translate-y-1/2"
                            style={{
                              left: proj.markerLeft,
                              top: proj.markerTop,
                              width: '100px',
                              height: '100px',
                              background: 'radial-gradient(circle, rgba(249,115,22,0.3) 0%, rgba(220,38,38,0.12) 40%, transparent 70%)',
                            }}
                          />

                          {/* Dynamic Hotspot Marker - Derived directly from live FIRMS lat/lon */}
                          <div
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
                            style={{
                              left: proj.markerLeft,
                              top: proj.markerTop,
                            }}
                          >
                            {/* Restrained halo */}
                            <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/40 shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
                            {/* Inner ring */}
                            <div className="absolute w-2.5 h-2.5 rounded-full border border-red-400/60" />
                            {/* Bright core */}
                            <div className="absolute w-1.5 h-1.5 rounded-full bg-orange-400 shadow-[0_0_6px_#ea580c]" />

                            {/* Micro coordinate label */}
                            <div className="absolute left-3.5 top-[-4px] whitespace-nowrap px-1 py-0.5 rounded bg-black/85 border border-zinc-800/80 font-mono text-[6.5px] text-zinc-300 tracking-tight select-none">
                              {event.latitude !== undefined && event.longitude !== undefined
                                ? `${event.latitude.toFixed(2)}°N / ${event.longitude.toFixed(2)}°E`
                                : event.coordinates}
                            </div>
                          </div>
                        </div>

                        {/* Vignette & Thermal Wash Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-black/30 pointer-events-none" />

                        {/* FIRE Badge */}
                        <div className="absolute top-2.5 left-2.5 bg-red-950/85 border border-red-800/60 px-2 py-0.5 rounded flex items-center gap-1.5 z-10">
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                          <span className="text-[8.5px] text-red-200 font-mono tracking-wider font-semibold uppercase">
                            FIRE
                          </span>
                        </div>

                        {/* Brightness Temperature Telemetry Tag */}
                        <div
                          className="absolute top-2.5 right-2.5 bg-black/75 border border-zinc-800/80 px-2 py-0.5 rounded text-[8px] font-mono text-zinc-300 flex items-center gap-1 z-10"
                          title="Brightness Temperature (Kelvin)"
                        >
                          <span className="text-zinc-500">BT</span>
                          <span>{event.temp}</span>
                        </div>
                      </div>
                      
                      {/* Lower Card Details — Real Geocoded Location Title */}
                      <div className="flex flex-col flex-1 p-3.5 relative justify-between">
                        <div>
                          <h3
                            className={`text-[12.5px] font-medium leading-tight mb-1 truncate transition-colors ${
                              isSelected ? 'text-emerald-300 font-semibold' : 'text-zinc-100 group-hover:text-white'
                            }`}
                            title={event.displayName || event.title}
                          >
                            {event.displayName || event.title}
                          </h3>
                          <div className="flex items-center justify-between text-[10.5px]">
                            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-wider">
                              {event.type}
                            </span>
                            <span className="font-mono text-[9.5px] text-emerald-400/90 font-semibold">
                              {event.frp}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-end justify-between pt-2 border-t border-zinc-900">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-zinc-400 text-[9.5px] font-mono">
                              {event.date} · {event.time}
                            </span>
                            <span className="text-zinc-500 text-[9px] font-mono">
                              {event.coordinates}
                            </span>
                          </div>

                          {/* Circular Action Arrow Button */}
                          <div
                            className={`
                              w-6 h-6 rounded-full border flex items-center justify-center transition-colors duration-150
                              ${
                                isSelected
                                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-400'
                                  : 'border-zinc-700/80 group-hover:border-emerald-400 group-hover:bg-emerald-500/10 text-zinc-400 group-hover:text-emerald-400'
                              }
                            `}
                            aria-hidden="true"
                          >
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ── INCIDENT DETAIL SIDE PANEL (Real NASA FIRMS Record Dossier with Real Geocoded Metadata) ── */}
        {selectedEvent && (
          <>
            {/* Subtle backdrop click to close */}
            <div
              onClick={() => setSelectedEvent(null)}
              className="fixed inset-0 top-[60px] bg-black/40 z-30 transition-opacity duration-200"
              aria-hidden="true"
            />

            <aside
              role="dialog"
              aria-labelledby="incident-detail-title"
              className="fixed top-[60px] right-0 bottom-0 z-40 w-full sm:w-[440px] bg-[#07090e] border-l border-white/[0.08] flex flex-col shadow-2xl overflow-hidden animate-in fade-in slide-in-from-right duration-200 select-none"
            >
              {/* Panel Header */}
              <div className="p-5 border-b border-zinc-800/80 flex items-center justify-between bg-[#06080d]">
                <div>
                  <div className="font-mono text-[9px] tracking-[0.28em] text-zinc-500 uppercase">
                    FIRE EVENT // ARCHIVE RECORD
                  </div>
                  <div className="font-mono text-[8.5px] text-emerald-400 tracking-widest mt-0.5 truncate max-w-[280px]">
                    INCIDENT ID: {selectedEvent.id}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="w-7 h-7 rounded border border-zinc-800 hover:border-zinc-600 bg-[#0c0e14] flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Close (ESC)"
                  aria-label="Close incident details"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Satellite Terrain Regional Crop with Pinpoint Hotspot Marker */}
              <div className="relative h-48 w-full bg-black overflow-hidden border-b border-zinc-800/80 flex-shrink-0">
                {(() => {
                  const proj = getMapProjection(selectedEvent.latitude, selectedEvent.longitude);
                  return (
                    <div
                      className="absolute pointer-events-none"
                      style={{
                        width: `${proj.scale * 100}%`,
                        height: `${proj.scale * 100}%`,
                        left: proj.clampLeft,
                        top: proj.clampTop,
                      }}
                    >
                      <img
                        src={selectedEvent.image || '/maps/india-satellite.jpg'}
                        alt="Satellite detection region"
                        className="w-full h-full object-cover opacity-65 select-none"
                      />

                      {/* Atmospheric thermal bloom at exact coordinate */}
                      <div
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{
                          left: proj.markerLeft,
                          top: proj.markerTop,
                          width: '130px',
                          height: '130px',
                          background: 'radial-gradient(circle, rgba(249,115,22,0.35) 0%, rgba(220,38,38,0.15) 45%, transparent 70%)',
                        }}
                      />

                      {/* Pinpoint Hotspot Marker */}
                      <div
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
                        style={{
                          left: proj.markerLeft,
                          top: proj.markerTop,
                        }}
                      >
                        <div className="w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500/40 shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
                        <div className="absolute w-3.5 h-3.5 rounded-full border border-red-400/70" />
                        <div className="absolute w-2 h-2 rounded-full bg-orange-400 shadow-[0_0_8px_#ea580c]" />

                        {/* Micro label */}
                        <div className="absolute left-4 top-[-5px] whitespace-nowrap px-1.5 py-0.5 rounded bg-black/90 border border-zinc-700/80 font-mono text-[7px] text-zinc-200 tracking-tight">
                          {selectedEvent.latitude !== undefined && selectedEvent.longitude !== undefined
                            ? `${selectedEvent.latitude.toFixed(4)}°N / ${selectedEvent.longitude.toFixed(4)}°E`
                            : selectedEvent.coordinates}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-transparent to-black/30 pointer-events-none" />

                <div className="absolute top-3 left-3 bg-red-950/90 border border-red-800/80 px-2 py-0.5 rounded flex items-center gap-1.5 z-10">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-[8.5px] text-red-200 font-mono tracking-wider font-semibold uppercase">
                    {selectedEvent.type}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 font-mono text-[9px] text-zinc-300 bg-black/85 px-2 py-0.5 rounded border border-zinc-800 z-10">
                  {selectedEvent.coordinates}
                </div>
                
                <div className="absolute bottom-3 right-3 font-mono text-[9px] text-emerald-400 bg-black/85 px-2 py-0.5 rounded border border-zinc-800 z-10">
                  FRP: {selectedEvent.frp}
                </div>
              </div>

              {/* Dossier Body with Geocoded Location, District, State, and FIRMS Telemetry */}
              <div className="p-5 flex-1 flex flex-col gap-5 overflow-y-auto">
                <div>
                  <h2 id="incident-detail-title" className="text-base font-bold text-white tracking-tight leading-snug uppercase">
                    {selectedEvent.displayName || selectedEvent.title}
                  </h2>
                  <div className="text-[11px] text-zinc-400 font-mono mt-1">
                    {selectedEvent.coordinates}
                  </div>
                </div>

                {/* Structured Real Metadata Grid */}
                <div className="grid grid-cols-2 gap-3.5 py-3 border-y border-zinc-800/80 text-xs">
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">LOCATION</div>
                    <div className="text-zinc-200 font-medium font-mono text-[11px] truncate" title={selectedEvent.displayName || selectedEvent.location}>
                      {selectedEvent.displayName || selectedEvent.location}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">STATE</div>
                    <div className="text-zinc-200 font-medium font-mono text-[11px] truncate">
                      {selectedEvent.state || 'N/A'}
                    </div>
                  </div>
                  {selectedEvent.district && (
                    <div>
                      <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">DISTRICT</div>
                      <div className="text-zinc-200 font-medium font-mono text-[11px] truncate">
                        {selectedEvent.district}
                      </div>
                    </div>
                  )}
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">COORDINATES</div>
                    <div className="text-zinc-300 font-mono text-[11px]">{selectedEvent.coordinates}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">DETECTION SOURCE</div>
                    <div className="text-zinc-200 font-medium font-mono text-[11px]">{selectedEvent.source}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">SATELLITE</div>
                    <div className="text-zinc-200 font-medium font-mono text-[11px]">{selectedEvent.satellite || 'NOAA-21'}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">INSTRUMENT</div>
                    <div className="text-zinc-200 font-medium font-mono text-[11px]">{selectedEvent.instrument || 'VIIRS'}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">ACQUISITION</div>
                    <div className="text-zinc-200 font-mono text-[11px]">{selectedEvent.date} · {selectedEvent.time}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">CONFIDENCE</div>
                    <div className={`font-mono text-xs font-semibold ${
                      selectedEvent.confidence === 'HIGH' ? 'text-red-400' :
                      selectedEvent.confidence === 'NOMINAL' ? 'text-emerald-400' : 'text-amber-400'
                    }`}>
                      {selectedEvent.confidence || 'NOMINAL'}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">FRP</div>
                    <div className="font-mono text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                      {selectedEvent.frp}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">BRIGHTNESS TEMP</div>
                    <div className="text-zinc-300 font-mono text-[11px]">{selectedEvent.temp}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">DAY / NIGHT</div>
                    <div className="text-zinc-300 font-mono text-[11px]">{selectedEvent.daynight || 'DAY'}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">STATUS</div>
                    <div className="font-mono text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {selectedEvent.status}
                    </div>
                  </div>
                </div>

                {/* Event Summary */}
                <div>
                  <div className="font-mono text-[8.5px] tracking-[0.2em] text-zinc-500 uppercase mb-2">
                    EVENT SUMMARY
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed font-sans bg-[#0c0e14] p-3 rounded border border-zinc-800/80">
                    {selectedEvent.summary}
                  </p>
                </div>


                {/* Response Network */}
                <div>
                  <div className="font-mono text-[8.5px] tracking-[0.2em] text-zinc-500 uppercase mb-3">
                    RESPONSE NETWORK
                  </div>

                  {nearbyLoading ? (
                    <div className="bg-[#0c0e14] border border-zinc-800/80 rounded p-3.5 flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="font-mono text-[10px] text-zinc-400 tracking-wider uppercase">
                        LOCATING UNITS...
                      </span>
                    </div>
                  ) : nearbyResponse ? (
                    <div className="space-y-3.5">
                      {/* Response Rows */}
                      <div className="bg-[#0c0e14] border border-zinc-800/80 rounded divide-y divide-zinc-800/60 overflow-hidden">
                        {/* Fire Response */}
                        <div className="p-3.5 flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">
                              FIRE RESPONSE
                            </div>
                            <div
                              className={`font-mono text-[12.5px] font-semibold tracking-wide truncate ${
                                nearbyResponse.fire ? 'text-zinc-100' : 'text-zinc-500'
                              }`}
                              title={nearbyResponse.fire?.name || 'UNAVAILABLE'}
                            >
                              {nearbyResponse.fire?.name || 'UNAVAILABLE'}
                            </div>
                          </div>
                          {nearbyResponse.fire ? (
                            <div className="flex flex-col items-end flex-shrink-0">
                              <span className="font-mono text-[7.5px] tracking-[0.16em] text-zinc-500 uppercase mb-0.5">
                                EST. PROXIMITY
                              </span>
                              <span className="font-mono text-[12px] text-emerald-400 font-bold tracking-tight">
                                {nearbyResponse.fire.distanceKm.toFixed(1)} KM
                              </span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-end flex-shrink-0">
                              <span className="font-mono text-[7.5px] tracking-[0.16em] text-zinc-600 uppercase mb-0.5">
                                EST. PROXIMITY
                              </span>
                              <span className="font-mono text-[10px] text-zinc-600 uppercase">
                                UNAVAILABLE
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Police Response */}
                        <div className="p-3.5 flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">
                              POLICE RESPONSE
                            </div>
                            <div
                              className={`font-mono text-[12.5px] font-semibold tracking-wide truncate ${
                                nearbyResponse.police ? 'text-zinc-100' : 'text-zinc-500'
                              }`}
                              title={nearbyResponse.police?.name || 'UNAVAILABLE'}
                            >
                              {nearbyResponse.police?.name || 'UNAVAILABLE'}
                            </div>
                          </div>
                          {nearbyResponse.police ? (
                            <div className="flex flex-col items-end flex-shrink-0">
                              <span className="font-mono text-[7.5px] tracking-[0.16em] text-zinc-500 uppercase mb-0.5">
                                EST. PROXIMITY
                              </span>
                              <span className="font-mono text-[12px] text-cyan-400 font-bold tracking-tight">
                                {nearbyResponse.police.distanceKm.toFixed(1)} KM
                              </span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-end flex-shrink-0">
                              <span className="font-mono text-[7.5px] tracking-[0.16em] text-zinc-600 uppercase mb-0.5">
                                EST. PROXIMITY
                              </span>
                              <span className="font-mono text-[10px] text-zinc-600 uppercase">
                                UNAVAILABLE
                              </span>
                            </div>
                          )}
                        </div>

                        {/* District Control */}
                        <div className="p-3.5 flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-500 uppercase mb-1">
                              DISTRICT CONTROL
                            </div>
                            <div
                              className={`font-mono text-[12.5px] font-semibold tracking-wide truncate ${
                                nearbyResponse.districtControl ? 'text-zinc-100' : 'text-zinc-500'
                              }`}
                              title={nearbyResponse.districtControl?.name || 'NOT RESOLVED'}
                            >
                              {nearbyResponse.districtControl?.name || 'NOT RESOLVED'}
                            </div>
                          </div>
                          {nearbyResponse.districtControl ? (
                            <div className="flex flex-col items-end flex-shrink-0">
                              <span className="font-mono text-[7.5px] tracking-[0.16em] text-zinc-500 uppercase mb-0.5">
                                EST. PROXIMITY
                              </span>
                              <span className="font-mono text-[12px] text-zinc-300 font-bold tracking-tight">
                                {nearbyResponse.districtControl.distanceKm.toFixed(1)} KM
                              </span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-end flex-shrink-0">
                              <span className="font-mono text-[9px] text-zinc-600 uppercase tracking-wider">
                                NOT RESOLVED
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Geospatial Relative Plot */}
                      {(() => {
                        const incLat = selectedEvent.latitude;
                        const incLon = selectedEvent.longitude;
                        const cosLat = Math.cos((incLat * Math.PI) / 180);

                        const fire = nearbyResponse.fire;
                        const police = nearbyResponse.police;

                        const fireUnit = (fire && typeof fire.latitude === 'number' && typeof fire.longitude === 'number')
                          ? {
                              name: fire.name,
                              distKm: fire.distanceKm,
                              dx: (fire.longitude - incLon) * cosLat,
                              dy: fire.latitude - incLat,
                            }
                          : null;

                        const policeUnit = (police && typeof police.latitude === 'number' && typeof police.longitude === 'number')
                          ? {
                              name: police.name,
                              distKm: police.distanceKm,
                              dx: (police.longitude - incLon) * cosLat,
                              dy: police.latitude - incLat,
                            }
                          : null;

                        const maxSpan = Math.max(
                          fireUnit ? Math.hypot(fireUnit.dx, fireUnit.dy) : 0,
                          policeUnit ? Math.hypot(policeUnit.dx, policeUnit.dy) : 0
                        );

                        const cx = 170;
                        const cy = 82;
                        const MAX_RADIUS = 52;
                        const scale = maxSpan > 0.0001 ? MAX_RADIUS / maxSpan : 1;

                        const firePos = fireUnit
                          ? {
                              x: cx + fireUnit.dx * scale,
                              y: cy - fireUnit.dy * scale,
                              distKm: fireUnit.distKm,
                            }
                          : null;

                        const policePos = policeUnit
                          ? {
                              x: cx + policeUnit.dx * scale,
                              y: cy - policeUnit.dy * scale,
                              distKm: policeUnit.distKm,
                            }
                          : null;

                        // Calculate label Y positions to guarantee zero collision
                        let fireLabelY = firePos ? (firePos.y < cy ? firePos.y - 12 : firePos.y + 16) : 0;
                        let policeLabelY = policePos ? (policePos.y < cy ? policePos.y - 12 : policePos.y + 16) : 0;

                        if (firePos && policePos) {
                          const distNodes = Math.hypot(firePos.x - policePos.x, firePos.y - policePos.y);
                          if (distNodes < 42) {
                            if (firePos.y <= policePos.y) {
                              fireLabelY = firePos.y - 12;
                              policeLabelY = policePos.y + 16;
                            } else {
                              fireLabelY = firePos.y + 16;
                              policeLabelY = policePos.y - 12;
                            }
                          }
                        }

                        // Determine incident label position to avoid overlapping unit nodes
                        let incidentLabelY = cy + 18;
                        if (
                          (firePos && Math.abs(firePos.x - cx) < 30 && firePos.y > cy) ||
                          (policePos && Math.abs(policePos.x - cx) < 30 && policePos.y > cy)
                        ) {
                          incidentLabelY = cy - 14;
                        }

                        return (
                          <div className="bg-[#080a0e] border border-zinc-800/80 rounded overflow-hidden select-none">
                            {/* Plot Header */}
                            <div className="flex items-center justify-between px-3.5 py-2 bg-[#06080c] border-b border-zinc-800/80 text-[7.5px] font-mono tracking-wider">
                              <div className="font-semibold text-zinc-300 uppercase tracking-[0.14em]">
                                GEOSPATIAL RELATIVE PLOT
                              </div>
                              <div className="flex items-center gap-3 text-zinc-400">
                                <span className="flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
                                  <span className="text-zinc-400">INCIDENT</span>
                                </span>
                                <span className="flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                                  <span className="text-emerald-400">FIRE</span>
                                </span>
                                <span className="flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
                                  <span className="text-cyan-400">POLICE</span>
                                </span>
                              </div>
                            </div>

                            {/* SVG Plot Canvas */}
                            <div className="relative w-full h-[164px] bg-[#050608] flex items-center justify-center overflow-hidden">
                              <svg viewBox="0 0 340 164" className="w-full h-full">
                                <defs>
                                  <radialGradient id="radarGlowPolish" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="rgba(249, 115, 22, 0.08)" />
                                    <stop offset="65%" stopColor="rgba(249, 115, 22, 0.02)" />
                                    <stop offset="100%" stopColor="transparent" />
                                  </radialGradient>
                                </defs>

                                {/* Radar Wash */}
                                <circle cx={cx} cy={cy} r="65" fill="url(#radarGlowPolish)" />

                                {/* Subtle Concentric Radar Rings */}
                                <circle cx={cx} cy={cy} r="26" fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 3" strokeWidth="0.8" />
                                <circle cx={cx} cy={cy} r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" strokeWidth="0.8" />

                                {/* Crosshair Reticles */}
                                <line x1={cx} y1="14" x2={cx} y2="150" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" strokeDasharray="2 2" />
                                <line x1="20" y1={cy} x2="320" y2={cy} stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" strokeDasharray="2 2" />

                                {/* North Indicator */}
                                <g transform="translate(18, 16)">
                                  <line x1="0" y1="14" x2="0" y2="3" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                                  <polygon points="0,0 -3,5 3,5" fill="rgba(255,255,255,0.6)" />
                                  <text x="0" y="23" textAnchor="middle" fill="#71717a" fontSize="7" fontFamily="monospace" fontWeight="bold">N</text>
                                </g>

                                {/* Vector to Fire Unit */}
                                {firePos && (
                                  <line
                                    x1={cx}
                                    y1={cy}
                                    x2={firePos.x}
                                    y2={firePos.y}
                                    stroke="#10b981"
                                    strokeWidth="1.2"
                                    strokeDasharray="3 3"
                                    strokeOpacity="0.65"
                                  />
                                )}

                                {/* Vector to Police Unit */}
                                {policePos && (
                                  <line
                                    x1={cx}
                                    y1={cy}
                                    x2={policePos.x}
                                    y2={policePos.y}
                                    stroke="#06b6d4"
                                    strokeWidth="1.2"
                                    strokeDasharray="3 3"
                                    strokeOpacity="0.65"
                                  />
                                )}

                                {/* Fire Response Point (Emerald) */}
                                {firePos && (
                                  <g transform={`translate(${firePos.x}, ${firePos.y})`}>
                                    <circle r="8" fill="rgba(16, 185, 129, 0.18)" stroke="#10b981" strokeWidth="1" />
                                    <circle r="3" fill="#10b981" />
                                    <text
                                      x="0"
                                      y={fireLabelY - firePos.y}
                                      textAnchor="middle"
                                      fill="#34d399"
                                      fontSize="8"
                                      fontFamily="monospace"
                                      fontWeight="bold"
                                      style={{ paintOrder: 'stroke fill', stroke: '#050608', strokeWidth: 3, strokeLinejoin: 'round' }}
                                    >
                                      FIRE {firePos.distKm.toFixed(1)} KM
                                    </text>
                                  </g>
                                )}

                                {/* Police Response Point (Muted Cyan) */}
                                {policePos && (
                                  <g transform={`translate(${policePos.x}, ${policePos.y})`}>
                                    <circle r="8" fill="rgba(6, 182, 212, 0.18)" stroke="#06b6d4" strokeWidth="1" />
                                    <circle r="3" fill="#06b6d4" />
                                    <text
                                      x="0"
                                      y={policeLabelY - policePos.y}
                                      textAnchor="middle"
                                      fill="#22d3ee"
                                      fontSize="8"
                                      fontFamily="monospace"
                                      fontWeight="bold"
                                      style={{ paintOrder: 'stroke fill', stroke: '#050608', strokeWidth: 3, strokeLinejoin: 'round' }}
                                    >
                                      POLICE {policePos.distKm.toFixed(1)} KM
                                    </text>
                                  </g>
                                )}

                                {/* Center Incident Point (Amber/Red) */}
                                <g transform={`translate(${cx}, ${cy})`}>
                                  <circle r="10" fill="rgba(239, 68, 68, 0.16)" stroke="rgba(249, 115, 22, 0.6)" strokeWidth="1.2" />
                                  <circle r="3.5" fill="#f97316" />
                                  <circle r="1" fill="#ffffff" />
                                  <text
                                    x="0"
                                    y={incidentLabelY - cy}
                                    textAnchor="middle"
                                    fill="#fbbf24"
                                    fontSize="7.5"
                                    fontFamily="monospace"
                                    fontWeight="bold"
                                    letterSpacing="0.06em"
                                    style={{ paintOrder: 'stroke fill', stroke: '#050608', strokeWidth: 3, strokeLinejoin: 'round' }}
                                  >
                                    INCIDENT
                                  </text>
                                </g>

                                {/* Dispatch Simulation Packets (Part 3I) */}
                                {firePos && (
                                  <style>{`
                                    @keyframes packetAnimFire {
                                      0% { transform: translate(0px, 0px); opacity: 0; }
                                      10% { opacity: 1; }
                                      85% { opacity: 1; }
                                      100% { transform: translate(${firePos.x - cx}px, ${firePos.y - cy}px); opacity: 0; }
                                    }
                                    .animate-packet-fire {
                                      animation: packetAnimFire 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s forwards;
                                    }
                                  `}</style>
                                )}
                                {policePos && (
                                  <style>{`
                                    @keyframes packetAnimPolice {
                                      0% { transform: translate(0px, 0px); opacity: 0; }
                                      10% { opacity: 1; }
                                      85% { opacity: 1; }
                                      100% { transform: translate(${policePos.x - cx}px, ${policePos.y - cy}px); opacity: 0; }
                                    }
                                    .animate-packet-police {
                                      animation: packetAnimPolice 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 1.3s forwards;
                                    }
                                  `}</style>
                                )}
                                <style>{`
                                  @media (prefers-reduced-motion: reduce) {
                                    .animate-packet-fire, .animate-packet-police {
                                      animation: none !important;
                                      display: none !important;
                                    }
                                  }
                                `}</style>

                                {transmissionState === 'transmitting' && (
                                  <>
                                    {firePos && (
                                      <g transform={`translate(${cx}, ${cy})`}>
                                        <circle
                                          r="3.5"
                                          fill="#10b981"
                                          className="animate-packet-fire opacity-0"
                                          style={{ filter: 'drop-shadow(0 0 3px rgba(16, 185, 129, 0.9))' }}
                                        />
                                      </g>
                                    )}
                                    {policePos && (
                                      <g transform={`translate(${cx}, ${cy})`}>
                                        <circle
                                          r="3.5"
                                          fill="#06b6d4"
                                          className="animate-packet-police opacity-0"
                                          style={{ filter: 'drop-shadow(0 0 3px rgba(6, 182, 212, 0.9))' }}
                                        />
                                      </g>
                                    )}
                                  </>
                                )}

                                {/* Fallback when neither unit is nearby */}
                                {!firePos && !policePos && (
                                  <text
                                    x={cx}
                                    y="135"
                                    textAnchor="middle"
                                    fill="#71717a"
                                    fontSize="8"
                                    fontFamily="monospace"
                                    letterSpacing="0.08em"
                                  >
                                    NO RESPONSE UNITS RESOLVED IN LOCAL SECTOR
                                  </text>
                                )}
                              </svg>

                              {/* Telemetry Footer */}
                              <div className="absolute bottom-1 right-2.5 font-mono text-[7px] text-zinc-500 tracking-wider">
                                CENTER: {selectedEvent.latitude.toFixed(3)}°N / {selectedEvent.longitude.toFixed(3)}°E
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  ) : (
                    <div className="bg-[#0c0e14] border border-zinc-800/80 rounded p-3.5">
                      <span className="font-mono text-[10px] text-zinc-500 tracking-wider uppercase">
                        RESPONSE DATA UNAVAILABLE
                      </span>
                    </div>
                  )}
                </div>

                {/* Prepare Response Action & Package Summary */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setResponsePrepared(true)}
                    disabled={responsePrepared}
                    className={`w-full py-2.5 px-3 sm:px-4 font-mono text-[10px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.14em] uppercase whitespace-nowrap transition-all duration-150 flex items-center justify-center border ${
                      responsePrepared
                        ? 'bg-[#081510] border-emerald-500/60 text-emerald-400 cursor-default'
                        : 'bg-[#0a0d14] hover:bg-[#0c1218] border-emerald-500/40 hover:border-emerald-500 text-emerald-400 hover:text-emerald-300 cursor-pointer'
                    }`}
                  >
                    <span>
                      {responsePrepared ? 'RESPONSE PACKAGE READY' : '[ PREPARE RESPONSE → ]'}
                    </span>
                  </button>

                  {/* Emerald Status Line */}
                  {responsePrepared && (
                    <div className="flex items-center gap-1.5 px-0.5 text-emerald-400 font-mono text-[9px] tracking-wider uppercase">
                      <span className="text-[10px] leading-none">●</span>
                      <span>RESPONSE PACKAGE PREPARED</span>
                    </div>
                  )}

                  {/* Prepared Summary Package */}
                  {responsePrepared && (
                    <div className="bg-[#080a0e] border border-emerald-500/30 rounded p-4 space-y-3.5 select-text animate-in fade-in duration-200">
                      <div className="border-b border-zinc-800/80 pb-2">
                        <div className="font-mono text-[9px] tracking-[0.22em] text-emerald-400 uppercase font-semibold">
                          RESPONSE PACKAGE
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 text-left">
                        {/* Incident */}
                        <div>
                          <div className="font-mono text-[7.5px] tracking-[0.18em] text-zinc-500 uppercase mb-0.5">
                            INCIDENT
                          </div>
                          <div className="font-mono text-[11.5px] text-zinc-200 font-medium truncate">
                            {selectedEvent.id}
                          </div>
                        </div>

                        {/* Fire Unit */}
                        <div>
                          <div className="font-mono text-[7.5px] tracking-[0.18em] text-zinc-500 uppercase mb-0.5">
                            FIRE UNIT
                          </div>
                          <div className="font-mono text-[11.5px] text-emerald-400 font-medium truncate">
                            {nearbyResponse?.fire?.name || 'UNAVAILABLE'}
                          </div>
                        </div>

                        {/* Police Unit */}
                        <div>
                          <div className="font-mono text-[7.5px] tracking-[0.18em] text-zinc-500 uppercase mb-0.5">
                            POLICE UNIT
                          </div>
                          <div className="font-mono text-[11.5px] text-cyan-400 font-medium truncate">
                            {nearbyResponse?.police?.name || 'UNAVAILABLE'}
                          </div>
                        </div>

                        {/* District Control */}
                        <div>
                          <div className="font-mono text-[7.5px] tracking-[0.18em] text-zinc-500 uppercase mb-0.5">
                            DISTRICT CONTROL
                          </div>
                          <div className="font-mono text-[11.5px] text-zinc-300 font-medium truncate">
                            {nearbyResponse?.districtControl?.name || 'NOT RESOLVED'}
                          </div>
                        </div>

                        {/* Location */}
                        <div>
                          <div className="font-mono text-[7.5px] tracking-[0.18em] text-zinc-500 uppercase mb-0.5">
                            LOCATION
                          </div>
                          <div className="font-mono text-[11.5px] text-zinc-200 font-medium truncate">
                            {selectedEvent.displayName || selectedEvent.title}
                          </div>
                        </div>

                        {/* Coordinates */}
                        <div>
                          <div className="font-mono text-[7.5px] tracking-[0.18em] text-zinc-500 uppercase mb-0.5">
                            COORDINATES
                          </div>
                          <div className="font-mono text-[11.5px] text-zinc-300 font-medium truncate">
                            {selectedEvent.coordinates}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dispatch Simulation Action & Telemetry Sequence (Part 3I) */}
                  {responsePrepared && (
                    <div className="space-y-3 pt-1 animate-in fade-in duration-200">
                      {/* Transmit Action Button */}
                      <button
                        type="button"
                        onClick={handleTransmitPacket}
                        disabled={transmissionState !== 'idle'}
                        className={`w-full py-2.5 px-3 sm:px-4 font-mono text-[10px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.14em] uppercase whitespace-nowrap transition-all duration-150 flex items-center justify-center border ${
                          transmissionState === 'idle'
                            ? 'bg-[#0a0d14] hover:bg-[#0c1218] border-emerald-500/40 hover:border-emerald-500 text-emerald-400 hover:text-emerald-300 cursor-pointer'
                            : transmissionState === 'transmitting'
                            ? 'bg-[#081510] border-emerald-500/60 text-emerald-400/90 cursor-wait'
                            : 'bg-[#081510] border-emerald-500/40 text-emerald-400 cursor-default'
                        }`}
                      >
                        <span>
                          {transmissionState === 'idle' && '[ TRANSMIT RESPONSE PACKET → ]'}
                          {transmissionState === 'transmitting' && 'TRANSMITTING...'}
                          {transmissionState === 'transmitted' && '[ RESPONSE PACKET TRANSMITTED ]'}
                        </span>
                      </button>

                      {/* Transmitting Status: Uplink Active */}
                      {transmissionState === 'transmitting' && (
                        <div className="flex items-center gap-1.5 px-0.5 text-emerald-400 font-mono text-[9px] tracking-wider uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>PACKET UPLINK ACTIVE</span>
                        </div>
                      )}

                      {/* Final Status: Transmission Sequence Complete */}
                      {transmissionState === 'transmitted' && (
                        <div className="flex items-center gap-1.5 px-0.5 text-emerald-400 font-mono text-[9px] tracking-wider uppercase">
                          <span className="text-[10px] leading-none">●</span>
                          <span>TRANSMISSION SEQUENCE COMPLETE</span>
                        </div>
                      )}

                      {/* Transmission Log / Telemetry Sequence */}
                      {transmissionState !== 'idle' && (
                        <div className="bg-[#05070a] border border-zinc-800/80 rounded p-3 font-mono text-[9.5px] space-y-1.5 select-none animate-in fade-in duration-150">
                          {transmissionStep >= 1 && (
                            <div className="flex items-center justify-between text-zinc-300">
                              <span>INCIDENT DATA</span>
                              <span className="text-emerald-400 font-semibold tracking-wider">........ SENT</span>
                            </div>
                          )}
                          {transmissionStep >= 2 && (
                            <div className="flex items-center justify-between text-zinc-300">
                              <span>FIRE RESPONSE</span>
                              <span className="text-emerald-400 font-semibold tracking-wider">........ SENT</span>
                            </div>
                          )}
                          {transmissionStep >= 3 && (
                            <div className="flex items-center justify-between text-zinc-300">
                              <span>POLICE RESPONSE</span>
                              <span className="text-emerald-400 font-semibold tracking-wider">........ SENT</span>
                            </div>
                          )}
                          {transmissionStep >= 4 && (
                            <div className="flex items-center justify-between text-zinc-300">
                              <span>DISTRICT CONTROL</span>
                              <span
                                className={
                                  nearbyResponse?.districtControl?.name &&
                                  nearbyResponse.districtControl.name !== 'NOT RESOLVED' &&
                                  nearbyResponse.districtControl.name !== 'UNAVAILABLE'
                                    ? 'text-emerald-400 font-semibold tracking-wider'
                                    : 'text-zinc-500 font-semibold tracking-wider'
                                }
                              >
                                {nearbyResponse?.districtControl?.name &&
                                nearbyResponse.districtControl.name !== 'NOT RESOLVED' &&
                                nearbyResponse.districtControl.name !== 'UNAVAILABLE'
                                  ? '........ SENT'
                                  : '..... SKIPPED'}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Final State Disclaimer Card */}
                      {transmissionState === 'transmitted' && (
                        <div className="bg-[#060a08] border border-emerald-500/30 rounded p-3 text-center space-y-1 select-none animate-in fade-in duration-200">
                          <div className="font-mono text-[10.5px] font-semibold text-emerald-400 tracking-[0.14em] uppercase">
                            RESPONSE PACKET TRANSMITTED
                          </div>
                          <div className="font-mono text-[7.5px] sm:text-[8px] text-zinc-500 tracking-[0.10em] sm:tracking-[0.16em] uppercase">
                            SIMULATION // NO EXTERNAL DISPATCH PERFORMED
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Panel Footer */}
                <div className="mt-auto pt-4 pb-1 border-t border-zinc-800/80 flex items-center justify-between">
                  <div className="font-mono text-[8px] text-zinc-600 tracking-widest uppercase">
                    SYSTEM NOMINAL // TELEMETRY VERIFIED
                  </div>
                  <div className="font-mono text-[8.5px] text-zinc-600 tracking-widest uppercase">
                    ARCHIVE VERIFIED // SANKET
                  </div>
                </div>
              </div>
            </aside>
          </>
        )}

        {/* ── BOTTOM UTILITY STRIP ─────────────────────────────────── */}
        <footer className="border-t border-white/[0.06] py-6 px-8 mt-auto w-full bg-[#05070a]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Left Action */}
            <div className="flex flex-col gap-1">
              <Link href="/" className="text-emerald-400 text-xs font-semibold tracking-wide hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5 uppercase">
                <span>EXPLORE LIVE FIRE MAP</span>
                <span className="text-sm">→</span>
              </Link>
              <p className="text-zinc-500 text-[11px]">View real-time fire detections across India</p>
            </div>
            
            {/* Center Satellite Passes */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-[8.5px] text-zinc-500 font-mono tracking-[0.2em] uppercase">RECENT PASSES</span>
              <div className="flex items-center gap-2 flex-wrap justify-center">
                {['VIIRS-1', 'VIIRS-2', 'MODIS', 'NPP', 'NOAA-20'].map((sat) => (
                  <span
                    key={sat}
                    className="px-2 py-0.5 bg-[#0a0c10] border border-zinc-800 rounded text-[9px] text-zinc-400 font-mono tracking-wider"
                  >
                    {sat}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Tagline */}
            <div className="text-left md:text-right flex flex-col justify-center">
              <span className="text-zinc-600 text-[9.5px] font-mono tracking-[0.2em] uppercase leading-relaxed">
                FROM OBSERVATION <br />
                <span className="text-zinc-400">TO A SAFER TOMORROW.</span>
              </span>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}
