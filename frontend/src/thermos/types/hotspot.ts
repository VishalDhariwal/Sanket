export type CanonicalClassification =
  | "PERSISTENT_INDUSTRIAL"
  | "INDUSTRIAL_ANOMALY"
  | "CROP_RESIDUE"
  | "FOREST"
  | "WASTE"
  | "UNKNOWN"
  | "SEASONAL_INDUSTRIAL"
  | "OFFSHORE";

// Allow both canonical SIH identifiers and legacy human labels
export type Classification =
  | CanonicalClassification
  | "Industrial Fire"
  | "Gas Flare"
  | "Wildfire"
  | "Crop Burning"
  | "Persistent Heat"
  | "Unknown Anomaly";

export type RiskLevel = "Critical" | "High" | "Moderate" | "Low";

export interface ContextEntity {
  label: string;
  distance: string;
  type: "industrial" | "settlement" | "infrastructure" | "environmental" | string;
}

export interface Hotspot {
  id: string;
  latitude: number;
  longitude: number;
  region: string;
  satellite: string;
  brightness: number;
  confidence: number;
  classification: Classification;
  classificationConfidence: number;
  risk: RiskLevel;
  persistent: boolean;
  abnormal: boolean;
  historicalFrequency: number;
  thermalDeviation: number;
  nearbyIndustrialArea: boolean;
  populationExposure: string;
  context: ContextEntity[];
  // SIH 26162 Extensions
  frp?: number;
  dbt?: number;
  h3_9?: string;
  site_id?: number;
  site_name?: string;
  shap_reasons?: string[];
  anomaly_z?: number;
  acq_date?: string;
  acq_time?: string;
  daynight?: string;
  // 5 km Radius Geospatial Context
  frac_crop?: number;
  frac_tree?: number;
  frac_built?: number;
  nearest_heavy_name?: string;
  nearest_heavy_m?: number;
  tier?: string;
  site_distance?: number;
}

export interface AnomalyAlert {
  alert_id: string;
  kind: string;
  site_id: number;
  site_name: string;
  latitude: number;
  longitude: number;
  observed_frp: number;
  baseline_p99: number;
  z_score: number;
  severity: number;
  timestamp: string;
}

export interface FireEvent {
  event_id: string;
  classification: Classification;
  confidence: number;
  detection_count: number;
  platforms: string[];
  latitude: number;
  longitude: number;
  max_frp: number;
  total_frp: number;
  first_detected: string;
  last_detected: string;
  duration_hours: number;
  is_active: boolean;
  bbox: [number, number, number, number];
  shap_summary?: string[];
}

export interface FacilityRecord {
  site_id: number;
  facility_type: string;
  latitude: number;
  longitude: number;
  total_detections: number;
  frp_median: number;
  frp_p99: number;
  matched_name?: string;
}

export interface HotspotFilters {
  timeRange: "Today" | "24 hrs" | "7 days" | "Custom";
  classifications: Classification[];
  risks: RiskLevel[];
  layers: Record<string, boolean>;
}

export interface AnalysisResult {
  classification: Classification;
  confidence: number;
  behaviour: string;
  risk: RiskLevel;
  explanation: string;
  shap_reasons?: string[];
  latency_ms?: number;
  frac_crop?: number;
  frac_tree?: number;
  frac_built?: number;
  nearest_heavy_name?: string;
  nearest_heavy_m?: number;
  context?: ContextEntity[];
  tier?: string;
  snap_m?: number;
  cell?: string;
  persistent?: boolean;
  abnormal?: boolean;
  thermal_deviation?: number;
  probabilities?: {
    crop_residue?: number;
    forest?: number;
    built_up?: number;
    stage2_industrial?: number;
    sanket_classifier_prob?: number;
  };
  ml_models_executed?: string[];
}

// Canonical display helpers
export const CLASSIFICATION_META: Record<CanonicalClassification, { label: string; color: string; dotClass: string }> = {
  PERSISTENT_INDUSTRIAL: { label: "Persistent Industrial", color: "#8b5cf6", dotClass: "legend-dot--persistent_industrial" },
  INDUSTRIAL_ANOMALY: { label: "Industrial Anomaly", color: "#ef4444", dotClass: "legend-dot--industrial_anomaly" },
  CROP_RESIDUE: { label: "Crop Residue Stubble", color: "#eab308", dotClass: "legend-dot--crop_residue" },
  FOREST: { label: "Forest Fire", color: "#10b981", dotClass: "legend-dot--forest" },
  WASTE: { label: "Settlement & Waste", color: "#f97316", dotClass: "legend-dot--waste" },
  UNKNOWN: { label: "Uncertain / Abstained", color: "#94a3b8", dotClass: "legend-dot--unknown" },
  SEASONAL_INDUSTRIAL: { label: "Seasonal Heat", color: "#f59e0b", dotClass: "legend-dot--seasonal_industrial" },
  OFFSHORE: { label: "Offshore Activity", color: "#06b6d4", dotClass: "legend-dot--offshore" }
};

export function getFriendlyClassificationLabel(cls: Classification): string {
  if (cls in CLASSIFICATION_META) {
    return CLASSIFICATION_META[cls as CanonicalClassification].label;
  }
  return cls;
}
