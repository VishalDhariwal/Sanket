// Client for the SANKET v2 service.
//
// No mock fallback. The previous layer silently substituted mock hotspots when the
// backend was unreachable, which meant a demo could look healthy while serving
// invented data. Here a failure surfaces as a failure.

import type {
  Alert, FacilityDetail, HealthResponse, LiveResponse, ModelCard, Facility,
} from "../types/sanket";

export const getApiBase = (): string => {
  if (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_API_BASE_URL) {
    return process.env.NEXT_PUBLIC_API_BASE_URL;
  }
  if (typeof window !== "undefined" && window.location?.hostname) {
    return `http://${window.location.hostname}:8000`;
  }
  return "http://localhost:8000";
};

export const API_BASE = getApiBase();

export class ApiError extends Error {
  constructor(message: string, readonly status?: number, readonly endpoint?: string) {
    super(message);
    this.name = "ApiError";
  }
}

async function get<T>(path: string, timeoutMs = 20000): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });
  } catch (err) {
    throw new ApiError(
      `Cannot reach the SANKET service at ${API_BASE}. Is it running? ` +
      `(cd 11_service && uvicorn server:app --port 8000)`,
      undefined, path,
    );
  }
  if (!res.ok) {
    let detail = "";
    try { detail = (await res.json())?.detail ?? ""; } catch { /* body not json */ }
    throw new ApiError(detail || `${res.status} ${res.statusText}`, res.status, path);
  }
  return res.json() as Promise<T>;
}

export const getHealth = () => get<HealthResponse>("/api/v2/health");
export const getModelCard = () => get<ModelCard>("/api/v2/model");
export const getLive = (limit = 2000) =>
  get<LiveResponse>(`/api/v2/live?limit=${limit}`, 30000);
export const getAlerts = (limit = 100) =>
  get<{ count: number; threshold: number; note: string; alerts: Alert[] }>(
    `/api/v2/alerts?limit=${limit}`, 30000);
export const getFacilities = (servableOnly = false, limit = 3000) =>
  get<{ total: number; servable: number | null; returned: number; facilities: Facility[] }>(
    `/api/v2/facilities?servable_only=${servableOnly}&limit=${limit}`);
export const getFacility = (id: string) =>
  get<FacilityDetail>(`/api/v2/facilities/${encodeURIComponent(id)}`);

export async function refresh(): Promise<void> {
  const res = await fetch(`${API_BASE}/api/v2/refresh`, {
    method: "POST", signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new ApiError(`refresh failed: ${res.status}`, res.status, "/api/v2/refresh");
}

/** "4 min ago" / "2 h ago" — the feed's age matters more than its timestamp. */
export function ageLabel(seconds: number | null | undefined): string {
  if (seconds == null) return "never";
  if (seconds < 90) return `${Math.round(seconds)}s ago`;
  if (seconds < 5400) return `${Math.round(seconds / 60)} min ago`;
  return `${(seconds / 3600).toFixed(1)} h ago`;
}

export function fmt(n: number | null | undefined, digits = 2): string {
  return n == null || Number.isNaN(n) ? "—" : n.toFixed(digits);
}
