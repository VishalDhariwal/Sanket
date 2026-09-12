import * as THREE from "three";
import { INDIA_TARGET, TARGET_WORLD_POINT } from "@/config/target.config";

export interface ThermalHotspotConfig {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  isPrimary: boolean;
  intensity: number;
  temperatureK: number;
  pulseRate: number;
}

export const THERMAL_HOTSPOTS: ThermalHotspotConfig[] = [
  {
    id: "hotspot-primary",
    name: "Jharkhand Basin Anomaly",
    latitude: INDIA_TARGET.latitude,
    longitude: INDIA_TARGET.longitude,
    isPrimary: true,
    intensity: 1.0,
    temperatureK: 842,
    pulseRate: 2.6,
  },
  {
    id: "hotspot-dhanbad",
    name: "Dhanbad Coal Sector",
    latitude: 23.79,
    longitude: 86.43,
    isPrimary: false,
    intensity: 0.65,
    temperatureK: 710,
    pulseRate: 2.1,
  },
  {
    id: "hotspot-rourkela",
    name: "Rourkela Steel Basin",
    latitude: 22.25,
    longitude: 84.85,
    isPrimary: false,
    intensity: 0.58,
    temperatureK: 670,
    pulseRate: 1.9,
  },
  {
    id: "hotspot-korba",
    name: "Korba Energy Basin",
    latitude: 22.36,
    longitude: 82.71,
    isPrimary: false,
    intensity: 0.62,
    temperatureK: 690,
    pulseRate: 2.3,
  },
  {
    id: "hotspot-singrauli",
    name: "Singrauli Industrial Zone",
    latitude: 24.20,
    longitude: 82.67,
    isPrimary: false,
    intensity: 0.55,
    temperatureK: 640,
    pulseRate: 1.8,
  },
  {
    id: "hotspot-angul",
    name: "Angul Smelter Belt",
    latitude: 20.95,
    longitude: 85.22,
    isPrimary: false,
    intensity: 0.48,
    temperatureK: 615,
    pulseRate: 2.4,
  },
  {
    id: "hotspot-durgapur",
    name: "Durgapur Industrial Belt",
    latitude: 23.52,
    longitude: 87.31,
    isPrimary: false,
    intensity: 0.52,
    temperatureK: 635,
    pulseRate: 1.7,
  },
  {
    id: "hotspot-bhilai",
    name: "Bhilai Complex",
    latitude: 21.19,
    longitude: 81.38,
    isPrimary: false,
    intensity: 0.50,
    temperatureK: 620,
    pulseRate: 2.0,
  },
  {
    id: "hotspot-chandrapur",
    name: "Chandrapur Sector",
    latitude: 19.96,
    longitude: 79.30,
    isPrimary: false,
    intensity: 0.44,
    temperatureK: 595,
    pulseRate: 1.6,
  },
  {
    id: "hotspot-nagpur",
    name: "Nagpur Corridor",
    latitude: 21.15,
    longitude: 79.08,
    isPrimary: false,
    intensity: 0.46,
    temperatureK: 605,
    pulseRate: 2.2,
  },
  {
    id: "hotspot-bellary",
    name: "Bellary Mining Belt",
    latitude: 15.14,
    longitude: 76.92,
    isPrimary: false,
    intensity: 0.38,
    temperatureK: 585,
    pulseRate: 1.1,
  },
  {
    id: "hotspot-jharia",
    name: "Jharia Deep Seam Sector",
    latitude: 23.75,
    longitude: 86.42,
    isPrimary: false,
    intensity: 0.68,
    temperatureK: 735,
    pulseRate: 1.2,
  },
  {
    id: "hotspot-talcher",
    name: "Talcher Thermal Belt",
    latitude: 20.95,
    longitude: 85.23,
    isPrimary: false,
    intensity: 0.40,
    temperatureK: 575,
    pulseRate: 0.9,
  },
  {
    id: "hotspot-vindhyachal",
    name: "Vindhyachal Basin",
    latitude: 24.10,
    longitude: 82.65,
    isPrimary: false,
    intensity: 0.45,
    temperatureK: 590,
    pulseRate: 1.0,
  },
  {
    id: "hotspot-ramagundam",
    name: "Ramagundam Energy Sector",
    latitude: 18.76,
    longitude: 79.48,
    isPrimary: false,
    intensity: 0.36,
    temperatureK: 560,
    pulseRate: 0.85,
  },
  {
    id: "hotspot-neyveli",
    name: "Neyveli Lignite Belt",
    latitude: 11.60,
    longitude: 79.48,
    isPrimary: false,
    intensity: 0.34,
    temperatureK: 545,
    pulseRate: 0.95,
  },
];

/**
 * Global shared vector holding the exact current world position of the PRIMARY hotspot.
 * Continuously updated every frame in ThermalHotspots.tsx / TargetLockReticle.tsx.
 * Initialized to estimated world position to prevent frame-0 race conditions.
 */
export const activePrimaryHotspotWorldPosition = TARGET_WORLD_POINT.clone();

/**
 * Global shared vector holding the exact current world position of the SATELLITE SENSOR APERTURE.
 * Continuously updated every frame in Satellite.tsx via sensorApertureRef.getWorldPosition().
 * Initialized to approximate satellite position; corrected on first frame.
 */
export const activeSatelliteSensorWorldPosition = new THREE.Vector3(-0.60, 0.26, 3.6);
