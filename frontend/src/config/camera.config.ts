import * as THREE from "three";
import {
  TARGET_WORLD_POINT,
  TARGET_WORLD_NORMAL,
  getApproachPosition,
} from "@/config/target.config";

/**
 * SANKET Master Cinematic Camera & Trajectory Configuration
 *
 * UNIFIED SCROLL JOURNEY (0.00 to 1.00):
 *
 * ORBIT PHASE (0.00 — 0.55):
 * 0.00 — Entry hero: Wide establishing view, large Earth lower-right, SANKET UI
 * 0.12 — Orbital movement: Camera begins space glide
 * 0.24 — Satellite hero: Close foreground framing of Landsat 8
 * 0.34 — Fly past: Glancing over satellite shoulder toward Earth
 * 0.44 — India alignment: Frames India & target lock reticle
 * 0.50 — Target locked: 100% acquisition lock
 * 0.52 — Sensor beam: Brilliant white volumetric beam illuminates India target
 *
 * DESCENT PHASE (0.55 — 0.78):
 * 0.58 — Camera tracks down the white beam toward India (Altitude 520km -> 280km)
 * 0.68 — Atmospheric entry: Earth horizon rushes forward, atmospheric haze swells
 * 0.77 — Stratospheric overcast storm clouds reach total visual occlusion (density = 1.0)
 * 0.78 — Complete cloud bank: Seamless hidden scene swap to ground scale (FOV matches at 38°)
 *
 * GROUND ARRIVAL & APPROACH PHASE (0.78 — 1.00):
 * 0.78 — Shot 1: High oblique reveal of sprawling petrochemical refinery emerging below cloud base
 * 0.84 — Shot 2: Slow controlled heavy crane descent through atmospheric night haze
 * 0.91 — Shot 3: Camera moves past foreground industrial pipe rack geometry (scale parallax)
 * 0.96 — Shot 4: Camera approaches dense processing sector and fractionating towers
 * 1.00 — Shot 5: Settles into elevated survey vantage framing the future FIRE_ORIGIN failure zone
 */

export interface CameraWaypoint {
  progress: number;
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

// 1. Orbital Trajectory (progress 0.00 to 0.78)
// Monotonic forward cinematic push toward India target:
// - Camera position continuously approaches India with strictly decreasing distance
// - LookAt smoothly glides from Earth establishing frame to India acquisition lock
// - Camera approach endpoint strictly follows: targetSurfacePoint + targetNormal * altitude
// - FOV monotonically narrows from 42.0° to 38.0° with zero zoom-out pulse
const pos078 = getApproachPosition(0.18);
const pos066 = getApproachPosition(0.70);

export const ORBIT_WAYPOINTS: CameraWaypoint[] = [
  {
    progress: 0.00,
    position: [-0.40, 0.20, 4.80],
    lookAt: [1.40, -1.00, 0.00],
    fov: 42.0,
  },
  {
    progress: 0.16,
    position: [0.00, 0.12, 4.30],
    lookAt: [1.42, -0.88, 0.60],
    fov: 41.0,
  },
  {
    // p=0.34: lookAt steered toward target Z (1.00→1.40) to reduce CatmullRom
    // northward overshoot between this waypoint and TARGET_WORLD_POINT at p=0.50.
    progress: 0.34,
    position: [0.48, -0.06, 3.70],
    lookAt: [1.47, -0.83, 1.40],
    fov: 40.0,
  },
  {
    progress: 0.50,
    position: [1.02, -0.32, 3.10],
    lookAt: [TARGET_WORLD_POINT.x, TARGET_WORLD_POINT.y, TARGET_WORLD_POINT.z],
    fov: 39.5,
  },
  {
    progress: 0.66,
    position: [pos066.x, pos066.y, pos066.z],
    lookAt: [TARGET_WORLD_POINT.x, TARGET_WORLD_POINT.y, TARGET_WORLD_POINT.z],
    fov: 38.8,
  },
  {
    progress: 0.78,
    position: [pos078.x, pos078.y, pos078.z],
    lookAt: [TARGET_WORLD_POINT.x, TARGET_WORLD_POINT.y, TARGET_WORLD_POINT.z],
    fov: 38.0,
  },
];

// 2. Ground Arrival & Approach Trajectory (progress 0.78 to 1.00)
// Continuous 5-shot cinematic sequence down into the petrochemical complex:
// - FOV starts at 38° (matching the orbital exit FOV with 0 pop) and tightens to 34°
// - Camera descends from 110m high oblique reveal to 15m elevated survey vantage
// - Focuses lookAt solidly on FIRE_ORIGIN [-5, 16.5, -40]
export const GROUND_WAYPOINTS: CameraWaypoint[] = [
  {
    progress: 0.78,
    position: [24, 60, 130],
    lookAt: [-5, 18, -38],
    fov: 38,
  },
  {
    progress: 0.85,
    position: [16, 42, 90],
    lookAt: [-5, 17.5, -38],
    fov: 36,
  },
  {
    progress: 0.92,
    position: [8, 28, 55],
    lookAt: [-5, 17.2, -38],
    fov: 35,
  },
  {
    progress: 0.96,
    position: [2, 22, 30],
    lookAt: [-5, 17.5, -38],
    fov: 34,
  },
  {
    progress: 1.0,
    position: [-1, 18.5, 12],
    lookAt: [-5, 17.5, -38],
    fov: 34,
  },
];

// Splines for Orbit Trajectory (Centripetal parameterization prevents overshoot and loopbacks)
const orbitCamVectors = ORBIT_WAYPOINTS.map((w) => new THREE.Vector3(...w.position));
const orbitLookVectors = ORBIT_WAYPOINTS.map((w) => new THREE.Vector3(...w.lookAt));

export const orbitPositionSpline = new THREE.CatmullRomCurve3(orbitCamVectors, false, "centripetal", 0.5);
export const orbitLookAtSpline = new THREE.CatmullRomCurve3(orbitLookVectors, false, "centripetal", 0.5);

// Splines for Ground Trajectory
const groundCamVectors = GROUND_WAYPOINTS.map((w) => new THREE.Vector3(...w.position));
const groundLookVectors = GROUND_WAYPOINTS.map((w) => new THREE.Vector3(...w.lookAt));

export const groundPositionSpline = new THREE.CatmullRomCurve3(groundCamVectors, false, "catmullrom", 0.5);
export const groundLookAtSpline = new THREE.CatmullRomCurve3(groundLookVectors, false, "catmullrom", 0.5);

/**
 * Get unified camera FOV across all phases with seamless continuity
 */
export function getCameraFov(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));

  if (p < 0.78) {
    for (let i = 0; i < ORBIT_WAYPOINTS.length - 1; i++) {
      const w1 = ORBIT_WAYPOINTS[i];
      const w2 = ORBIT_WAYPOINTS[i + 1];
      if (p >= w1.progress && p <= w2.progress) {
        const segT = (p - w1.progress) / (w2.progress - w1.progress);
        return THREE.MathUtils.lerp(w1.fov, w2.fov, segT);
      }
    }
    return ORBIT_WAYPOINTS[ORBIT_WAYPOINTS.length - 1].fov;
  } else {
    for (let i = 0; i < GROUND_WAYPOINTS.length - 1; i++) {
      const w1 = GROUND_WAYPOINTS[i];
      const w2 = GROUND_WAYPOINTS[i + 1];
      if (p >= w1.progress && p <= w2.progress) {
        const segT = (p - w1.progress) / (w2.progress - w1.progress);
        return THREE.MathUtils.lerp(w1.fov, w2.fov, segT);
      }
    }
    return GROUND_WAYPOINTS[GROUND_WAYPOINTS.length - 1].fov;
  }
}

/**
 * Earth orientation parameters
 */
export const EARTH_ROTATION = {
  initialY: 3.26,
  targetY: 3.26,
  worldPosition: [1.4, -1.6, 0.0] as [number, number, number],
  radius: 2.0,
};

export const SATELLITE_POSITION: [number, number, number] = [-0.52, 0.20, 3.45];
