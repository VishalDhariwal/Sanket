// SANKET v2 API types.
//
// There is no fire-type taxonomy here. The frozen models answer two narrow questions —
// "is this facility burning unusually for itself?" and "is this built-up recurring cell
// industrial?" — and neither produces a class like CROP_RESIDUE or FOREST. The old
// 8-class vocabulary is gone rather than faked.

export type AnomalyStatus = "NORMAL" | "ANOMALOUS" | "INSUFFICIENT_HISTORY";
export type CellStatus = "SCORED" | "OUT_OF_SCOPE" | "NEW_LOCATION" | "NO_PACK";
export type ServiceMode =
  | "FULL" | "ANOMALY_ONLY" | "CLASSIFIER_ONLY" | "MODELS_ONLY" | "NO_MODELS";

export const ANOMALY_META: Record<AnomalyStatus, { label: string; color: string; hint: string }> = {
  ANOMALOUS: {
    label: "Anomalous",
    color: "#ef4444",
    hint: "Burning outside this facility's own historical normal.",
  },
  NORMAL: {
    label: "Normal",
    color: "#34d399",
    hint: "Consistent with this facility's own history.",
  },
  INSUFFICIENT_HISTORY: {
    label: "Not judged",
    color: "#71717a",
    hint: "Too little history here for the detector to know what normal looks like.",
  },
};

export const CELL_META: Record<CellStatus, { label: string; color: string; hint: string }> = {
  SCORED: { label: "Scored", color: "#818cf8", hint: "Built-up recurring cell, inside the classifier's validated scope." },
  OUT_OF_SCOPE: { label: "Out of scope", color: "#52525b", hint: "Not built-up — the classifier is not valid here, so it is left unscored." },
  NEW_LOCATION: { label: "New location", color: "#a1a1aa", hint: "No multi-year history at this location. Nothing to score." },
  NO_PACK: { label: "No pack", color: "#52525b", hint: "Serving pack not loaded." },
};

export interface FeedStatus {
  detections: number;
  age_seconds: number | null;
  stale: boolean;
  sources_ok: string[];
  sources_failed: { source: string; error: string }[];
  bbox: string;
  days: number;
  key_present: boolean;
  note: string;
}

export interface CellScope {
  rule: string;
  in_scope: number | null;
  total: number | null;
  why: string;
}

export interface HealthResponse {
  ok: boolean;
  version: string;
  bundles: {
    mode: ServiceMode;
    models_ready: boolean;
    cells_ready: boolean;
    facilities_ready: boolean;
    classifier_run: string | null;
    anomaly_run: string | null;
    pack_generated_utc: string | null;
    baseline_cutoff: string | null;
    counts: Record<string, number>;
    thresholds: { classifier: number; anomaly: number };
    cell_scope?: CellScope;
    // the anomaly model is a pickle; a version drift here means every facility
    // verdict is computed by a slightly different model than the one measured
    sklearn?: { expected: string | null; actual: string | null; match: boolean | null };
    problems: { what: string; detail: string }[];
  };
  feed: FeedStatus;
}

export interface ModelCard {
  classifier: {
    run_id: string | null;
    question: string | null;
    unit_of_analysis: string | null;
    n_features: number;
    threshold: number;
    validation?: { design?: string; roc?: number; ci?: [number, number] } | null;
    test?: { basis?: string; roc?: number; ci?: [number, number] } | null;
    output_note?: string | null;
  };
  anomaly: {
    run_id: string | null;
    question: string | null;
    threshold: number;
    detection_floor: string | null;
    sufficient_history?: { min_prior_detections?: number; min_months?: number } | null;
  };
  cell_scope?: CellScope;
  hard_limits: string[];
  pack_limits: string[];
}

export interface Facility {
  facility_id: string;
  facility_name: string | null;
  facility_type: string | null;
  lat: number;
  lon: number;
  servable: boolean;
  prior_detections: number | null;
  months_seen: number | null;
  first_seen: string | null;
  last_seen: string | null;
  base_frp_median: number | null;
  base_frp_sd: number | null;
  frp_p99: number | null;
}

export interface Alert {
  facility_id: string;
  facility_name: string | null;
  facility_type: string | null;
  lat: number;
  lon: number;
  acq_date: string;
  anomaly_score: number;
  margin: number;
  frp_mean: number;
  frp_max: number;
  frp_vs_baseline: number | null;
  exceeds_detection_floor: boolean;
  base_frp_median: number | null;
  base_frp_sd: number | null;
  brightness_mean: number | null;
  observation_count: number;
  night_fraction_event: number;
  prior_detections: number | null;
  months_seen: number | null;
  satellites: string[] | null;
  status: AnomalyStatus;
}

export interface Detection {
  detection_id: string;
  latitude: number;
  longitude: number;
  frp: number | null;
  brightness: number | null;
  confidence: number | null;
  daynight: string;
  acq_date: string;
  acq_time: string;
  satellite: string;
  source: string;
  cell: string | null;
  cell_status: CellStatus;
  cell_snap_m: number | null;
  industrial_score: number | null;
  industrial_rank: number | null;
  cell_events_total: number | null;
  cell_years_active: number | null;
  nearest_heavy_name: string | null;
  nearest_heavy_m: number | null;
  facility_id: string | null;
  facility_name: string | null;
  facility_status: AnomalyStatus | null;
  anomaly_score: number | null;
}

export interface FacilityDetail {
  facility: Facility;
  servable: boolean;
  verdict: AnomalyStatus | "NO_ACTIVITY";
  why: string;
  detection_floor: string;
  today: {
    acq_date: string;
    frp_mean: number;
    frp_max: number;
    brightness_mean: number | null;
    observation_count: number;
    night_fraction_event: number;
    anomaly_score: number | null;
    status: AnomalyStatus;
    frp_vs_baseline: number | null;
    exceeds_detection_floor: boolean;
    satellites: string[] | null;
  }[];
}

export interface LiveResponse {
  feed: FeedStatus;
  mode: ServiceMode;
  count: number;
  cell_status_counts: Record<string, number>;
  facility_status_counts: Record<string, number>;
  note: string;
  features: { geometry: { coordinates: [number, number] }; properties: Detection }[];
}
