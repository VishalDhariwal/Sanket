"use client";

import React, { useEffect, useState } from "react";
import { scrollStore } from "@/lib/three/scrollStore";

/**
 * OpeningHeroOverlay — Left Hero Block
 *
 * Premium left-side hero content for the SANKET opening viewport.
 * Positioned: left ~7.5vw, vertically centered around 42% vh.
 * Max width 430px — does not cover Earth (center-right) or satellite (upper).
 *
 * Rendered inside SanketExperience fixed overlay.
 * Scroll fade range: 0.00 -> 0.12 solid, 0.12 -> 0.24 gentle fade (with 0px -> -15px translateY).
 * All GSAP entry animation is controlled by SanketExperience via ref forwarding.
 */

interface OpeningHeroOverlayProps {
  /** Forwarded ref for GSAP stagger — parent animates children of this element */
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function OpeningHeroOverlay({ containerRef }: OpeningHeroOverlayProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      setScrollProgress(p);
    });
    return unsub;
  }, []);

  // Fade timing:
  // 0.00 -> 0.12: opacity = 1, translateY = 0px
  // 0.12 -> 0.24: slow fade from 1 -> 0, subtle upward translateY = 0px -> -15px
  // >= 0.24: opacity = 0
  let opacity = 1;
  let moveY = 0;

  if (scrollProgress <= 0.12) {
    opacity = 1;
    moveY = 0;
  } else if (scrollProgress < 0.24) {
    const t = (scrollProgress - 0.12) / (0.24 - 0.12);
    opacity = Math.max(0, Math.min(1, 1 - t));
    moveY = -15 * t;
  } else {
    opacity = 0;
    moveY = -15;
  }

  return (
    <div
      ref={containerRef}
      className="absolute flex flex-col pointer-events-none"
      style={{
        left: "clamp(32px, 3.8vw, 56px)",
        top: "46%",
        transform: `translateY(calc(-44% + ${moveY}px))`,
        maxWidth: "360px",
        zIndex: 2,
        opacity,
        visibility: opacity <= 0.005 ? "hidden" : "visible",
      }}
    >
      {/* ── EYEBROW ──────────────────────────────────────────────── */}
      <p
        className="font-mono text-[8px] tracking-[0.34em] text-zinc-500 uppercase mb-3.5 opacity-0"
        style={{ lineHeight: 1.55 }}
      >
        REAL-TIME FIRE DETECTION<br />
        &amp; GEOSPATIAL RESPONSE
      </p>

      {/* ── HERO TITLE ───────────────────────────────────────────── */}
      <h1
        className="font-sans font-bold uppercase leading-[0.88] tracking-[-0.02em] text-zinc-100 mb-3.5 opacity-0"
        style={{ fontSize: "clamp(80px, 5.5vw, 106px)" }}
      >
        SANK<span className="text-emerald-400">ET</span>
      </h1>

      {/* ── SUPPORTING TEXT ──────────────────────────────────────── */}
      <p
        className="font-sans text-[13.5px] text-zinc-400 leading-[1.55] opacity-0"
        style={{ maxWidth: "310px" }}
      >
        A smarter, safer planet through<br />
        earth observation.
      </p>
    </div>
  );
}

export default OpeningHeroOverlay;
