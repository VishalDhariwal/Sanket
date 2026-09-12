"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { scrollStore } from "@/lib/three/scrollStore";

interface ScrollDirectorProps {
  children?: React.ReactNode;
  onScrollProgress?: (progress: number) => void;
}

// Global Lenis reference for programmatic navigation (e.g. Enter Mission button)
let globalLenis: Lenis | null = null;

export function scrollToMission(targetProgress = 0.85, duration = 2.4) {
  const baseTrack = window.innerHeight * 7;
  const targetY = Math.min(
    document.documentElement.scrollHeight - window.innerHeight,
    targetProgress * baseTrack
  );

  if (globalLenis && targetY >= 0) {
    globalLenis.scrollTo(targetY, {
      duration,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    // Fallback animation if native scroll height is not available
    const start = scrollStore.getTarget();
    const startTime = performance.now();
    const durationMs = duration * 1000;

    function step(now: number) {
      const elapsed = (now - startTime) / durationMs;
      if (elapsed < 1) {
        const ease = Math.min(1, 1.001 - Math.pow(2, -10 * elapsed));
        scrollStore.setTarget(start + (targetProgress - start) * ease);
        requestAnimationFrame(step);
      } else {
        scrollStore.setTarget(targetProgress);
      }
    }
    requestAnimationFrame(step);
  }
}


export function ScrollDirector({
  children,
  onScrollProgress,
}: ScrollDirectorProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // 1. Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.8,
    });

    lenisRef.current = lenis;
    globalLenis = lenis;

    // Connect Lenis to GSAP ticker for frame synchronization
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    const updateFromScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const baseTrack = window.innerHeight * 5.88;
      if (baseTrack > 0) {
        const p = Math.max(0, Math.min(0.85, scrollY / baseTrack));
        scrollStore.setTarget(p);
        if (onScrollProgress) onScrollProgress(p);
      }
    };

    const onLenisScroll = (e: { progress: number }) => {
      const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const baseTrack = window.innerHeight * 5.88;
      if (baseTrack > 0) {
        const p = Math.max(0, Math.min(0.85, scrollY / baseTrack));
        scrollStore.setTarget(p);
        if (onScrollProgress) onScrollProgress(p);
      }
    };

    lenis.on("scroll", onLenisScroll);
    window.addEventListener("scroll", updateFromScroll, { passive: true });

    // 2. Keyboard Navigation Fallback (ArrowDown, ArrowUp, PageDown, PageUp, Space)
    const onKeyDown = (e: KeyboardEvent) => {
      const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const handoffThreshold = window.innerHeight * 5.0;
      // When user enters THERMOS intelligence platform, restore normal keyboard scrolling
      if (scrollY >= handoffThreshold) return;

      const step = 0.06;
      const current = scrollStore.getTarget();
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        scrollToMission(Math.min(0.85, current + step), 0.6);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        scrollToMission(Math.max(0, current - step), 0.6);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    // Initial sync
    updateFromScroll();

    return () => {
      lenis.off("scroll", onLenisScroll);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("keydown", onKeyDown);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
      globalLenis = null;
    };
  }, [onScrollProgress]);

  return (
    <>
      {/* 
        Orbital descent scroll track (500vh).
        0.00 - 0.55: Orbit & Target Acquisition
        0.55 - 0.82: Atmospheric Entry & Descent to India
        0.82+: Handoff to Intelligence Platform
      */}
      <div
        className="relative w-full h-[500vh] pointer-events-none"
        style={{ minHeight: "500vh" }}
        aria-hidden="true"
      />
      {children}
    </>
  );
}

export default ScrollDirector;
