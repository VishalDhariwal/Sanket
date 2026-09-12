"use client";

import React, { useEffect, useState } from "react";
import { scrollStore } from "@/lib/three/scrollStore";

/**
 * DescentTelemetry
 *
 * Edge telemetry UI for the Orbit-to-Ground transition (progress: 0.55 to 1.00).
 * Matches the scientific edge-aligned HUD layout in references/sanket-ui-reference.jpg:
 * - Altitude countdown: 520 KM -> 180 KM -> 24 KM -> 1.4 KM -> 45 M
 * - Orbital entry velocity: 7.8 KM/S -> 1.2 KM/S -> 28 M/S
 * - Atmosphere density / pressure indicator
 * - Ground coordinate verification lock (LAT 23.8241° N / LON 86.4428° E)
 * - Status transition:
 *   [0.55 - 0.65] BEAM TARGET TRACKING
 *   [0.65 - 0.77] ATMOSPHERIC ENTRY VECTOR
 *   [0.77 - 0.84] STRATOSPHERIC CLOUD BREAK
 *   [0.84 - 1.00] LOW ALTITUDE GROUND APPROACH / GROUND LOCK
 */
export function DescentTelemetry() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      setProgress(p);
    });
    return unsub;
  }, []);

  // Only active during orbital descent (p: 0.54 -> 0.81)
  // Completely removed by p = 0.81 so handoff owns the viewport
  if (progress < 0.54 || progress >= 0.81) {
    return null;
  }

  // Smooth fade-out between 0.77 and 0.81
  const descentOpacity = progress >= 0.77 ? Math.max(0, (0.81 - progress) / 0.04) : 1;

  // Calculate altitude and velocity based on non-linear descent curve

  // Normalized descent progress: 0 at p=0.55, 1 at p=1.00
  const descentT = Math.max(0, Math.min(1, (progress - 0.55) / 0.45));

  let altitudeDisplay = "520.0 KM";
  let velocityDisplay = "7.82 KM/S";
  let stageLabel = "BEAM TARGET TRACKING";
  let stageCode = "TRK-01";
  let statusColor = "text-amber-400";
  let dotColor = "bg-amber-400";

  if (progress < 0.65) {
    // High orbital dive
    const alt = Math.round(520 - ((progress - 0.55) / 0.10) * 240);
    altitudeDisplay = `${alt}.0 KM`;
    velocityDisplay = "7.82 KM/S";
    stageLabel = "BEAM TARGET TRACKING";
    stageCode = "TRK-01";
    statusColor = "text-amber-400";
    dotColor = "bg-amber-400";
  } else if (progress < 0.76) {
    // Mesosphere / Stratosphere entry
    const t = (progress - 0.65) / 0.11;
    const alt = (280 - t * 276).toFixed(1);
    const vel = (7.82 - t * 5.4).toFixed(2);
    altitudeDisplay = `${alt} KM`;
    velocityDisplay = `${vel} KM/S`;
    stageLabel = "ATMOSPHERIC ENTRY VECTOR";
    stageCode = "ENT-02";
    statusColor = "text-orange-400";
    dotColor = "bg-orange-400 animate-ping";
  } else if (progress < 0.84) {
    // Cloud break
    const t = (progress - 0.76) / 0.08;
    const alt = Math.round(4000 - t * 3100);
    const vel = Math.round(1800 - t * 1400);
    altitudeDisplay = `${(alt / 1000).toFixed(2)} KM`;
    velocityDisplay = `${vel} M/S`;
    stageLabel = "STRATOSPHERIC CLOUD BREAK";
    stageCode = "BRK-03";
    statusColor = "text-sky-400";
    dotColor = "bg-sky-400";
  } else {
    // Low altitude ground approach
    const t = (progress - 0.84) / 0.16;
    const alt = Math.round(900 - t * 855);
    const vel = Math.round(120 - t * 92);
    altitudeDisplay = `${alt} M`;
    velocityDisplay = `${vel} M/S`;
    stageLabel = progress > 0.96 ? "GROUND LOCK CONFIRMED" : "LOW ALTITUDE APPROACH";
    stageCode = "GND-04";
    statusColor = "text-emerald-400";
    dotColor = "bg-emerald-400";
  }

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none select-none font-mono text-[8px] tracking-[0.24em] text-zinc-500/80"
      style={{ opacity: descentOpacity }}
    >
      {/* Top Left: Geographic Coordinates & Target Lock (hairline, muted) */}
      <div className="absolute top-6 left-6 flex flex-col gap-1 border-l border-zinc-700/40 pl-3 py-0.5">
        <div className="text-[7.5px] text-zinc-600 tracking-[0.3em]">PRIMARY TARGET SECTOR</div>
        <div className="text-zinc-400 text-[9px] font-medium tracking-[0.25em]">
          JHARKHAND INDUSTRIAL BASIN
        </div>
        <div className="flex items-center gap-2 text-zinc-500 text-[8px] pt-0.5">
          <span>LAT 23.8241° N</span>
          <span className="text-zinc-700">/</span>
          <span>LON 86.4428° E</span>
        </div>
      </div>

      {/* Top Right: Minimal Operation Stage Readout */}
      <div className="absolute top-14 right-6 sm:top-16 sm:right-8 flex items-center gap-2.5 border-r border-zinc-700/40 pr-3 py-0.5">
        <span className={`inline-block h-1 w-1 rounded-full ${dotColor}`} />
        <span className="text-zinc-400 font-medium text-[8px] tracking-[0.26em]">{stageLabel}</span>
        <span className="text-zinc-600 text-[8px]">[{stageCode}]</span>
      </div>

      {/* Bottom Right Edge: Streamlined live descent flight telemetry */}
      <div className="absolute right-6 bottom-16 flex flex-col gap-2 border-r border-zinc-700/40 pr-3 py-1 min-w-[140px]">
        <div className="text-[7.5px] text-zinc-600 tracking-[0.28em]">
          DESCENT TELEMETRY
        </div>

        <div>
          <div className="text-[7.5px] text-zinc-600">RADAR ALTITUDE</div>
          <div className="text-zinc-300 text-xs font-medium tracking-[0.18em]">
            {altitudeDisplay}
          </div>
        </div>

        <div>
          <div className="text-[7.5px] text-zinc-600">DESCENT VELOCITY</div>
          <div className="text-zinc-400 text-[10px] font-normal tracking-[0.18em]">
            {velocityDisplay}
          </div>
        </div>

        {/* Minimal surface progress bar */}
        <div className="pt-0.5">
          <div className="flex justify-between text-[7px] text-zinc-600 pb-1">
            <span>APPROACH</span>
            <span>{Math.round(descentT * 100)}%</span>
          </div>
          <div className="h-[2px] w-full bg-zinc-900 overflow-hidden">
            <div
              className="h-full bg-zinc-400 transition-all duration-150"
              style={{ width: `${Math.round(descentT * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DescentTelemetry;

