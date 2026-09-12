import * as THREE from "three";
import { latLonToVector3 } from "@/lib/geo/coordinates";

export interface GeoTargetConfig {
  id: string;
  region: string;
  subLabel: string;
  latitude: number;
  longitude: number;
  altitudeOffset: number;
}

/**
 * Single authoritative mission target coordinate:
 * Jharkhand Basin / Bokaro-Dhanbad Industrial Corridor
 * Latitude: 23.8241° N, Longitude: 86.4428° E
 */
export const INDIA_TARGET: GeoTargetConfig = {
  id: "target-in-jharkhand",
  region: "JHARKHAND / BOKARO-DHANBAD",
  subLabel: "PRIMARY THERMAL ANOMALY ZONE",
  latitude: 23.8241,
  longitude: 86.4428,
  altitudeOffset: 0.006,
};

/**
 * Returns the local position vector of the target on Earth's sphere.
 */
export function getIndiaLocalPosition(
  radius = 2.0,
  altitude = INDIA_TARGET.altitudeOffset
): THREE.Vector3 {
  return latLonToVector3(
    INDIA_TARGET.latitude,
    INDIA_TARGET.longitude,
    radius,
    altitude
  );
}

/**
 * Computes the authoritative world-space transform and surface normal
 * at Earth's standard mission orientation (worldPosition [1.4, -1.6, 0.0], rotation Y 3.26 rad).
 */
export function computeTargetWorldTransform(
  earthCenter = new THREE.Vector3(1.4, -1.6, 0.0),
  rotationY = 3.26,
  radius = 2.0
) {
  const local = latLonToVector3(INDIA_TARGET.latitude, INDIA_TARGET.longitude, radius, 0.0);
  const rotQuat = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(0, rotationY, 0, "YXZ")
  );
  const worldPos = local.clone().applyQuaternion(rotQuat).add(earthCenter);
  const surfaceNormal = worldPos.clone().sub(earthCenter).normalize();
  return { worldPos, surfaceNormal, local };
}

const defaultTransform = computeTargetWorldTransform();

export const TARGET_WORLD_POINT = defaultTransform.worldPos;
export const TARGET_WORLD_NORMAL = defaultTransform.surfaceNormal;

/**
 * Authoritative camera approach position formula:
 * targetSurfacePoint + targetNormal * altitude
 */
export function getApproachPosition(altitude: number): THREE.Vector3 {
  return TARGET_WORLD_POINT.clone().addScaledVector(TARGET_WORLD_NORMAL, altitude);
}

/**
 * Global shared vector holding the exact current world position of the India target.
 * Continuously updated by IndiaTarget.tsx / TargetLockReticle.tsx every frame.
 * Initialized to TARGET_WORLD_POINT to prevent frame-0 race conditions.
 */
export const activeTargetWorldPosition = TARGET_WORLD_POINT.clone();

