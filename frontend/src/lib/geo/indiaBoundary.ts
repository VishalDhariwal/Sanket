import * as THREE from "three";
import { latLonToVector3 } from "./coordinates";

/**
 * Authoritative boundary polygon points tracing the sovereign borders and coastline of India.
 * Formats: [latitude, longitude] in degrees.
 */
export const INDIA_BOUNDARY_COORDS: [number, number][] = [
  // ── 1. Northern Jammu & Kashmir / Ladakh / Karakoram ──
  [37.05, 74.60],
  [36.90, 75.40],
  [36.30, 75.90],
  [35.80, 76.50],
  [35.50, 77.80],
  [35.00, 78.30],
  [34.80, 78.60],
  [34.20, 79.10],
  [33.70, 79.20],
  [33.20, 79.30],
  [32.60, 78.90],
  [31.80, 78.60],
  [31.20, 79.30],

  // ── 2. Uttarakhand & Himalayan Border ──
  [30.90, 80.10],
  [30.20, 81.00],
  [29.70, 80.50],
  [28.90, 80.10],
  [28.30, 81.30],
  [27.90, 82.20],
  [27.50, 83.20],
  [27.20, 84.10],
  [26.90, 85.10],
  [26.60, 86.20],
  [26.50, 87.20],
  [26.70, 88.00],

  // ── 3. Sikkim ──
  [27.10, 88.10],
  [27.50, 88.00],
  [27.80, 88.20],
  [28.10, 88.70],
  [27.70, 88.90],
  [27.10, 88.80],

  // ── 4. West Bengal / Assam / Bhutan Northern Line ──
  [26.80, 89.80],
  [26.90, 91.00],
  [27.30, 91.90],

  // ── 5. Arunachal Pradesh (Eastern Himalayan Crest) ──
  [27.80, 92.50],
  [28.00, 93.10],
  [28.30, 93.80],
  [28.70, 94.70],
  [29.40, 95.00],
  [29.00, 95.80],
  [28.50, 96.40],
  [28.20, 97.20], // Kibithu — easternmost point of India
  [27.50, 96.80],
  [27.00, 96.00],

  // ── 6. Nagaland, Manipur, Mizoram (Indo-Myanmar Border) ──
  [26.50, 95.20],
  [25.80, 94.90],
  [25.50, 94.60],
  [24.80, 94.30],
  [24.50, 94.10],
  [23.80, 93.40],
  [23.20, 93.30],
  [22.80, 93.10],
  [22.20, 93.00],
  [21.90, 92.90], // Southern tip of Mizoram
  [22.30, 92.20],
  [22.90, 92.40],

  // ── 7. Tripura & Meghalaya ──
  [23.20, 91.40],
  [24.10, 91.30],
  [24.60, 92.20],
  [25.10, 92.00],
  [25.10, 91.50],
  [25.20, 90.00],
  [25.90, 89.90],
  [26.20, 89.80],

  // ── 8. West Bengal Delta & Sundarbans Coast ──
  [25.30, 88.80],
  [24.50, 88.30],
  [23.80, 88.70],
  [22.60, 89.10],
  [21.60, 88.20], // Sundarbans Coastline / Bay of Bengal

  // ── 9. Eastern Coastline (Bay of Bengal) ──
  [21.50, 87.10], // Balasore / Odisha
  [20.30, 86.70], // Paradip
  [19.80, 85.80], // Puri
  [19.20, 84.90], // Gopalpur
  [18.30, 84.10], // Srikakulam
  [17.70, 83.30], // Visakhapatnam
  [16.80, 82.30], // Kakinada
  [15.80, 80.60], // Machilipatnam / Krishna Delta
  [15.00, 80.10], // Ongole
  [14.40, 80.00], // Nellore
  [13.10, 80.30], // Chennai
  [11.90, 79.80], // Puducherry
  [10.80, 79.85], // Point Calimere
  [9.80, 79.00],  // Palk Bay
  [9.30, 79.10],  // Rameswaram
  [8.80, 78.15],  // Tuticorin
  [8.08, 77.55],  // Kanyakumari — Southernmost tip of mainland India

  // ── 10. Western Coastline (Arabian Sea) ──
  [8.50, 76.95],  // Trivandrum
  [9.50, 76.30],  // Alappuzha
  [10.00, 76.20], // Kochi
  [11.25, 75.77], // Kozhikode
  [11.87, 75.37], // Kannur
  [12.87, 74.84], // Mangalore
  [13.35, 74.70], // Udupi
  [14.80, 74.13], // Karwar
  [15.30, 73.80], // Goa
  [16.50, 73.30], // Ratnagiri
  [18.95, 72.82], // Mumbai
  [19.80, 72.75], // Dahanu
  [20.50, 72.90], // Daman
  [21.20, 72.80], // Surat

  // ── 11. Gujarat (Kathiawar Peninsula & Kutch) ──
  [21.10, 72.00], // Bhavnagar
  [20.75, 70.90], // Diu
  [20.90, 70.30], // Somnath
  [21.60, 69.60], // Porbandar
  [22.25, 68.95], // Dwarka
  [22.80, 70.10], // Kandla
  [23.00, 69.00], // Mandvi
  [23.70, 68.50], // Koteshwar / Sir Creek — westernmost tip

  // ── 12. Rann of Kutch & Rajasthan Desert Border ──
  [24.20, 69.00],
  [24.50, 71.00],
  [25.00, 71.10], // Barmer
  [26.00, 70.50],
  [27.00, 70.00], // Jaisalmer
  [28.00, 71.20], // Bikaner
  [29.00, 72.50], // Ganganagar

  // ── 13. Punjab, Jammu & Kashmir Western Line ──
  [30.50, 74.20], // Firozpur
  [31.60, 74.60], // Wagah / Amritsar
  [32.30, 74.80], // Pathankot / Jammu
  [32.80, 74.50], // Jammu
  [33.70, 74.10], // Poonch
  [34.30, 73.90], // Uri
  [34.90, 74.50], // Kargil
  [35.60, 75.10], // Skardu
  [36.50, 74.80], // Hunza
  [37.05, 74.60], // Closed loop back to Siachen!
];

/**
 * Converts boundary points into a smooth 3D Vector3 array on Earth's spherical surface.
 */
export function getIndiaBoundaryVectors(radius = 2.0, altitude = 0.006): THREE.Vector3[] {
  return INDIA_BOUNDARY_COORDS.map(([lat, lon]) =>
    latLonToVector3(lat, lon, radius, altitude)
  );
}
