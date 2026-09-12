"use client";

import React, { useEffect, useRef, useState } from "react";
import { scrollStore } from "@/lib/three/scrollStore";

/**
 * GroundTelemetryOverlay — Phase 10B
 *
 * Minimal classification-grade intelligence layer rendered over the video plate.
 * Fades in alongside the video (p 0.84 → 0.92).
 *
 * Contains:
 * - Thermal target reticle (crosshair + concentric rings)
 * - Spatial classification labels
 * - Sensor telemetry strip
 * - Classification banner (top)
 */

const OVERLAY_FADE_IN = 0.89;
const OVERLAY_FULL = 0.93;
const GROUND_START = 0.84;

function useGroundProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    function tick() {
      raf = requestAnimationFrame(tick);
      setP(scrollStore.getSmoothed());
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return p;
}

function ThermalReticle() {
  return (
    <svg
      width="240"
      height="240"
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", opacity: 0.85 }}
    >
      {/* Outer ring */}
      <circle cx="120" cy="120" r="108" stroke="#ff6b00" strokeWidth="0.6" opacity="0.4" />
      {/* Mid ring */}
      <circle cx="120" cy="120" r="72" stroke="#ff6b00" strokeWidth="0.6" opacity="0.55" />
      {/* Inner ring */}
      <circle cx="120" cy="120" r="36" stroke="#ff8c00" strokeWidth="0.8" opacity="0.75" />
      {/* Crosshair lines */}
      <line x1="120" y1="0" x2="120" y2="84" stroke="#ff8c00" strokeWidth="0.7" opacity="0.5" />
      <line x1="120" y1="156" x2="120" y2="240" stroke="#ff8c00" strokeWidth="0.7" opacity="0.5" />
      <line x1="0" y1="120" x2="84" y2="120" stroke="#ff8c00" strokeWidth="0.7" opacity="0.5" />
      <line x1="156" y1="120" x2="240" y2="120" stroke="#ff8c00" strokeWidth="0.7" opacity="0.5" />
      {/* Corner brackets */}
      <path d="M30 30 L30 50 M30 30 L50 30" stroke="#ff6b00" strokeWidth="1" opacity="0.6" />
      <path d="M210 30 L210 50 M210 30 L190 30" stroke="#ff6b00" strokeWidth="1" opacity="0.6" />
      <path d="M30 210 L30 190 M30 210 L50 210" stroke="#ff6b00" strokeWidth="1" opacity="0.6" />
      <path d="M210 210 L210 190 M210 210 L190 210" stroke="#ff6b00" strokeWidth="1" opacity="0.6" />
      {/* Center pip */}
      <circle cx="120" cy="120" r="2.5" fill="#ff4500" opacity="0.9" />
    </svg>
  );
}

export function GroundTelemetryOverlay() {
  const p = useGroundProgress();
  const containerRef = useRef<HTMLDivElement>(null);

  let opacity = 0;
  if (p >= OVERLAY_FADE_IN && p <= OVERLAY_FULL) {
    opacity = (p - OVERLAY_FADE_IN) / (OVERLAY_FULL - OVERLAY_FADE_IN);
  } else if (p > OVERLAY_FULL) {
    opacity = 1;
  }

  const visible = p >= GROUND_START && opacity > 0.005;

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 20,
        pointerEvents: "none",
        opacity,
        fontFamily: "'SF Mono', 'Fira Code', 'Consolas', monospace",
        fontSize: "10px",
        letterSpacing: "0.22em",
        color: "rgba(255, 140, 0, 0.75)",
        userSelect: "none",
      }}
    >
      {/* Classification banner */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          borderBottom: "1px solid rgba(255,140,0,0.12)",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%)",
        }}
      >
        <span style={{ color: "rgba(255,100,0,0.9)", letterSpacing: "0.32em", fontSize: "9px" }}>
          TS//SCI//NOFORN
        </span>
        <span style={{ color: "rgba(255,140,0,0.6)", letterSpacing: "0.22em", fontSize: "9px" }}>
          SANKET · THERMAL INTELLIGENCE SYSTEM
        </span>
        <span style={{ color: "rgba(255,100,0,0.9)", letterSpacing: "0.32em", fontSize: "9px" }}>
          TS//SCI//NOFORN
        </span>
      </div>

      {/* Thermal reticle centered */}
      <ThermalReticle />

      {/* Target label — slightly above center */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "calc(50% - 140px)",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <span style={{ color: "rgba(255,140,0,0.5)", fontSize: "8px", letterSpacing: "0.38em" }}>
          THERMAL ANOMALY DETECTED
        </span>
        <span style={{ color: "rgba(255,80,0,0.85)", fontSize: "11px", letterSpacing: "0.28em" }}>
          TARGET LOCKED
        </span>
      </div>

      {/* Left telemetry strip */}
      <div
        style={{
          position: "absolute",
          left: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        {[
          ["SENSOR", "SAR-3 / THERMAL"],
          ["BAND", "MWIR 3.0–5.0μm"],
          ["ALTITUDE", "612 km"],
          ["RESOLUTION", "0.4 m/px"],
          ["TEMP DELTA", "+487°C"],
          ["CONFIDENCE", "97.3%"],
        ].map(([label, value]) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ color: "rgba(255,140,0,0.4)", fontSize: "8px", letterSpacing: "0.3em" }}>{label}</span>
            <span style={{ color: "rgba(255,160,60,0.85)", fontSize: "10px", letterSpacing: "0.18em" }}>{value}</span>
          </div>
        ))}
      </div>

      {/* Right spatial labels */}
      <div
        style={{
          position: "absolute",
          right: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          textAlign: "right",
        }}
      >
        {[
          ["LAT", "21.1458° N"],
          ["LON", "79.0882° E"],
          ["GRID", "44QKJ 45220 16840"],
          ["AREA", "NAGPUR INDUSTRIAL ZONE"],
          ["CLASS", "PETROCHEMICAL FACILITY"],
          ["STATUS", "ACTIVE INCIDENT"],
        ].map(([label, value]) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ color: "rgba(255,140,0,0.4)", fontSize: "8px", letterSpacing: "0.3em" }}>{label}</span>
            <span style={{ color: "rgba(255,160,60,0.85)", fontSize: "10px", letterSpacing: "0.18em" }}>{value}</span>
          </div>
        ))}
      </div>

      {/* Bottom telemetry bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "12px 20px",
          borderTop: "1px solid rgba(255,140,0,0.12)",
          background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ color: "rgba(255,140,0,0.5)", fontSize: "8px", letterSpacing: "0.3em" }}>
          ISRO · CARTOSAT-3 THERMAL · PASS 2241
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span
            style={{
              display: "inline-block",
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              background: "#ff4500",
              boxShadow: "0 0 6px #ff4500",
              animation: "pulse 1.2s ease-in-out infinite",
            }}
          />
          <span style={{ color: "rgba(255,80,0,0.9)", fontSize: "9px", letterSpacing: "0.3em" }}>
            LIVE · THERMAL ANALYSIS ACTIVE
          </span>
        </div>
        <span style={{ color: "rgba(255,140,0,0.5)", fontSize: "8px", letterSpacing: "0.3em" }}>
          {new Date().toISOString().replace("T", " ").substring(0, 19)} UTC
        </span>
      </div>
    </div>
  );
}

export default GroundTelemetryOverlay;
