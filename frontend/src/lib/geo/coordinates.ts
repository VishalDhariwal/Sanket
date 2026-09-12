import * as THREE from "three";

/**
 * Converts Geographic Latitude and Longitude to 3D Cartesian coordinates on a sphere.
 *
 * Coordinates standard:
 * - Latitude: -90° (South Pole) to +90° (North Pole)
 * - Longitude: -180° (West) to +180° (East)
 *
 * In Three.js SphereGeometry:
 * - u = (lon + 180) / 360  [0, 1]
 * - v = (90 - lat) / 180   [0, 1]
 *
 * @param latDeg Latitude in degrees
 * @param lonDeg Longitude in degrees
 * @param radius Sphere radius (default: 2.0)
 * @param altitude Elevation offset above surface (default: 0.004 to prevent z-fighting)
 */
export function latLonToVector3(
  latDeg: number,
  lonDeg: number,
  radius = 2.0,
  altitude = 0.004
): THREE.Vector3 {
  const r = radius + altitude;
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lonDeg + 180) * (Math.PI / 180);

  const x = -(r * Math.sin(phi) * Math.cos(theta));
  const y = r * Math.cos(phi);
  const z = r * Math.sin(phi) * Math.sin(theta);

  return new THREE.Vector3(x, y, z);
}

/**
 * Computes surface normal unit vector at a given latitude/longitude.
 */
export function getSurfaceNormal(latDeg: number, lonDeg: number): THREE.Vector3 {
  return latLonToVector3(latDeg, lonDeg, 1.0, 0.0).normalize();
}

/**
 * Formats coordinates for telemetry readouts.
 * E.g., "LAT 21.8143° N   LON 79.5218° E"
 */
export function formatCoordinates(latDeg: number, lonDeg: number): string {
  const latDir = latDeg >= 0 ? "N" : "S";
  const lonDir = lonDeg >= 0 ? "E" : "W";
  return `LAT ${Math.abs(latDeg).toFixed(4)}° ${latDir}  LON ${Math.abs(lonDeg).toFixed(4)}° ${lonDir}`;
}
