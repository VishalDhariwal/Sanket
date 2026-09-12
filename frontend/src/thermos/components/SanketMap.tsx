"use client";

// Live facility map.
//
// Colour carries state, but never alone — every state also differs in fill, size or
// halo, because red/green separate at ΔE 13.8 under deuteranopia and that is a floor,
// not a comfort. Marks:
//
//   anomalous facility   filled red + halo ring
//   normal facility      filled green
//   unjudged facility    hollow, grey outline        (no fill = no verdict)
//   loose detection      small dim dot               (smaller = less to say about it)

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Alert, Detection, Facility } from "../types/sanket";

export const MARK = { alert: "#ef4444", normal: "#34d399", unknown: "#8b8b94" };

const BASEMAPS = {
  dark: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
  satellite: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
} as const;
export type Basemap = keyof typeof BASEMAPS;

const styleFor = (b: Basemap): maplibregl.StyleSpecification => ({
  version: 8,
  sources: { base: { type: "raster", tiles: [BASEMAPS[b]], tileSize: 256,
                     attribution: "Tiles &copy; Esri" } },
  layers: [{ id: "base", type: "raster", source: "base", minzoom: 0, maxzoom: 19 }],
} as maplibregl.StyleSpecification);

const EMPTY: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: [] };

interface Props {
  facilities: Facility[];
  detections: Detection[];
  alerts: Alert[];
  selectedFacilityId?: string | null;
  onSelectFacility: (id: string) => void;
  basemap?: Basemap;
  showUnjudged?: boolean;
  showDetections?: boolean;
}

export default function SanketMap({
  facilities, detections, alerts, selectedFacilityId, onSelectFacility,
  basemap = "dark", showUnjudged = true, showDetections = true,
}: Props) {
  const el = useRef<HTMLDivElement | null>(null);
  const map = useRef<MapLibreMap | null>(null);
  const ready = useRef(false);
  const installRef = useRef<(() => void) | null>(null);
  const selectRef = useRef(onSelectFacility);
  const selRef = useRef<string | null | undefined>(selectedFacilityId);
  useEffect(() => { selectRef.current = onSelectFacility; }, [onSelectFacility]);
  useEffect(() => { selRef.current = selectedFacilityId; }, [selectedFacilityId]);

  const build = useCallback(() => {
    const alertBy = new Map(alerts.map((a) => [String(a.facility_id), a]));
    const facFc: GeoJSON.FeatureCollection = {
      type: "FeatureCollection",
      features: facilities
        .filter((f) => (showUnjudged || f.servable) && f.lat != null && f.lon != null)
        .map((f) => {
          const a = alertBy.get(String(f.facility_id));
          return {
            type: "Feature" as const,
            geometry: { type: "Point" as const, coordinates: [f.lon, f.lat] },
            properties: {
              facility_id: String(f.facility_id),
              name: f.facility_name ?? "(unnamed)",
              servable: !!f.servable,
              anomalous: !!a,
              ratio: a?.frp_vs_baseline ?? null,
              prior: f.prior_detections ?? 0,
            },
          };
        }),
    };
    const detFc: GeoJSON.FeatureCollection = {
      type: "FeatureCollection",
      features: showDetections
        ? detections
            .filter((d) => {
              const lat = d.latitude;
              const lon = d.longitude;
              const isSriLanka = lat >= 5.8 && lat <= 9.85 && lon >= 79.65 && lon <= 82.0;
              const isSouthOcean = lat < 8.0 && lon < 91.0;
              const isChinaNorth = lat > 35.7;
              const isTibetEast = lon >= 88.5 && lat > 29.5;
              const isTibetCentral = lon >= 80.0 && lon < 88.5 && lat > 30.5;
              const isTibetWest = lon >= 78.5 && lon < 80.0 && lat > 31.8;
              const isChinaEast = lon > 97.4;
              const isWestForeign =
                (lat >= 32.3 && lon < 74.85) ||
                (lat >= 31.9 && lat < 32.3 && lon < 74.85) ||
                (lat >= 31.6 && lat < 31.9 && lon < 74.60) ||
                (lat >= 31.1 && lat < 31.6 && lon < 74.57) ||
                (lat >= 30.8 && lat < 31.1 && lon < 74.45) ||
                (lat >= 30.3 && lat < 30.8 && lon < 74.00) ||
                (lat >= 29.8 && lat < 30.3 && lon < 73.80) ||
                (lat >= 28.5 && lat < 29.8 && lon < 73.00) ||
                (lat >= 26.5 && lat < 28.5 && lon < 70.20) ||
                (lat >= 24.0 && lat < 26.5 && lon < 69.80) ||
                (lat >= 23.0 && lat < 24.0 && lon < 68.60) ||
                lon < 68.1;
              return !isSriLanka && !isSouthOcean && !isChinaNorth && !isTibetEast && !isTibetCentral && !isTibetWest && !isChinaEast && !isWestForeign;
            })
            .map((d) => ({
              type: "Feature" as const,
              geometry: { type: "Point" as const, coordinates: [d.longitude, d.latitude] },
              properties: { status: d.facility_status ?? "LOOSE", frp: d.frp ?? 0 },
            }))
        : [],
    };
    return { facFc, detFc };
  }, [facilities, detections, alerts, showUnjudged, showDetections]);

  const buildRef = useRef(build);
  useEffect(() => { buildRef.current = build; }, [build]);

  const [debugState, setDebugState] = useState({ installCount: 0, lastError: "none", step: "init" });

  useEffect(() => {
    if (map.current || !el.current) return;
    const m = new maplibregl.Map({
      container: el.current, style: styleFor(basemap),
      center: [80.0, 22.6], zoom: 3.85, maxZoom: 16,
      attributionControl: { compact: true },
    });
    map.current = m;
    if (typeof window !== "undefined") (window as any).__sanket_map = m;
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");

    const install = () => {
      if (!m.isStyleLoaded()) {
        setDebugState(s => ({ ...s, step: "waiting_style" }));
        return;
      }
      setDebugState(s => ({ ...s, installCount: s.installCount + 1, step: "installing" }));
      const { facFc, detFc } = buildRef.current();
      if (m.getSource("facilities")) {
        (m.getSource("facilities") as maplibregl.GeoJSONSource)?.setData(facFc as any);
        (m.getSource("detections") as maplibregl.GeoJSONSource)?.setData(detFc as any);
        setDebugState(s => ({ ...s, step: "updated_data" }));
        return;
      }
      try {
        setDebugState(s => ({ ...s, step: "adding_sources" }));
        m.addSource("facilities", { type: "geojson", data: facFc });
        m.addSource("detections", { type: "geojson", data: detFc });

        m.addLayer({
          id: "det", type: "circle", source: "detections",
          paint: {
            "circle-radius": [
              "interpolate", ["linear"], ["zoom"],
              3, 4,
              6, 6.5,
              12, 12
            ],
            "circle-color": "#f97316",
            "circle-opacity": 0.95,
            "circle-stroke-width": 1.2,
            "circle-stroke-color": "#ffffff",
            "circle-stroke-opacity": 0.9,
          },
        });
        m.addLayer({
          id: "fac-halo", type: "circle", source: "facilities",
          filter: ["==", ["get", "anomalous"], true],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 4, 14, 10, 34],
            "circle-color": MARK.alert, "circle-opacity": 0.25,
            "circle-stroke-color": MARK.alert, "circle-stroke-width": 1.5,
            "circle-stroke-opacity": 0.7,
          },
        });
        m.addLayer({
          id: "fac", type: "circle", source: "facilities",
          paint: {
            "circle-radius": [
              "interpolate", ["linear"], ["zoom"],
              3, 5,
              7, 7.5,
              12, 13
            ],
            "circle-color": ["case",
              ["==", ["get", "anomalous"], true], MARK.alert,
              ["==", ["get", "servable"], true], MARK.normal,
              "rgba(129, 140, 248, 0.45)"],
            "circle-stroke-width": 1.5,
            "circle-stroke-color": ["case",
              ["==", ["get", "anomalous"], true], "#fecaca",
              ["==", ["get", "servable"], true], "#a7f3d0", "#818cf8"],
            "circle-opacity": 0.95,
          },
        });
        m.addLayer({
          id: "fac-sel", type: "circle", source: "facilities",
          filter: ["==", ["get", "facility_id"], "___none___"],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 4, 12, 10, 24],
            "circle-color": "rgba(0,0,0,0)",
            "circle-stroke-color": "#fbbf24", "circle-stroke-width": 2.5,
          },
        });
        ready.current = true;
        m.setFilter("fac-sel", ["==", ["get", "facility_id"], selRef.current ?? "___none___"]);
        setDebugState(s => ({ ...s, step: "ready_installed" }));
      } catch (err: any) {
        console.error("MapLibre install error:", err);
        setDebugState(s => ({ ...s, step: "error", lastError: String(err?.message || err) }));
      }
    };

    installRef.current = install;

    const pop = new maplibregl.Popup({ closeButton: false, offset: 12, className: "sk-pop" });
    
    if (m.isStyleLoaded()) {
      install();
    }
    m.on("load", install);
    m.on("style.load", install);

    m.on("mouseenter", "det", (e) => {
      m.getCanvas().style.cursor = "pointer";
      const p = e.features?.[0]?.properties as any;
      if (!p) return;
      const frp = Number(p.frp ?? 0);
      pop.setLngLat(e.lngLat).setHTML(
        `<div style="font:11px/1.55 ui-monospace,monospace;color:#e8e8ec;max-width:230px">
           <div style="font-weight:600;margin-bottom:2px;color:#f97316">● NASA FIRMS DETECTION</div>
           <div style="color:#e8e8ec">FRP: <strong>${frp.toFixed(1)} MW</strong></div>
           <div style="color:#8b8b94;margin-top:3px">Near Real-Time VIIRS / MODIS Satellite Pixel</div>
         </div>`
      ).addTo(m);
    });
    m.on("mouseleave", "det", () => { m.getCanvas().style.cursor = ""; pop.remove(); });

    m.on("mouseenter", "fac", (e) => {
      m.getCanvas().style.cursor = "pointer";
      const p = e.features?.[0]?.properties as any;
      if (!p) return;
      const servable = p.servable === true || p.servable === "true";
      const anom = p.anomalous === true || p.anomalous === "true";
      const verdict = !servable ? "not enough history to judge"
        : anom ? `anomalous — ${Number(p.ratio ?? 0).toFixed(1)}× its own normal`
        : "normal for this facility";
      pop.setLngLat(e.lngLat).setHTML(
        `<div style="font:11px/1.55 ui-monospace,monospace;color:#e8e8ec;max-width:230px">
           <div style="font-weight:600;margin-bottom:2px">${p.name}</div>
           <div style="color:${anom ? MARK.alert : servable ? MARK.normal : MARK.unknown}">${verdict}</div>
           <div style="color:#8b8b94;margin-top:3px">${p.prior} prior detections</div>
         </div>`).addTo(m);
    });
    m.on("mouseleave", "fac", () => { m.getCanvas().style.cursor = ""; pop.remove(); });
    m.on("click", "fac", (e) => {
      const id = (e.features?.[0]?.properties as any)?.facility_id;
      if (id) selectRef.current(String(id));
    });

    return () => { m.remove(); map.current = null; ready.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const m = map.current;
    if (!m || !m.isStyleLoaded()) return;
    const { facFc, detFc } = build();
    if (!m.getSource("facilities")) {
      installRef.current?.();
    } else {
      (m.getSource("facilities") as maplibregl.GeoJSONSource)?.setData(facFc as any);
      (m.getSource("detections") as maplibregl.GeoJSONSource)?.setData(detFc as any);
    }
  }, [build]);

  useEffect(() => {
    const m = map.current;
    if (!m || !ready.current) return;
    m.setFilter("fac-sel", ["==", ["get", "facility_id"], selectedFacilityId ?? "___none___"]);
    const f = facilities.find((x) => String(x.facility_id) === String(selectedFacilityId));
    if (f) m.flyTo({ center: [f.lon, f.lat], zoom: Math.max(m.getZoom(), 9.5), duration: 900 });
  }, [selectedFacilityId, facilities]);

  const prevBasemapRef = useRef(basemap);
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    if (prevBasemapRef.current === basemap) return;
    prevBasemapRef.current = basemap;
    ready.current = false;
    m.setStyle(styleFor(basemap));
  }, [basemap]);

  const srcFacCount = (map.current?.getSource("facilities") as any)?._data?.features?.length ?? "no_src";
  const srcDetCount = (map.current?.getSource("detections") as any)?._data?.features?.length ?? "no_src";

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div ref={el} style={{ position: "absolute", inset: 0 }} />
      <div
        id="sanket-live-badge"
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          zIndex: 9999,
          background: "rgba(10, 10, 15, 0.85)",
          border: "1px solid rgba(255,255,255,0.2)",
          padding: "5px 9px",
          borderRadius: 4,
          font: "11px monospace",
          color: "#4ade80",
          pointerEvents: "none",
        }}
      >
        FAC_PROP: {facilities.length} | DET_PROP: {detections.length} | SRC_FAC: {String(srcFacCount)} | SRC_DET: {String(srcDetCount)} | STEP: {debugState.step} | CALLS: {debugState.installCount} | ERR: {debugState.lastError} | STYLE_LOADED: {String(map.current?.isStyleLoaded())}
      </div>
    </div>
  );
}
