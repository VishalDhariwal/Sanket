// MapLibre GL JS GIS Canvas — Phase 12 SIH 26162
// High-performance geospatial Earth Observation interface for India.
"use client";

import React, { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Hotspot, FacilityRecord, AnomalyAlert, CanonicalClassification } from "../types/hotspot";
import { CLASSIFICATION_META } from "../types/hotspot";
import type { RawFirmsCoordinate } from "../services/api";

interface MapLibreViewProps {
  hotspots?: Hotspot[];
  selectedHotspot?: Hotspot;
  onSelectHotspot?: (hotspot: Hotspot) => void;
  rawCoordinates?: RawFirmsCoordinate[];
  selectedRawCoordinate?: RawFirmsCoordinate;
  onSelectRawCoordinate?: (coord: RawFirmsCoordinate) => void;
  isRawApiMode?: boolean;
  facilities?: FacilityRecord[];
  alerts?: AnomalyAlert[];
  showRegistry?: boolean;
  showDetections?: boolean;
  onToggleDetections?: (show: boolean) => void;
  showAiClassification?: boolean;
  onToggleAiClassification?: (show: boolean) => void;
  basemap?: "dark" | "positron" | "satellite";
  onBasemapChange?: (mode: "dark" | "positron" | "satellite") => void;
}

// Clean, reliable raster basemaps with zero watermark
const BASEMAP_STYLES = {
  dark: {
    version: 8,
    sources: {
      "esri-dark": {
        type: "raster",
        tiles: [
          "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        attribution: "Tiles &copy; Esri &mdash; HERE, DeLorme, MapmyIndia",
      },
    },
    layers: [
      {
        id: "esri-dark-layer",
        type: "raster",
        source: "esri-dark",
        minzoom: 0,
        maxzoom: 18,
      },
    ],
  },
  positron: {
    version: 8,
    sources: {
      "esri-light": {
        type: "raster",
        tiles: [
          "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        attribution: "Tiles &copy; Esri &mdash; HERE, DeLorme, MapmyIndia",
      },
    },
    layers: [
      {
        id: "esri-light-layer",
        type: "raster",
        source: "esri-light",
        minzoom: 0,
        maxzoom: 18,
      },
    ],
  },
  satellite: {
    version: 8,
    sources: {
      "esri-satellite": {
        type: "raster",
        tiles: [
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        attribution: "Tiles &copy; Esri &mdash; Earthstar Geographics",
      },
    },
    layers: [
      {
        id: "esri-satellite-layer",
        type: "raster",
        source: "esri-satellite",
        minzoom: 0,
        maxzoom: 18,
      },
    ],
  },
};

export function MapLibreView({
  hotspots = [],
  selectedHotspot,
  onSelectHotspot,
  rawCoordinates = [],
  selectedRawCoordinate,
  onSelectRawCoordinate,
  isRawApiMode = false,
  facilities = [],
  alerts = [],
  showRegistry = true,
  showDetections = true,
  onToggleDetections,
  showAiClassification = false,
  onToggleAiClassification,
  basemap = "dark",
  onBasemapChange,
}: MapLibreViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const [forceUpdate, setForceUpdate] = useState(0);

  // 1. Initialize MapLibre Map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    try {
      const map = new maplibregl.Map({
        container: containerRef.current,
        style: BASEMAP_STYLES[basemap] as any,
        center: [79.2, 22.8], // Geocenter of India
        zoom: 4.8,
        minZoom: 3.5,
        maxZoom: 17,
        maxBounds: [
          [58.0, 4.0], // Southwest bounds
          [100.0, 39.0], // Northeast bounds
        ],
        attributionControl: false,
      });

      map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "top-right");
      map.addControl(
        new maplibregl.AttributionControl({ compact: true, customAttribution: "SIH 26162 · NASA FIRMS EOSDIS" }),
        "bottom-right"
      );

      // Assign map instance synchronously immediately
      mapRef.current = map;
      if (typeof window !== "undefined") {
        (window as any).__sanket_map = map;
      }

      map.on("load", () => {
        setForceUpdate((v) => v + 1);
      });

      map.on("style.load", () => {
        setForceUpdate((v) => v + 1);
      });

      map.on("error", (e: any) => {
        console.warn("MapLibre notice:", e);
      });

      return () => {
        markersRef.current.forEach((m) => m.remove());
        markersRef.current = [];
        map.remove();
        mapRef.current = null;
      };
    } catch (err) {
      console.error("MapLibre init error:", err);
    }
  }, []);

  // 2. Switch basemap style when prop changes
  const prevBasemapRef = useRef(basemap);
  useEffect(() => {
    if (!mapRef.current) return;
    if (prevBasemapRef.current === basemap) return;
    prevBasemapRef.current = basemap;
    mapRef.current.setStyle(BASEMAP_STYLES[basemap] as any);
  }, [basemap]);

  // 3. Render Markers: Segregated between RAW API COORDINATES vs AI CLASSIFICATION
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear previous markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // --- MODE A: RAW API COORDINATES (ZERO CLASSIFICATION, PURE SATELLITE TELEMETRY) ---
    if (isRawApiMode) {
      if (!rawCoordinates || rawCoordinates.length === 0) return;

      rawCoordinates.forEach((c) => {
        const lat = c.latitude;
        const lon = c.longitude;
        // Strict exclusion of Sri Lanka and southern ocean
        if ((lat >= 5.5 && lat <= 10.0 && lon >= 79.4 && lon <= 82.2) || (lat < 8.0 && lon < 91.0)) {
          return;
        }
        const isSelected = selectedRawCoordinate?.id === c.id;
        const frpVal = Number(c.frp || 10.0);

        // Visual color based purely on thermal radiative intensity (NASA FIRMS scale)
        const dotColor = frpVal >= 50 ? "#dc2626" : frpVal >= 15 ? "#f97316" : "#fbbf24";
        const baseSize = isSelected ? 22 : Math.max(10, Math.min(22, 9 + Math.round(frpVal * 0.15)));

        const wrapperEl = document.createElement("div");
        wrapperEl.className = "sanket-marker-anchor";
        wrapperEl.style.cursor = "pointer";
        wrapperEl.style.zIndex = isSelected ? "30" : "25";

        const dotEl = document.createElement("div");
        dotEl.className = `maplibre-thermal-point ${isSelected ? "is-selected" : ""}`;
        dotEl.style.cssText = `
          width: ${baseSize}px;
          height: ${baseSize}px;
          border-radius: 50%;
          background-color: ${dotColor};
          border: ${isSelected ? "2.5px solid #ffffff" : "1.5px solid rgba(255,255,255,0.95)"};
          box-shadow: 0 0 ${isSelected ? "24px" : "12px"} ${dotColor};
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          pointer-events: auto;
        `;

        // Inner reticle center dot
        const innerPip = document.createElement("div");
        innerPip.style.cssText = `
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #ffffff;
        `;
        dotEl.appendChild(innerPip);

        if (isSelected) {
          const pulse = document.createElement("div");
          pulse.style.cssText = `
            position: absolute;
            inset: -8px;
            border-radius: 50%;
            border: 2px solid ${dotColor};
            animation: pulse-ring 1.6s infinite;
            pointer-events: none;
          `;
          dotEl.appendChild(pulse);
        }

        wrapperEl.appendChild(dotEl);

        const popupHtml = `
          <div style="font-family: inherit; font-size: 11px; padding: 7px 10px; color: #0f172a; line-height: 1.4; min-width: 180px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
              <strong style="color: #ef4444; font-size: 11px; text-transform: uppercase; display: flex; align-items: center; gap: 5px;">
                <span style="width: 7px; height: 7px; border-radius: 50%; background: #ef4444; display: inline-block;"></span>
                RAW NASA FIRMS DETECTION
              </strong>
              <span style="font-size: 9px; font-weight: 700; color: #64748b;">
                ${c.daynight === "N" ? "🌙 NIGHT" : "☀️ DAY"}
              </span>
            </div>
            <div style="font-weight: 800; font-size: 12px; color: #0f172a; margin-bottom: 2px; font-family: monospace;">
              ${c.latitude.toFixed(5)}°N, ${c.longitude.toFixed(5)}°E
            </div>
            <div style="font-size: 10px; color: #475569; display: flex; gap: 8px;">
              <span>FRP: <strong style="color: #ea580c;">${frpVal.toFixed(1)} MW</strong></span>
              <span>BT4: <strong>${Number(c.brightness || 325).toFixed(1)} K</strong></span>
            </div>
            <div style="font-size: 9px; color: #64748b; margin-top: 4px; border-top: 1px solid #e2e8f0; padding-top: 3px;">
              Instrument: <strong>${c.satellite}</strong> · ${c.acq_date} ${c.acq_time} UTC
            </div>
            <div style="font-size: 9px; color: #94a3b8; font-style: italic; margin-top: 2px;">
              Direct Satellite Telemetry (Zero ML Classification)
            </div>
          </div>
        `;

        const popup = new maplibregl.Popup({ offset: 12, closeButton: false, closeOnClick: false }).setHTML(popupHtml);

        wrapperEl.addEventListener("mouseenter", () => marker.togglePopup());
        wrapperEl.addEventListener("mouseleave", () => marker.togglePopup());
        wrapperEl.addEventListener("click", (e) => {
          e.stopPropagation();
          onSelectRawCoordinate?.(c);
        });

        const marker = new maplibregl.Marker({ element: wrapperEl, anchor: "center" })
          .setLngLat([c.longitude, c.latitude])
          .setPopup(popup)
          .addTo(map);

        markersRef.current.push(marker);
      });
      return;
    }

    // --- MODE B: SANKET AI CLASSIFICATION (5-CLASS TAXONOMY + ANOMALIES) ---
    if (!showDetections || !hotspots || hotspots.length === 0) return;

    hotspots.forEach((h) => {
      const isSelected = selectedHotspot?.id === h.id;
      const frpVal = Number(h.frp || 15.0);

      const meta = CLASSIFICATION_META[h.classification as CanonicalClassification] || {
        color: "#f59e0b",
        label: h.classification,
      };
      const dotColor = meta.color;
      const isAnomaly = h.classification === "INDUSTRIAL_ANOMALY" || h.risk === "Critical";
      const baseSize = isSelected ? 22 : Math.max(10, Math.min(24, 9 + Math.round(frpVal * 0.15)));

      const wrapperEl = document.createElement("div");
      wrapperEl.className = "sanket-marker-anchor";
      wrapperEl.style.cursor = "pointer";
      wrapperEl.style.zIndex = isSelected ? "30" : isAnomaly ? "28" : "20";

      const dotEl = document.createElement("div");
      dotEl.className = `maplibre-thermal-point ${isSelected ? "is-selected" : ""}`;
      dotEl.style.cssText = `
        width: ${baseSize}px;
        height: ${baseSize}px;
        border-radius: 50%;
        background-color: ${dotColor};
        border: ${isSelected ? "2.5px solid #ffffff" : "1.5px solid rgba(255,255,255,0.95)"};
        box-shadow: 0 0 ${isSelected ? "22px" : "10px"} ${dotColor};
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        pointer-events: auto;
      `;

      if (isAnomaly || isSelected) {
        const pulse = document.createElement("div");
        pulse.style.cssText = `
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 2px solid ${dotColor};
          animation: pulse-ring 1.6s infinite;
          pointer-events: none;
        `;
        dotEl.appendChild(pulse);
      }

      wrapperEl.appendChild(dotEl);

      const popupHtml = `
        <div style="font-family: inherit; font-size: 11px; padding: 6px 8px; color: #0f172a; line-height: 1.4; min-width: 170px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px;">
            <strong style="color: ${dotColor}; font-size: 11px; text-transform: uppercase;">● ${CLASSIFICATION_META[h.classification as CanonicalClassification]?.label || h.classification}</strong>
            <span style="font-size: 10px; color: #64748b; font-weight: 700;">${h.confidence || 85}%</span>
          </div>
          <div style="font-weight: 800; font-size: 12px; color: #0f172a; margin-bottom: 2px;">${h.region}</div>
          <div style="font-size: 10px; color: #475569; display: flex; gap: 8px;">
            <span>FRP: <strong style="color: #ea580c;">${frpVal.toFixed(1)} MW</strong></span>
            <span>BT4: <strong>${Number(h.brightness || 325).toFixed(1)} K</strong></span>
          </div>
          <div style="font-size: 9px; color: #94a3b8; margin-top: 3px; border-top: 1px solid #e2e8f0; padding-top: 2px;">
            ${h.satellite || "VIIRS NOAA-20"} · ${h.latitude.toFixed(4)}°N, ${h.longitude.toFixed(4)}°E
          </div>
        </div>
      `;

      const popup = new maplibregl.Popup({ offset: 12, closeButton: false, closeOnClick: false }).setHTML(popupHtml);

      wrapperEl.addEventListener("mouseenter", () => marker.togglePopup());
      wrapperEl.addEventListener("mouseleave", () => marker.togglePopup());
      wrapperEl.addEventListener("click", (e) => {
        e.stopPropagation();
        onSelectHotspot?.(h);
      });

      const marker = new maplibregl.Marker({ element: wrapperEl, anchor: "center" })
        .setLngLat([h.longitude, h.latitude])
        .setPopup(popup)
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [
    isRawApiMode,
    rawCoordinates,
    selectedRawCoordinate,
    hotspots,
    selectedHotspot,
    showDetections,
    onSelectHotspot,
    onSelectRawCoordinate,
    forceUpdate,
  ]);

  // 4. Smooth FlyTo when selected point changes
  useEffect(() => {
    if (!mapRef.current) return;
    if (isRawApiMode && selectedRawCoordinate) {
      mapRef.current.flyTo({
        center: [selectedRawCoordinate.longitude, selectedRawCoordinate.latitude],
        zoom: Math.max(mapRef.current.getZoom(), 8.0),
        duration: 1000,
        essential: true,
      });
    } else if (!isRawApiMode && selectedHotspot) {
      mapRef.current.flyTo({
        center: [selectedHotspot.longitude, selectedHotspot.latitude],
        zoom: Math.max(mapRef.current.getZoom(), 8.5),
        duration: 1100,
        essential: true,
      });
    }
  }, [isRawApiMode, selectedRawCoordinate, selectedHotspot]);

  return (
    <div className="maplibre-wrapper" style={{ width: "100%", height: "100%", position: "relative", isolation: "isolate", zIndex: 1 }}>
      {/* MapLibre DOM Container */}
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />

      {/* Clean Top-Left Overlay Bar: Only Basemap Toggles */}
      <div className="maplibre-overlay-bar">
        <div className="maplibre-basemap-toggles">
          <button
            type="button"
            className={basemap === "dark" ? "is-active" : ""}
            onClick={() => onBasemapChange?.("dark")}
          >
            Dark Matter
          </button>
          <button
            type="button"
            className={basemap === "positron" ? "is-active" : ""}
            onClick={() => onBasemapChange?.("positron")}
          >
            Light
          </button>
          <button
            type="button"
            className={basemap === "satellite" ? "is-active" : ""}
            onClick={() => onBasemapChange?.("satellite")}
          >
            Satellite
          </button>
        </div>
      </div>
    </div>
  );
}

export default MapLibreView;
