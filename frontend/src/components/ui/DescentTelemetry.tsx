"use client";

import React, { useEffect, useState } from "react";
import { scrollStore } from "@/lib/three/scrollStore";

/**
 * DescentTelemetry
 *
 * Cinematic scientific intelligence HUD during the India -> Jharkhand zoom transition.
 * Features:
 * - Restrained central target reticle (220px -> 180px -> 120px) with 100% transparent center
 * - Concentric hairline rings (strokes only, zero opaque fills)
 * - Compact corner brackets (160px -> 120px) centered around the target
 * - Tiny, technical edge-aligned telemetry (45-65% opacity)
 * - Smooth fade-out before Section 01 begins
 */
export function DescentTelemetry() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      setProgress(p);
    });
    return unsub;
  }, []);

  // Only active during zoom & atmospheric descent (p: 0.54 -> 0.78)
  // Fully removed before Section 01 content begins at p = 0.78
  if (progress < 0.54 || progress >= 0.78) {
    return null;
  }

  // Smooth fade-in (0.54 -> 0.56) and fade-out (0.74 -> 0.78)
  let descentOpacity = 1;
  if (progress < 0.56) {
    descentOpacity = Math.max(0, (progress - 0.54) / 0.02);
  } else if (progress >= 0.74) {
    descentOpacity = Math.max(0, (0.78 - progress) / 0.04);
  }

  // Normalized descent progress (0 at p=0.54, 1 at p=0.75)
  const tNorm = Math.max(0, Math.min(1, (progress - 0.54) / (0.75 - 0.54)));

  // Target lock reticle dimensions:
  // Far altitude: ~220px, Mid altitude: ~180px, Near target: ~120px
  const reticleDiameter = Math.round(220 - tNorm * 100);
  const cx = reticleDiameter / 2;
  const cy = reticleDiameter / 2;

  // Compact corner brackets: ~160px down to ~120px
  const bracketSize = Math.round(160 - tNorm * 40);
  const armLen = 10;

  // Compute altitude & velocity based on descent vector
  let altKm = 520.0;
  let velKmS = 7.82;
  if (tNorm < 0.45) {
    // High orbital approach: 520.0 KM -> 269.2 KM, 7.82 KM/S -> 7.61 KM/S
    const s = tNorm / 0.45;
    altKm = 520.0 - s * (520.0 - 269.2);
    velKmS = 7.82 - s * (7.82 - 7.61);
  } else {
    // Mesosphere & lower descent: 269.2 KM -> 18.4 KM, 7.61 KM/S -> 1.40 KM/S
    const s = (tNorm - 0.45) / 0.55;
    altKm = 269.2 - s * (269.2 - 18.4);
    velKmS = 7.61 - s * (7.61 - 1.40);
  }

  const altitudeDisplay = `${altKm.toFixed(1)} KM`;
  const velocityDisplay = `${velKmS.toFixed(2)} KM/S`;

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none select-none font-mono text-[8px] tracking-[0.24em] text-zinc-400"
      style={{
        opacity: descentOpacity,
        transition: "opacity 0.2s ease-out",
      }}
    >
      {/* ── TOP LEFT: Primary Target Sector Coordinates ────────────────────── */}
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 flex flex-col gap-0.5 border-l border-zinc-700/50 pl-3 py-0.5 opacity-60">
        <div className="text-[7.5px] text-zinc-500 tracking-[0.28em] uppercase">
          PRIMARY TARGET / SECTOR
        </div>
        <div className="text-zinc-300 text-[8.5px] font-medium tracking-[0.22em] uppercase">
          JHARKHAND INDUSTRIAL BASIN
        </div>
        <div className="text-zinc-500 text-[7.5px] tracking-[0.18em] pt-0.5">
          LAT 23.8241° N · LON 86.4428° E
        </div>
      </div>

      {/* ── TOP RIGHT: Minimal Operation Stage Readout ─────────────────────── */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 flex items-center gap-2 border-r border-zinc-700/50 pr-3 py-0.5 opacity-60">
        <span className="inline-block h-1 w-1 rounded-full bg-orange-400/80" />
        <span className="text-zinc-300 font-medium text-[8px] tracking-[0.24em] uppercase">
          ATMOSPHERIC ENTRY VECTOR
        </span>
        <span className="text-zinc-500 text-[8px]">[ENT-02]</span>
      </div>

      {/* ── CENTER: Compact Precision Targeting Reticle ─────────────────────── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
        style={{ width: reticleDiameter, height: reticleDiameter }}
      >
        <svg
          width={reticleDiameter}
          height={reticleDiameter}
          viewBox={`0 0 ${reticleDiameter} ${reticleDiameter}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          {/* Outer ring (1px rgba(255,120,55,0.38), slow subtle rotation) */}
          <circle
            cx={cx}
            cy={cy}
            r={reticleDiameter * 0.48}
            stroke="rgba(255, 120, 55, 0.38)"
            strokeWidth="1"
            strokeDasharray="4 3"
            className="origin-center animate-[spin_60s_linear_infinite]"
          />

          {/* Middle ring (1px rgba(255,120,55,0.22)) */}
          <circle
            cx={cx}
            cy={cy}
            r={reticleDiameter * 0.28}
            stroke="rgba(255, 120, 55, 0.22)"
            strokeWidth="1"
          />

          {/* Small center crosshair (rgba(255,145,70,0.7) with 8px center clear gap) */}
          <line
            x1={cx - 12}
            y1={cy}
            x2={cx - 4}
            y2={cy}
            stroke="rgba(255, 145, 70, 0.7)"
            strokeWidth="1"
          />
          <line
            x1={cx + 4}
            y1={cy}
            x2={cx + 12}
            y2={cy}
            stroke="rgba(255, 145, 70, 0.7)"
            strokeWidth="1"
          />
          <line
            x1={cx}
            y1={cy - 12}
            x2={cx}
            y2={cy - 4}
            stroke="rgba(255, 145, 70, 0.7)"
            strokeWidth="1"
          />
          <line
            x1={cx}
            y1={cy + 4}
            x2={cx}
            y2={cy + 12}
            stroke="rgba(255, 145, 70, 0.7)"
            strokeWidth="1"
          />
        </svg>

        {/* Compact corner brackets (160px -> 120px framing the destination point) */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ width: bracketSize, height: bracketSize }}
        >
          <svg
            width={bracketSize}
            height={bracketSize}
            viewBox={`0 0 ${bracketSize} ${bracketSize}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Top-left corner */}
            <path
              d={`M 0 ${armLen} L 0 0 L ${armLen} 0`}
              stroke="rgba(255, 120, 55, 0.45)"
              strokeWidth="1"
            />
            {/* Top-right corner */}
            <path
              d={`M ${bracketSize - armLen} 0 L ${bracketSize} 0 L ${bracketSize} ${armLen}`}
              stroke="rgba(255, 120, 55, 0.45)"
              strokeWidth="1"
            />
            {/* Bottom-left corner */}
            <path
              d={`M 0 ${bracketSize - armLen} L 0 ${bracketSize} L ${armLen} ${bracketSize}`}
              stroke="rgba(255, 120, 55, 0.45)"
              strokeWidth="1"
            />
            {/* Bottom-right corner */}
            <path
              d={`M ${bracketSize - armLen} ${bracketSize} L ${bracketSize} ${bracketSize} L ${bracketSize} ${bracketSize - armLen}`}
              stroke="rgba(255, 120, 55, 0.45)"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* ── BOTTOM RIGHT: Streamlined Flight Telemetry ────────────────────── */}
      <div className="absolute right-6 bottom-16 sm:right-8 sm:bottom-16 flex flex-col gap-2 border-r border-zinc-700/50 pr-3 py-1 min-w-[130px] opacity-60">
        <div className="text-[7.5px] text-zinc-500 tracking-[0.26em] uppercase">
          DESCENT TELEMETRY
        </div>

        <div>
          <div className="text-[7px] text-zinc-500 uppercase">RADAR ALTITUDE</div>
          <div className="text-zinc-300 text-[11px] font-medium tracking-[0.16em]">
            {altitudeDisplay}
          </div>
        </div>

        <div>
          <div className="text-[7px] text-zinc-500 uppercase">DESCENT VELOCITY</div>
          <div className="text-zinc-400 text-[9.5px] font-normal tracking-[0.16em]">
            {velocityDisplay}
          </div>
        </div>

        {/* Minimal approach progress bar */}
        <div className="pt-0.5">
          <div className="flex justify-between text-[7px] text-zinc-500 pb-0.5">
            <span>APPROACH</span>
            <span>{Math.round(tNorm * 100)}%</span>
          </div>
          <div className="h-[1.5px] w-full bg-zinc-900 overflow-hidden">
            <div
              className="h-full bg-zinc-400/80 transition-all duration-150"
              style={{ width: `${Math.round(tNorm * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DescentTelemetry;


