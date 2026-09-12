import type { AnalysisResult, AnomalyAlert, Hotspot } from "../types/hotspot";
import { mockHotspots } from "../data/mockHotspots";

export async function getMockHotspots(): Promise<Hotspot[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...mockHotspots]), 150);
  });
}

export async function getMockHotspotById(id: string): Promise<Hotspot> {
  return new Promise((resolve, reject) => {
    const found = mockHotspots.find((h) => h.id === id);
    if (found) resolve(found);
    else reject(new Error(`Hotspot ${id} not found`));
  });
}

export async function getMockAlerts(): Promise<AnomalyAlert[]> {
  return [
    {
      alert_id: "ALT-20260907-001",
      kind: "INDUSTRIAL_ANOMALY",
      site_id: 2259,
      site_name: "Singrauli Super Thermal Power Belt",
      latitude: 24.121,
      longitude: 82.684,
      observed_frp: 245.0,
      baseline_p99: 91.3,
      z_score: 45.2,
      severity: 3.0,
      timestamp: "2 min ago"
    },
    {
      alert_id: "ALT-20260907-002",
      kind: "INDUSTRIAL_ANOMALY",
      site_id: 1847,
      site_name: "Jamnagar Refinery Complex Flare Surge",
      latitude: 22.472,
      longitude: 69.831,
      observed_frp: 188.5,
      baseline_p99: 72.0,
      z_score: 18.4,
      severity: 2.8,
      timestamp: "18 min ago"
    },
    {
      alert_id: "ALT-20260907-003",
      kind: "INDUSTRIAL_ANOMALY",
      site_id: 3104,
      site_name: "Ghazipur Landfill Deep Core Fire",
      latitude: 28.625,
      longitude: 77.329,
      observed_frp: 48.0,
      baseline_p99: 18.5,
      z_score: 9.8,
      severity: 2.1,
      timestamp: "42 min ago"
    }
  ];
}

export async function mockAnalyzeHotspot(hotspot: Hotspot): Promise<AnalysisResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const isAnomaly = hotspot.classification === "INDUSTRIAL_ANOMALY" || hotspot.abnormal;
      resolve({
        classification: hotspot.classification,
        confidence: hotspot.classificationConfidence || 94,
        behaviour: isAnomaly ? "Catastrophic flare surge detected (z > 5.0)" : hotspot.persistent ? "Persistent industrial facility baseline" : "Seasonal agricultural stubble burn",
        risk: isAnomaly ? "Critical" : hotspot.risk,
        explanation: hotspot.shap_reasons && hotspot.shap_reasons.length > 0
          ? `Top Model Decision Factors: ${hotspot.shap_reasons.join(" • ")}`
          : `Multi-modal inference: Classified as ${hotspot.classification} with ${hotspot.classificationConfidence}% confidence.`,
        shap_reasons: hotspot.shap_reasons || [
          "Historical Baseline: Verified correlation with persistent thermal registry",
          "Thermal Intensity: Radiative power profile conforms to site operational baseline",
          "Multi-Spectral AI: High classification confidence derived from dual-tier model ensemble"
        ]
      });
    }, 400);
  });
}

export async function mockCreateGeoFence(radiusKm: number): Promise<{ radiusKm: number; settlements: number; exposure: string; priority: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const settlements = Math.max(1, Math.round(radiusKm * 1.6));
      const exposure = radiusKm > 15 ? "High" : radiusKm > 8 ? "Moderate" : "Low";
      const priority = radiusKm > 10 ? "Priority 1 - Urgent" : "Priority 2 - Standard";
      resolve({ radiusKm, settlements, exposure, priority });
    }, 300);
  });
}

export async function mockCreateIncidentReport(hotspot: Hotspot): Promise<{ status: string; reportId: string; generatedAt: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: "ready",
        reportId: `REP-${hotspot.id}-${Date.now().toString().slice(-4)}`,
        generatedAt: new Date().toISOString(),
      });
    }, 350);
  });
}
