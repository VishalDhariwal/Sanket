"use client";

/**
 * ClassificationUI — Phase 12
 *
 * Continues directly from Phase 11 thermal analysis state.
 * Animates in the classification matrix, confidence bars, probability
 * calculation, alternative dimming, and the final INDUSTRIAL FIRE reveal.
 *
 * All animation via direct DOM manipulation from a single RAF loop.
 * Zero React re-renders during scroll animation.
 *
 * Screen regions:
 *   Right edge (bottom-right)  — classification matrix + supporting signals
 *   Upper center               — final INDUSTRIAL FIRE result reveal
 *
 * Scroll timing (within ground section, after Phase 11 analysis):
 *   p 0.970 → 0.976  "ANALYSING EVENT..." appears
 *   p 0.976 → 0.989  candidate rows fade in, confidence bars grow, numbers count up
 *   p 0.989 → 0.993  alternative candidates dim to 20% opacity
 *   p 0.993 → 1.000  final INDUSTRIAL FIRE reveal + supporting signals
 */

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/three/scrollStore";

function ss(x: number, lo: number, hi: number): number {
  const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}

const CANDIDATES = [
  { label: "INDUSTRIAL FIRE",      pct: 94.8, primary: true  },
  { label: "GAS FLARE",            pct:  3.2, primary: false },
  { label: "AGRICULTURAL BURNING", pct:  1.1, primary: false },
  { label: "FOREST FIRE",          pct:  0.6, primary: false },
  { label: "OTHER",                pct:  0.3, primary: false },
] as const;

const BAR_TRACK_W = 95; // px — total track width
const FONT = "'SF Mono', 'Fira Code', 'Consolas', monospace";
const C_AMBER   = "rgba(255,130,0,0.85)";
const C_MUTED   = "rgba(160,160,160,0.55)";
const C_DIMMED  = "rgba(100,100,100,0.22)";
const C_GREEN   = "rgba(61,220,132,0.70)";
const C_TEXT    = "rgba(210,210,210,0.60)";

export function ClassificationUI() {
  /* Phase header */
  const outerMatrixRef   = useRef<HTMLDivElement>(null);
  const analysisLabelRef = useRef<HTMLDivElement>(null);
  const matrixContainerRef = useRef<HTMLDivElement>(null);

  /* Per-candidate bar fills and pct labels */
  const barFillRefs  = useRef<(HTMLDivElement | null)[]>([]);
  const pctLabelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rowRefs      = useRef<(HTMLDivElement | null)[]>([]);

  /* Final reveal */
  const finalRevealRef   = useRef<HTMLDivElement>(null);
  const finalPctRef      = useRef<HTMLSpanElement>(null);

  /* Supporting signals */
  const signalsSectionRef = useRef<HTMLDivElement>(null);
  const signalRowRefs     = useRef<(HTMLDivElement | null)[]>([]);

  const rafRef = useRef<number>(0);

  useEffect(() => {
    function tick() {
      rafRef.current = requestAnimationFrame(tick);
      const p = scrollStore.getSmoothed();

      const phase13Fade = p > 1.035 ? Math.max(0, 1 - ss(p, 1.035, 1.070)) : 1.0;

      /* ── Outer Matrix Visibility ─────────────────────────── */
      const outerOpacity = ss(p, 0.970, 0.976) * phase13Fade;
      if (outerMatrixRef.current) {
        outerMatrixRef.current.style.opacity = String(outerOpacity);
        outerMatrixRef.current.style.visibility = outerOpacity <= 0.001 ? "hidden" : "visible";
      }

      /* ── "ANALYSING EVENT..." ─────────────────────────────── */
      const analyseOpacity = ss(p, 0.970, 0.976);
      if (analysisLabelRef.current)
        analysisLabelRef.current.style.opacity = String(analyseOpacity * phase13Fade);

      /* ── Matrix container ─────────────────────────────────── */
      const matrixOpacity = ss(p, 0.975, 0.980);
      if (matrixContainerRef.current)
        matrixContainerRef.current.style.opacity = String(matrixOpacity * phase13Fade);

      /* ── Candidate rows + bars + numbers ──────────────────── */
      const calcProgress = ss(p, 0.976, 0.989);
      const dimProgress  = ss(p, 0.989, 0.993); // alternative candidates dim

      CANDIDATES.forEach((c, i) => {
        // Stagger each row's appearance slightly
        const rowStart  = 0.976 + i * 0.0015;
        const rowAlpha  = ss(p, rowStart, rowStart + 0.006);
        if (rowRefs.current[i]) {
          const primaryAlpha = ss(p, 0.976, 0.980);
          const base = c.primary ? primaryAlpha : Math.max(0, rowAlpha);
          const dimmed = c.primary ? 1.0 : 1.0 - 0.50 * dimProgress;
          (rowRefs.current[i] as HTMLDivElement).style.opacity = String(
            base * dimmed
          );
        }

        // Bar fill width
        const barFill = barFillRefs.current[i];
        if (barFill) {
          const maxW = (c.pct / 100) * BAR_TRACK_W;
          barFill.style.width = `${calcProgress * maxW}px`;
        }

        // Percentage label (interpolated)
        const pctLabel = pctLabelRefs.current[i];
        if (pctLabel) {
          const displayed = (calcProgress * c.pct).toFixed(1);
          pctLabel.textContent = `${displayed}%`;
        }
      });

      /* ── Final reveal ─────────────────────────────────────── */
      const revealProgress = ss(p, 0.993, 1.0);
      if (finalRevealRef.current)
        finalRevealRef.current.style.opacity = String(revealProgress * phase13Fade);
      if (finalPctRef.current) {
        // Count up from 82% to 94.8% during reveal
        const displayedFinal = (82 + revealProgress * 12.8).toFixed(1);
        finalPctRef.current.textContent = `${displayedFinal}%`;
      }

      /* ── Supporting signals ───────────────────────────────── */
      if (signalsSectionRef.current)
        signalsSectionRef.current.style.opacity = String(revealProgress * phase13Fade);


      const signalStarts = [0.0, 0.20, 0.42, 0.65];
      signalRowRefs.current.forEach((el, i) => {
        if (el)
          el.style.opacity = String(ss(revealProgress, signalStarts[i], signalStarts[i] + 0.25));
      });
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const base: React.CSSProperties = {
    fontFamily: FONT,
    letterSpacing: "0.22em",
    userSelect: "none",
  };

  const SUPPORTING_SIGNALS = [
    { label: "INDUSTRIAL LAND USE",  value: "MATCH" },
    { label: "THERMAL SIGNATURE",    value: "MATCH" },
    { label: "PERSISTENCE PATTERN",  value: "MATCH" },
    { label: "FACILITY PROXIMITY",   value: "MATCH" },
  ];

  return (
    <>
      {/* ════════════════════════════════════════════════════════
          FINAL REVEAL — upper center (dark sky / smoke region)
          ════════════════════════════════════════════════════════ */}
      <div
        ref={finalRevealRef}
        style={{
          position: "fixed",
          top: "13%",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 28,
          pointerEvents: "none",
          opacity: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          ...base,
        }}
      >
        {/* Hairline above */}
        <div style={{
          width: 120,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(255,130,0,0.4), transparent)",
          marginBottom: 4,
        }} />

        <span style={{
          color: "rgba(255,130,0,0.90)",
          fontSize: "11px",
          letterSpacing: "0.38em",
          fontWeight: 300,
        }}>
          INDUSTRIAL FIRE
        </span>

        <span style={{
          color: "rgba(255,140,0,0.95)",
          fontSize: "28px",
          letterSpacing: "0.06em",
          fontWeight: 200,
          lineHeight: 1,
        }}>
          <span ref={finalPctRef}>82.0%</span>
        </span>

        <span style={{
          color: "rgba(200,200,200,0.40)",
          fontSize: "8px",
          letterSpacing: "0.48em",
          marginTop: 2,
        }}>
          CONFIDENCE
        </span>

        {/* Hairline below */}
        <div style={{
          width: 80,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(255,130,0,0.3), transparent)",
          marginTop: 4,
        }} />
      </div>

      {/* ════════════════════════════════════════════════════════
          CLASSIFICATION MATRIX — right edge
          ════════════════════════════════════════════════════════ */}
      <div
        ref={outerMatrixRef}
        style={{
          position: "fixed",
          right: "clamp(12px, 2.5vw, 24px)",
          bottom: 70,
          zIndex: 28,
          pointerEvents: "none",
          display: "flex",
          flexDirection: "column",
          gap: 0,
          width: "clamp(300px, 88vw, 364px)",
          maxWidth: "calc(100vw - 24px)",
          background: "linear-gradient(to left, rgba(4, 7, 14, 0.88) 0%, rgba(4, 7, 14, 0.60) 70%, transparent 100%)",
          padding: "16px 18px 16px 22px",
          borderRadius: "2px",
          opacity: 0,
          visibility: "hidden",
          ...base,
        }}
      >

        {/* "ANALYSING EVENT..." header */}
        <div
          ref={analysisLabelRef}
          style={{
            opacity: 0,
            color: C_TEXT,
            fontSize: "8px",
            letterSpacing: "0.36em",
            marginBottom: 10,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{
            display: "inline-block",
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: C_AMBER,
            boxShadow: `0 0 5px ${C_AMBER}`,
          }} />
          ANALYSING EVENT...
        </div>

        {/* Separator */}
        <div style={{
          width: "100%",
          height: 1,
          background: "rgba(255,130,0,0.15)",
          marginBottom: 10,
          opacity: 0,
        }} ref={(el) => {
          if (matrixContainerRef.current && el) el.style.opacity = "inherit";
        }} />

        {/* Candidate rows container */}
        <div
          ref={matrixContainerRef}
          style={{ opacity: 0, display: "flex", flexDirection: "column", gap: 10 }}
        >
          {/* Separator hairline */}
          <div style={{
            width: "100%",
            height: 1,
            background: "rgba(255,130,0,0.12)",
            marginBottom: 2,
          }} />

          {CANDIDATES.map((c, i) => (
            <div
              key={c.label}
              ref={(el) => { rowRefs.current[i] = el; }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                opacity: 0,
              }}
            >
              {/* Label */}
              <span style={{
                color: c.primary ? "rgba(255,140,0,0.80)" : C_MUTED,
                fontSize: c.primary ? "9px" : "8px",
                letterSpacing: "0.20em",
                minWidth: 135,
                fontWeight: c.primary ? 400 : 300,
              }}>
                {c.label}
              </span>

              {/* Bar track + fill */}
              <div style={{
                width: BAR_TRACK_W,
                height: c.primary ? 3 : 2,
                background: "rgba(255,255,255,0.06)",
                borderRadius: 1,
                overflow: "hidden",
                flexShrink: 0,
              }}>
                <div
                  ref={(el) => { barFillRefs.current[i] = el; }}
                  style={{
                    width: 0,
                    height: "100%",
                    background: c.primary
                      ? "linear-gradient(to right, rgba(220,80,0,0.8), rgba(255,150,0,0.9))"
                      : "rgba(140,140,140,0.35)",
                    borderRadius: 1,
                    transition: "width 0.02s linear",
                  }}
                />
              </div>

              {/* Percentage label */}
              <span
                ref={(el) => { pctLabelRefs.current[i] = el; }}
                style={{
                  color: c.primary ? C_AMBER : C_MUTED,
                  fontSize: "8px",
                  letterSpacing: "0.10em",
                  minWidth: 36,
                  textAlign: "right",
                }}
              >
                0.0%
              </span>
            </div>
          ))}
        </div>

        {/* ── Supporting signals (Section D) ── */}
        <div
          ref={signalsSectionRef}
          style={{
            opacity: 0,
            marginTop: 18,
            display: "flex",
            flexDirection: "column",
            gap: 7,
          }}
        >
          <div style={{
            width: "100%",
            height: 1,
            background: "rgba(255,130,0,0.10)",
            marginBottom: 6,
          }} />
          <span style={{
            color: "rgba(200,200,200,0.30)",
            fontSize: "7px",
            letterSpacing: "0.36em",
            marginBottom: 4,
          }}>
            SUPPORTING INDICATORS
          </span>

          {SUPPORTING_SIGNALS.map((sig, i) => (
            <div
              key={sig.label}
              ref={(el) => { signalRowRefs.current[i] = el; }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                opacity: 0,
              }}
            >
              <span style={{
                color: "rgba(180,180,180,0.45)",
                fontSize: "8px",
                letterSpacing: "0.18em",
                flex: 1,
              }}>
                {sig.label}
              </span>
              {/* Dot leaders */}
              <div style={{
                flex: 0,
                width: 24,
                borderBottom: "1px dotted rgba(255,130,0,0.15)",
                height: "0.7em",
              }} />
              <span style={{
                color: C_GREEN,
                fontSize: "8px",
                letterSpacing: "0.22em",
                minWidth: 40,
                textAlign: "right",
              }}>
                {sig.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ClassificationUI;
