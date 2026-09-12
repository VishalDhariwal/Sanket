"use client";

/**
 * ThermalAnalysisUI — Phase 11
 *
 * Full intelligence layer overlaid on the ground video sequence.
 * All animation is driven by scroll progress via direct DOM manipulation
 * (no per-frame React re-renders for animated values).
 *
 * Phases mapped to scroll progress:
 *   p 0.84 → 0.89  Phase A: Normal observation (minimal edge telemetry)
 *   p 0.89 → 0.94  Phase B: Sensor scan acquisition (scan line, brackets, crosshair)
 *   p 0.94 → 0.97  Phase C: Thermal transition label
 *   p 0.97 → 1.00  Phase D: Hotspot isolation + temperature + analysis labels
 */

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/three/scrollStore";

function ss(x: number, lo: number, hi: number): number {
  const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}

// Hairline color tokens
const C_AMBER = "rgba(255, 140, 0, 0.7)";
const C_AMBER_DIM = "rgba(255, 140, 0, 0.3)";
const C_SCAN = "rgba(100, 220, 255, 0.45)";
const C_TEXT = "rgba(220, 220, 220, 0.75)";
const C_TEXT_DIM = "rgba(180, 180, 180, 0.45)";
const FONT = "'SF Mono', 'Fira Code', 'Consolas', monospace";
const TRACKING = "0.24em";

export function ThermalAnalysisUI() {
  // Phase A — normal observation labels
  const normalLayerRef = useRef<HTMLDivElement>(null);

  // Phase B — scan layer
  const scanLayerRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const bracketsRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);

  // Phase C — thermal mode banner
  const thermalLabelRef = useRef<HTMLDivElement>(null);

  // Phase D — analysis
  const hotspotRef = useRef<HTMLDivElement>(null);
  const tempValueRef = useRef<HTMLSpanElement>(null);
  const analysisStripRef = useRef<HTMLDivElement>(null);
  const label1Ref = useRef<HTMLDivElement>(null);
  const label2Ref = useRef<HTMLDivElement>(null);
  const label3Ref = useRef<HTMLDivElement>(null);
  const label4Ref = useRef<HTMLDivElement>(null);

  const rafRef = useRef<number>(0);

  useEffect(() => {
    function tick() {
      rafRef.current = requestAnimationFrame(tick);
      const p = scrollStore.getSmoothed();

      const phase13Fade = p > 1.035 ? Math.max(0, 1 - ss(p, 1.035, 1.070)) : 1.0;
      const hotspotHoldFade = p > 1.070 ? Math.max(0, 1 - ss(p, 1.070, 1.095)) : 1.0;

      // Phase A: normal labels 0.84→0.87, fade out as scan begins 0.89→0.92
      const normalOpacity = ss(p, 0.84, 0.87) * (1 - ss(p, 0.89, 0.92)) * phase13Fade;
      if (normalLayerRef.current) {
        normalLayerRef.current.style.opacity = String(normalOpacity);
        normalLayerRef.current.style.visibility = normalOpacity <= 0.001 ? "hidden" : "visible";
      }

      // Phase B: scan layer
      const scanFade = ss(p, 0.89, 0.91);
      const scanDone = p >= 0.97 ? ss(1 - ss(p, 0.97, 0.98), 0, 1) : 1;
      if (scanLayerRef.current)
        scanLayerRef.current.style.opacity = String(
          scanFade * (p < 0.97 ? 1 : 1 - ss(p, 0.97, 0.99))
        );

      // Scan line: sweeps top→bottom over p=0.89→0.97
      const isScanActive = p >= 0.89 && p < 0.97;
      const scanT = Math.max(0, Math.min(1, (p - 0.89) / 0.08));
      if (scanLineRef.current) {
        scanLineRef.current.style.top = `${scanT * 100}%`;
        scanLineRef.current.style.opacity = isScanActive ? "1" : "0";
      }

      // Brackets: appear as scan starts
      if (bracketsRef.current)
        bracketsRef.current.style.opacity = String(ss(p, 0.89, 0.93));

      // Crosshair: appears during scan, stays through thermal
      if (crosshairRef.current)
        crosshairRef.current.style.opacity = String(
          p >= 0.97
            ? 0 // replaced by hotspot marker
            : ss(p, 0.91, 0.94)
        );

      // Phase C: thermal transition label 0.94→0.96, fades out by 0.98
      const thermalLabelOn = ss(p, 0.94, 0.96) * (1 - ss(p, 0.97, 0.99));
      if (thermalLabelRef.current)
        thermalLabelRef.current.style.opacity = String(thermalLabelOn);

      // Phase D: analysis 0.97→1.00
      const aP = ss(p, 0.97, 1.0);
      if (hotspotRef.current) hotspotRef.current.style.opacity = String(aP * hotspotHoldFade);
      if (analysisStripRef.current)
        analysisStripRef.current.style.opacity = String(aP * phase13Fade);


      // Temperature counter
      if (tempValueRef.current) {
        const tempV = Math.round(aP * 900);
        tempValueRef.current.textContent = tempV > 0 ? `~${tempV}°C+` : "—";
      }

      // Sequential label reveals
      if (label1Ref.current)
        label1Ref.current.style.opacity = String(ss(aP, 0.0, 0.25));
      if (label2Ref.current)
        label2Ref.current.style.opacity = String(ss(aP, 0.22, 0.50));
      if (label3Ref.current)
        label3Ref.current.style.opacity = String(ss(aP, 0.44, 0.72));
      if (label4Ref.current)
        label4Ref.current.style.opacity = String(ss(aP, 0.66, 0.95));
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const base: React.CSSProperties = {
    fontFamily: FONT,
    letterSpacing: TRACKING,
    fontSize: "9px",
    userSelect: "none",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 25,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* ── Phase A: Normal observation edge labels ──────────────────── */}
      <div ref={normalLayerRef} style={{ opacity: 0 }}>
        {/* Top-left */}
        <div
          style={{
            position: "absolute",
            top: 18,
            left: 20,
            display: "flex",
            flexDirection: "column",
            gap: 5,
            ...base,
          }}
        >
          <span
            style={{
              color: C_TEXT,
              letterSpacing: "0.32em",
              fontSize: "8px",
            }}
          >
            SANKET / GROUND OBSERVATION
          </span>
          <span
            style={{ color: C_TEXT_DIM, fontSize: "8px", letterSpacing: "0.22em" }}
          >
            TARGET: JHARKHAND INDUSTRIAL BASIN
          </span>
        </div>

        {/* Top-right */}
        <div
          style={{
            position: "absolute",
            top: 54,
            right: 24,
            display: "flex",
            alignItems: "center",
            gap: 6,
            ...base,
          }}
        >
          <span
            style={{
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#3ddc84",
              boxShadow: "0 0 4px #3ddc84",
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span style={{ color: C_TEXT_DIM }}>SENSOR FEED // ACTIVE</span>
        </div>

        {/* Bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: 22,
            right: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 5,
            ...base,
          }}
        >
          <span style={{ color: C_TEXT_DIM }}>LAT 23.8241° N / LON 86.4428° E</span>
          <span style={{ color: C_TEXT_DIM }}>OPTICAL SENSOR — SAR BAND III</span>
        </div>
      </div>

      {/* ── Phase B: Scan acquisition ───────────────────────────────── */}
      <div ref={scanLayerRef} style={{ opacity: 0, position: "absolute", inset: 0 }}>
        {/* Sweeping scan line */}
        <div
          ref={scanLineRef}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            height: 1,
            top: 0,
            background: `linear-gradient(to right, transparent 0%, ${C_SCAN} 15%, ${C_SCAN} 85%, transparent 100%)`,
            boxShadow: `0 0 10px ${C_SCAN}`,
            opacity: 0,
          }}
        />

        {/* Subtle scanline texture overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent, transparent 3px, rgba(100,220,255,0.012) 3px, rgba(100,220,255,0.012) 4px)",
            pointerEvents: "none",
          }}
        />

        {/* Corner brackets — four corners */}
        <div ref={bracketsRef} style={{ opacity: 0 }}>
          {/* TL */}
          <div
            style={{
              position: "absolute",
              top: 54,
              left: 14,
              width: 20,
              height: 20,
              borderTop: `1px solid ${C_AMBER}`,
              borderLeft: `1px solid ${C_AMBER}`,
            }}
          />
          {/* TR */}
          <div
            style={{
              position: "absolute",
              top: 54,
              right: 14,
              width: 20,
              height: 20,
              borderTop: `1px solid ${C_AMBER}`,
              borderRight: `1px solid ${C_AMBER}`,
            }}
          />
          {/* BL */}
          <div
            style={{
              position: "absolute",
              bottom: 54,
              left: 14,
              width: 20,
              height: 20,
              borderBottom: `1px solid ${C_AMBER}`,
              borderLeft: `1px solid ${C_AMBER}`,
            }}
          />
          {/* BR */}
          <div
            style={{
              position: "absolute",
              bottom: 54,
              right: 14,
              width: 20,
              height: 20,
              borderBottom: `1px solid ${C_AMBER}`,
              borderRight: `1px solid ${C_AMBER}`,
            }}
          />

          {/* Scan calibration marks — hairlines along left edge */}
          {[20, 35, 50, 65, 80].map((pct) => (
            <div
              key={pct}
              style={{
                position: "absolute",
                left: 14,
                top: `${pct}%`,
                width: 6,
                height: 1,
                background: C_AMBER_DIM,
              }}
            />
          ))}
          {/* Right edge marks */}
          {[20, 35, 50, 65, 80].map((pct) => (
            <div
              key={pct}
              style={{
                position: "absolute",
                right: 14,
                top: `${pct}%`,
                width: 6,
                height: 1,
                background: C_AMBER_DIM,
              }}
            />
          ))}

          {/* Acquisition counter — bottom-left */}
          <div
            style={{
              position: "absolute",
              bottom: 54,
              left: 40,
              ...base,
              color: C_AMBER_DIM,
              fontSize: "7px",
            }}
          >
            ACQ SCAN // THERMAL BAND III
          </div>
        </div>

        {/* Small crosshair — positioned over fire zone (~43% from left, 52% from top) */}
        <div
          ref={crosshairRef}
          style={{
            position: "absolute",
            left: "43%",
            top: "52%",
            transform: "translate(-50%, -50%)",
            opacity: 0,
          }}
        >
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
            <line x1="26" y1="0" x2="26" y2="20" stroke={C_AMBER} strokeWidth="0.7" />
            <line x1="26" y1="32" x2="26" y2="52" stroke={C_AMBER} strokeWidth="0.7" />
            <line x1="0" y1="26" x2="20" y2="26" stroke={C_AMBER} strokeWidth="0.7" />
            <line x1="32" y1="26" x2="52" y2="26" stroke={C_AMBER} strokeWidth="0.7" />
            <circle cx="26" cy="26" r="10" stroke={C_AMBER_DIM} strokeWidth="0.7" fill="none" />
            <circle cx="26" cy="26" r="2" fill="rgba(255,100,0,0.85)" />
          </svg>
        </div>
      </div>

      {/* ── Phase C: Thermal acquisition label ──────────────────────── */}
      <div
        ref={thermalLabelRef}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -140px)",
          opacity: 0,
          textAlign: "center",
          ...base,
        }}
      >
        <div
          style={{
            color: C_AMBER_DIM,
            fontSize: "8px",
            letterSpacing: "0.42em",
            marginBottom: 4,
          }}
        >
          THERMAL ACQUISITION
        </div>
        <div
          style={{
            width: 80,
            height: 1,
            background: `linear-gradient(to right, transparent, ${C_AMBER_DIM}, transparent)`,
            margin: "0 auto",
          }}
        />
      </div>

      {/* ── Phase D: Hotspot isolation + analysis ───────────────────── */}

      {/* Hotspot marker */}
      <div
        ref={hotspotRef}
        style={{
          position: "absolute",
          left: "43%",
          top: "52%",
          transform: "translate(-50%, -50%)",
          opacity: 0,
        }}
      >
        {/* Intel box — tight */}
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none"
          style={{ position: "absolute", top: -32, left: -32 }}>
          {/* Corner brackets only — no full rect */}
          <path d="M0 14 L0 0 L14 0" stroke={C_AMBER} strokeWidth="0.8" fill="none" />
          <path d="M50 0 L64 0 L64 14" stroke={C_AMBER} strokeWidth="0.8" fill="none" />
          <path d="M0 50 L0 64 L14 64" stroke={C_AMBER} strokeWidth="0.8" fill="none" />
          <path d="M50 64 L64 64 L64 50" stroke={C_AMBER} strokeWidth="0.8" fill="none" />
          {/* Center cross */}
          <line x1="32" y1="26" x2="32" y2="38" stroke="rgba(255,80,0,0.8)" strokeWidth="0.8" />
          <line x1="26" y1="32" x2="38" y2="32" stroke="rgba(255,80,0,0.8)" strokeWidth="0.8" />
          <circle cx="32" cy="32" r="2.5" fill="rgba(255,60,0,0.95)" />
        </svg>

        {/* Label block */}
        <div
          style={{
            position: "absolute",
            top: 40,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 5,
            ...base,
          }}
        >
          <span
            style={{ color: C_AMBER_DIM, fontSize: "8px", letterSpacing: "0.34em" }}
          >
            THERMAL ANOMALY · HIGH INTENSITY
          </span>
          <span
            style={{ color: C_TEXT_DIM, fontSize: "7px", letterSpacing: "0.28em" }}
          >
            EST. THERMAL INTENSITY
          </span>
          <span
            style={{
              color: "rgba(255,140,0,0.85)",
              fontSize: "13px",
              letterSpacing: "0.12em",
              fontWeight: 300,
            }}
          >
            <span ref={tempValueRef}>—</span>
          </span>
        </div>
      </div>

      {/* Analysis labels strip — bottom-left */}
      <div
        ref={analysisStripRef}
        style={{
          position: "absolute",
          bottom: 90,
          left: 20,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          opacity: 0,
          ...base,
        }}
      >
        {/* Header */}
        <div
          style={{
            color: C_TEXT_DIM,
            fontSize: "7px",
            letterSpacing: "0.38em",
            marginBottom: 4,
            borderBottom: `1px solid ${C_AMBER_DIM}`,
            paddingBottom: 5,
            width: 260,
          }}
        >
          SENSOR ANALYSIS — ACTIVE
        </div>

        <AnalysisRow ref={label1Ref} label="HEAT SIGNATURE" value="DETECTED" />
        <AnalysisRow ref={label2Ref} label="PERSISTENCE" value="HIGH" />
        <AnalysisRow ref={label3Ref} label="INDUSTRIAL CONTEXT" value="CONFIRMED" />
        <AnalysisRow ref={label4Ref} label="SPREAD PATTERN" value="ACTIVE" />
      </div>
    </div>
  );
}

// Compact dot-leader analysis row
const AnalysisRow = React.forwardRef<
  HTMLDivElement,
  { label: string; value: string }
>(function AnalysisRow({ label, value }, ref) {
  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 0,
        fontFamily: "'SF Mono', 'Fira Code', 'Consolas', monospace",
        fontSize: "9px",
        letterSpacing: "0.18em",
        opacity: 0,
      }}
    >
      <span style={{ color: "rgba(200,200,200,0.55)", minWidth: 160 }}>{label}</span>
      <span
        style={{
          flex: 1,
          borderBottom: "1px dotted rgba(255,140,0,0.2)",
          margin: "0 6px",
          height: "0.8em",
        }}
      />
      <span style={{ color: "rgba(255,140,0,0.8)" }}>{value}</span>
    </div>
  );
});

export default ThermalAnalysisUI;
