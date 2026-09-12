"use client";

/**
 * FinalHeroUI — Phase 14
 *
 * Final SANKET Hero & Return-to-Orbit Identity Experience:
 *   p 1.58 → 1.66: SANKET Primary & Secondary identity reveal
 *   p 1.64 → 1.70: Scientific Mission Summary telemetry (dot-leader format)
 *   p 1.68 → 1.72: Restrained hairline CTA & replay prompt
 *
 * Typography floats naturally inside negative space on the left side,
 * keeping Earth and Satellite as the undisputed visual heroes.
 *
 * All animation driven deterministically by scrollStore via direct DOM manipulation (single RAF).
 * Zero React re-renders during animation.
 */

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/three/scrollStore";
import { scrollToMission } from "@/components/scroll/ScrollDirector";

function ss(x: number, lo: number, hi: number): number {
  const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}

const FONT_MONO = "'SF Mono', 'Fira Code', 'Consolas', monospace";
const C_EMERALD = "#3ddc84";
const C_TEXT = "rgba(225, 225, 225, 0.88)";
const C_MUTED = "rgba(180, 180, 180, 0.70)";
const C_DOTS = "rgba(80, 80, 80, 0.35)";

export function FinalHeroUI() {
  const rootRef = useRef<HTMLDivElement>(null);
  const identityRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    function tick() {
      rafRef.current = requestAnimationFrame(tick);
      const p = scrollStore.getSmoothed();

      // Only active once return to orbit begins (p >= 1.56)
      if (rootRef.current) {
        rootRef.current.style.display = p >= 1.56 ? "block" : "none";
      }

      if (p < 1.56) return;

      // 1. SANKET Identity Reveal (p: 1.58 to 1.66)
      const idAlpha = ss(p, 1.58, 1.66);
      if (identityRef.current) {
        identityRef.current.style.opacity = String(idAlpha);
        const yOffset = (1 - idAlpha) * 14;
        identityRef.current.style.transform = `translateY(${yOffset}px)`;
      }

      // 2. Mission Summary Telemetry (p: 1.64 to 1.70)
      const sumAlpha = ss(p, 1.64, 1.70);
      if (summaryRef.current) {
        summaryRef.current.style.opacity = String(sumAlpha);
        const yOffset = (1 - sumAlpha) * 10;
        summaryRef.current.style.transform = `translateY(${yOffset}px)`;
      }

      // 3. Final Minimal CTA & Replay prompt (p: 1.68 to 1.72)
      const ctaAlpha = ss(p, 1.68, 1.72);
      if (ctaRef.current) {
        ctaRef.current.style.opacity = String(ctaAlpha);
        const yOffset = (1 - ctaAlpha) * 8;
        ctaRef.current.style.transform = `translateY(${yOffset}px)`;
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const baseMono: React.CSSProperties = {
    fontFamily: FONT_MONO,
    letterSpacing: "0.22em",
    userSelect: "none",
  };

  return (
    <div
      ref={rootRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 25,
        pointerEvents: "none",
        display: "none",
      }}
    >
      {/* ── Left-Third Negative Space Layout Container ── */}
      <div
        style={{
          position: "absolute",
          left: "clamp(20px, 4.5vw, 64px)",
          top: "50%",
          transform: "translateY(-50%)",
          maxWidth: "min(480px, calc(100vw - 40px))",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(16px, 2.5vh, 28px)",
        }}
      >
        {/* ── Section A: Identity ── */}
        <div
          ref={identityRef}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            opacity: 0,
            willChange: "transform, opacity",
          }}
        >
          {/* Minimal Station Reticle Marker */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              ...baseMono,
              fontSize: "8.5px",
              letterSpacing: "0.28em",
              color: C_MUTED,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: C_EMERALD,
                boxShadow: `0 0 6px ${C_EMERALD}`,
                display: "inline-block",
              }}
            />
            <span>ORBITAL RECOVERY // STATION NOMINAL</span>
          </div>

          {/* Primary Identity Headline */}
          <h1
            style={{
              fontFamily: "var(--font-sans, system-ui, -apple-system, sans-serif)",
              fontWeight: 200,
              fontSize: "clamp(38px, 4.5vw, 56px)",
              letterSpacing: "0.45em",
              color: "#f4f4f5",
              lineHeight: 1.0,
              margin: 0,
              paddingLeft: "0.05em",
              textTransform: "uppercase",
            }}
          >
            SANKET
          </h1>

          {/* Secondary Subtitle */}
          <p
            style={{
              ...baseMono,
              fontSize: "9.5px",
              lineHeight: 1.6,
              letterSpacing: "0.26em",
              color: C_TEXT,
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            SATELLITE-ASSISTED ANOMALY & NETWORKED KNOWLEDGE
            <br />
            FOR EMERGENCY TRACKING
          </p>

          {/* Supporting Line with hairline divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 4,
            }}
          >
            <span
              style={{
                width: 24,
                height: 1,
                background: "rgba(255, 255, 255, 0.20)",
                display: "inline-block",
              }}
            />
            <span
              style={{
                ...baseMono,
                fontSize: "8.5px",
                letterSpacing: "0.28em",
                color: "rgba(180, 180, 180, 0.65)",
                textTransform: "uppercase",
              }}
            >
              FROM THERMAL ANOMALY TO VERIFIED RESPONSE
            </span>
          </div>
        </div>

        {/* ── Section B: Scientific Mission Summary Telemetry ── */}
        <div
          ref={summaryRef}
          style={{
            ...baseMono,
            fontSize: "9px",
            lineHeight: 1.85,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            opacity: 0,
            willChange: "transform, opacity",
            borderLeft: "1px solid rgba(255, 255, 255, 0.12)",
            paddingLeft: 16,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", color: C_MUTED }}>
            <span>THERMAL ANOMALY</span>
            <span style={{ color: C_DOTS }}>..................</span>
            <span style={{ color: C_TEXT }}>DETECTED</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", color: C_MUTED }}>
            <span>INDUSTRIAL CONTEXT</span>
            <span style={{ color: C_DOTS }}>...............</span>
            <span style={{ color: C_TEXT }}>VERIFIED</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", color: C_MUTED }}>
            <span>CLASSIFICATION</span>
            <span style={{ color: C_DOTS }}>...................</span>
            <span style={{ color: "#ff8c00" }}>INDUSTRIAL FIRE</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", color: C_MUTED }}>
            <span>CONFIDENCE</span>
            <span style={{ color: C_DOTS }}>.........................</span>
            <span style={{ color: C_EMERALD, fontWeight: 500 }}>94.8%</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", color: C_MUTED }}>
            <span>RESPONSE NETWORK</span>
            <span style={{ color: C_DOTS }}>..................</span>
            <span style={{ color: C_EMERALD }}>ACKNOWLEDGED</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: 6,
              paddingTop: 8,
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              fontSize: "8.5px",
              color: C_EMERALD,
              letterSpacing: "0.26em",
            }}
          >
            <span
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: C_EMERALD,
                display: "inline-block",
              }}
            />
            <span>MISSION STATUS // MONITORING [ACTIVE]</span>
          </div>
        </div>

        {/* ── Section C: Restrained Minimal CTA ── */}
        <div
          ref={ctaRef}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            opacity: 0,
            willChange: "transform, opacity",
          }}
        >
          <div>
            <button
              type="button"
              onClick={() => scrollToMission(0.00, 2.8)}
              className="pointer-events-auto group inline-flex items-center gap-3.5 border border-zinc-700/80 bg-zinc-950/40 px-6 py-3 font-mono text-[9.5px] tracking-[0.28em] text-zinc-300 uppercase transition-all duration-300 hover:border-zinc-400 hover:text-white cursor-pointer backdrop-blur-[2px]"
            >
              <span>EXPLORE SYSTEM</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1 text-zinc-500 group-hover:text-emerald-400">
                →
              </span>
            </button>
          </div>

          {/* Micro replay hint */}
          <div
            style={{
              ...baseMono,
              fontSize: "7.5px",
              letterSpacing: "0.26em",
              color: "rgba(140, 140, 140, 0.40)",
              textTransform: "uppercase",
            }}
          >
            SCROLL UP TO REPLAY MISSION TIMELINE
          </div>
        </div>
      </div>
    </div>
  );
}

export default FinalHeroUI;
