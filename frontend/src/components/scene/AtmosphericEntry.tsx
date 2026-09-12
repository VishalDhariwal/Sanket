"use client";

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/three/scrollStore";

/**
 * AtmosphericEntry — DOM-based fullscreen cloud occlusion overlay.
 *
 * Replaces the WebGL Hud+PlaneGeometry approach to eliminate
 * visible polygon edges and secondary render passes.
 *
 * Window 1: Descent to ground (0.70 to 0.87)
 *   0.70 → 0.78  — cloud cover builds
 *   0.78 → 0.83  — total occlusion
 *   0.83 → 0.87  — cloud clears, video emerges
 *
 * Window 2: Phase 14 Return to orbit (1.40 to 1.54)
 *   1.40 → 1.44  — cloud cover builds
 *   1.44 → 1.48  — total occlusion
 *   1.48 → 1.54  — cloud clears into space
 */

function smoothstep(x: number, lo: number, hi: number): number {
  const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}

export function AtmosphericEntry() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    function tick() {
      rafRef.current = requestAnimationFrame(tick);
      const p = scrollStore.getSmoothed();

      let density = 0;
      if (p >= 0.70 && p <= 0.78) {
        density = smoothstep(p, 0.70, 0.78);
      } else if (p > 0.78 && p <= 0.83) {
        density = 1.0;
      } else if (p > 0.83 && p <= 0.87) {
        density = 1.0 - smoothstep(p, 0.83, 0.87);
      }

      if (density > 0.002) {
        overlay!.style.display = "block";
        overlay!.style.opacity = String(density);
      } else {
        overlay!.style.display = "none";
      }
    }

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 25,
        display: "none",
        opacity: 0,
        pointerEvents: "none",
        background: "radial-gradient(ellipse at 50% 45%, #1a2433 0%, #0d1219 55%, #050505 100%)",
      }}
    />
  );
}

export default AtmosphericEntry;
