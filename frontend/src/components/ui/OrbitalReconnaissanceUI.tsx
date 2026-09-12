"use client";

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/three/scrollStore";

/**
 * OrbitalReconnaissanceUI — 50% Globe Scroll Cinematic Pop-In
 *
 * Implements the exact fluid pop-in / fade-out choreography seen in the opening hero:
 * - Pops in between p = 0.32 and p = 0.42 with smooth cubic easing and scale (0.88 -> 1.00)
 * - Holds at full presence through the 50% mark (p = 0.42 to 0.49)
 * - Glides out between p = 0.49 and p = 0.56 with upward translation (-20px) and scale expansion (1.00 -> 1.05)
 * - Pure DOM ref manipulation for butter-smooth 120fps animations without React re-render lag.
 */
export function OrbitalReconnaissanceUI() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftBlockRef = useRef<HTMLDivElement>(null);
  const rightBadgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      // Phase boundaries generously centered on 50%
      const startIn = 0.30;
      const fullIn = 0.40;
      const startOut = 0.53;
      const fullOut = 0.62;

      if (p < startIn || p > fullOut) {
        if (containerRef.current) {
          containerRef.current.style.opacity = "0";
          containerRef.current.style.visibility = "hidden";
          containerRef.current.style.pointerEvents = "none";
        }
        return;
      }

      if (containerRef.current) {
        containerRef.current.style.visibility = "visible";
      }

      // ─── 1. LEFT MAIN POPPING BLOCK ───────────────────────────
      let leftOpacity = 0;
      let leftScale = 0.88;
      let leftTranslateX = -28;
      let leftTranslateY = 0;

      if (p >= startIn && p <= fullIn) {
        // Pop-in with smooth cubic bezier curve
        const t = (p - startIn) / (fullIn - startIn);
        const ease = t * t * (3 - 2 * t);
        leftOpacity = ease;
        leftScale = 0.88 + 0.12 * ease;
        leftTranslateX = -28 * (1 - ease);
      } else if (p > fullIn && p <= startOut) {
        // Hold at 50%
        leftOpacity = 1;
        leftScale = 1.0;
        leftTranslateX = 0;
        leftTranslateY = 0;
      } else if (p > startOut) {
        // Fade-out and upward drift
        const t = Math.min(1, (p - startOut) / (fullOut - startOut));
        leftOpacity = Math.max(0, 1 - t);
        leftScale = 1.0 + 0.05 * t;
        leftTranslateX = 0;
        leftTranslateY = -20 * t;
      }

      if (leftBlockRef.current) {
        leftBlockRef.current.style.opacity = `${leftOpacity}`;
        leftBlockRef.current.style.transform = `translateX(${leftTranslateX}px) translateY(${leftTranslateY}px) scale(${leftScale})`;
        leftBlockRef.current.style.pointerEvents = leftOpacity > 0.05 ? "auto" : "none";
      }

      // ─── 2. RIGHT COMPLEMENTARY TELEMETRY BADGE ────────────────
      // Staggered slightly behind left block (starts at 0.35)
      let rightOpacity = 0;
      let rightScale = 0.90;
      let rightTranslateX = 24;
      let rightTranslateY = 0;

      const rightStartIn = 0.35;
      const rightFullIn = 0.44;

      if (p >= rightStartIn && p <= rightFullIn) {
        const t = (p - rightStartIn) / (rightFullIn - rightStartIn);
        const ease = t * t * (3 - 2 * t);
        rightOpacity = ease;
        rightScale = 0.90 + 0.10 * ease;
        rightTranslateX = 24 * (1 - ease);
      } else if (p > rightFullIn && p <= startOut) {
        rightOpacity = 1;
        rightScale = 1.0;
        rightTranslateX = 0;
        rightTranslateY = 0;
      } else if (p > startOut) {
        const t = Math.min(1, (p - startOut) / (fullOut - startOut));
        rightOpacity = Math.max(0, 1 - t);
        rightScale = 1.0 + 0.04 * t;
        rightTranslateX = 0;
        rightTranslateY = -18 * t;
      }

      if (rightBadgeRef.current) {
        rightBadgeRef.current.style.opacity = `${rightOpacity}`;
        rightBadgeRef.current.style.transform = `translateX(${rightTranslateX}px) translateY(${rightTranslateY}px) scale(${rightScale})`;
      }

      if (containerRef.current) {
        containerRef.current.style.opacity = "1";
      }
    });

    return () => unsub();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-20 pointer-events-none select-none flex items-center justify-between px-8 sm:px-12 xl:px-20"
      style={{ opacity: 0, visibility: "hidden" }}
    >
      {/* ── LEFT SHOWSTOPPING POPPING BLOCK ─────────────────────────── */}
      <div
        ref={leftBlockRef}
        className="flex flex-col max-w-[480px] pointer-events-none transition-[opacity,transform] duration-75 ease-out will-change-transform"
        style={{
          opacity: 0,
          transform: "translateX(-28px) scale(0.88)",
        }}
      >
        {/* Glowing Status Pill */}
        <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[8.5px] sm:text-[9px] tracking-[0.24em] uppercase mb-4 shadow-[0_0_16px_rgba(16,185,129,0.18)]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>705 KM ORBITAL SURVEILLANCE</span>
        </div>

        {/* Big Bold Punchy Headline */}
        <h2 className="font-sans font-bold text-[clamp(2.1rem,4.2vw,3.7rem)] leading-[0.93] tracking-[-0.02em] text-zinc-100 uppercase">
          WATCHING OVER<br />
          OUR LIVING PLANET.<br />
          <span className="text-emerald-400 drop-shadow-[0_0_25px_rgba(52,211,153,0.38)]">
            BEFORE IT BURNS.
          </span>
        </h2>

        {/* Emerald Gradient Divider */}
        <div className="mt-4 mb-4 w-16 h-px bg-gradient-to-r from-emerald-400/80 to-transparent" />

        {/* Meaningful Narrative Text */}
        <p className="font-sans text-[clamp(0.88rem,1.05vw,1.02rem)] text-zinc-300 leading-[1.65] max-w-[42ch]">
          From low Earth orbit, SANKET monitors the Indian landmass 24/7—translating
          satellite thermal infrared signals into instant, life-saving fire intelligence.
        </p>

        {/* Specs Strip */}
        <div className="mt-4 flex items-center gap-2.5 font-mono text-[8px] sm:text-[8.5px] tracking-[0.22em] text-zinc-500 uppercase">
          <span className="text-emerald-400 font-medium">375M VIIRS RESOLUTION</span>
          <span className="text-zinc-700">·</span>
          <span>17,447 CELLS</span>
          <span className="text-zinc-700">·</span>
          <span>DUAL ML ENGINE</span>
        </div>
      </div>

      {/* ── RIGHT SUBTLE TARGETING BADGE ────────────────────────────── */}
      <div
        ref={rightBadgeRef}
        className="hidden md:flex flex-col items-end text-right max-w-[320px] pointer-events-none transition-[opacity,transform] duration-75 ease-out will-change-transform"
        style={{
          opacity: 0,
          transform: "translateX(24px) scale(0.90)",
        }}
      >
        <div className="p-4 rounded-xl bg-black/40 backdrop-blur-md border border-zinc-800/80 shadow-[0_0_20px_rgba(0,0,0,0.4)]">
          <div className="font-mono text-[7.5px] tracking-[0.26em] text-zinc-500 uppercase mb-1">
            TARGET ACQUISITION VECTOR
          </div>
          <div className="font-sans font-semibold text-sm text-zinc-200 tracking-wide">
            INDIAN SUB-CONTINENT
          </div>
          <div className="font-mono text-[8.5px] text-emerald-400/90 tracking-widest mt-1">
            23.8241° N · 86.4428° E
          </div>
          <div className="mt-2.5 pt-2 border-t border-zinc-800/80 flex items-center justify-end gap-2 text-[7.5px] font-mono tracking-[0.2em] text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>ORBITAL LOCK CONFIRMED</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrbitalReconnaissanceUI;
