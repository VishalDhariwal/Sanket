"use client";

import React from "react";

/**
 * OpeningHeroOverlay — Left Hero Block
 *
 * Premium left-side hero content for the SANKET opening viewport.
 * Positioned: left ~7.5vw, vertically centered around 42% vh.
 * Max width 430px — does not cover Earth (center-right) or satellite (upper).
 *
 * Rendered inside SanketExperience fixed overlay (opacity driven by scroll store).
 * All GSAP animation is controlled by SanketExperience via ref forwarding.
 */

interface OpeningHeroOverlayProps {
  /** Forwarded ref for GSAP stagger — parent animates children of this element */
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function OpeningHeroOverlay({ containerRef }: OpeningHeroOverlayProps) {
  return (
    <div
      ref={containerRef}
      className="absolute flex flex-col pointer-events-none transition-[opacity,transform] duration-75 ease-out will-change-transform"
      style={{
        left: "clamp(32px, 3.8vw, 56px)",
        top: "46%",
        transform: "translateY(-44%)",
        maxWidth: "360px",
        zIndex: 2,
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
        style={{ fontSize: "clamp(64px, 3.85vw, 74px)" }}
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
