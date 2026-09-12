"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import ScrollDirector from "@/components/scroll/ScrollDirector";
import { scrollStore } from "@/lib/three/scrollStore";
import DescentTelemetry from "@/components/ui/DescentTelemetry";
import OrbitalReconnaissanceUI from "@/components/ui/OrbitalReconnaissanceUI";
import VideoGroundPlate from "@/components/scene/VideoGroundPlate";
import ThermalAnalysisUI from "@/components/ui/ThermalAnalysisUI";
import ClassificationUI from "@/components/ui/ClassificationUI";
import AlertPropagationUI from "@/components/ui/AlertPropagationUI";
import FinalHeroUI from "@/components/ui/FinalHeroUI";
import SoundController from "@/components/audio/SoundController";
import AtmosphericEntry from "@/components/scene/AtmosphericEntry";
import { OpeningHeroOverlay } from "@/components/ui/OpeningHeroOverlay";
import ThermosHome from "@/thermos/pages/Home";

const EarthScene = dynamic(
  () => import("@/components/scene/EarthScene"),
  { ssr: false }
);

// Kept for future use
const ThermalCanvas = dynamic(
  () => import("@/components/scene/ThermalCanvas"),
  { ssr: false }
);

export function SanketExperience() {
  const [progress, setProgress] = useState(0);
  const [uiOpacity, setUiOpacity] = useState(1);
  const [timelinePercent, setTimelinePercent] = useState(0);
  const [cinematicOffset, setCinematicOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      setCinematicOffset(window.innerHeight * 5.0);
    };
    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, []);

  const heroRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const leftBrandRef = useRef<HTMLDivElement>(null);
  const rightBlockRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.fromTo(
        navRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          leftBrandRef.current?.children || [],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, stagger: 0.10, duration: 0.75 },
          "-=0.3"
        )
        .fromTo(
          bottomBarRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.3"
        );
    }, heroRef);

    const unsubscribe = scrollStore.subscribe((p) => {
      setProgress(p);
      setTimelinePercent(Math.round(p * 100));

      // Container visibility: active from p=0.00 until p=0.28
      const containerOpacity = p >= 0.24 ? Math.max(0, (0.28 - p) / 0.04) : 1;
      setUiOpacity(containerOpacity);

      // 1. LEFT HERO TEXT: fully visible at p <= 0.03, slowly fades out between p=0.03 and p=0.10
      let leftOpacity = 1;
      let leftTranslateX = 0;
      if (p > 0.03) {
        const t = Math.min(1, (p - 0.03) / 0.07);
        leftOpacity = Math.max(0, 1 - t);
        leftTranslateX = -32 * t;
      }
      if (leftBrandRef.current) {
        leftBrandRef.current.style.opacity = `${leftOpacity}`;
        leftBrandRef.current.style.transform = `translateY(-44%) translateX(${leftTranslateX}px)`;
        leftBrandRef.current.style.pointerEvents = leftOpacity > 0.05 ? "auto" : "none";
      }

      // 2. RIGHT MESSAGE BLOCK: hidden initially, pops out between p=0.06 and p=0.14, holds till p=0.20, fades out between p=0.20 and p=0.27
      let rightOpacity = 0;
      let rightScale = 0.90;
      let rightTranslateX = 24;
      let rightTranslateY = 0;

      if (p >= 0.06 && p <= 0.20) {
        // Pop-in phase with smooth ease
        const t = Math.min(1, (p - 0.06) / 0.08);
        const ease = t * t * (3 - 2 * t);
        rightOpacity = ease;
        rightScale = 0.90 + 0.10 * ease;
        rightTranslateX = 24 * (1 - ease);
      } else if (p > 0.20) {
        // Fade-out phase as orbital descent intensifies
        const t = Math.min(1, (p - 0.20) / 0.07);
        rightOpacity = Math.max(0, 1 - t);
        rightScale = 1.0 + 0.04 * t;
        rightTranslateX = 0;
        rightTranslateY = -18 * t;
      }

      if (rightBlockRef.current) {
        rightBlockRef.current.style.opacity = `${rightOpacity}`;
        rightBlockRef.current.style.transform = `translateX(${rightTranslateX}px) translateY(${rightTranslateY}px) scale(${rightScale})`;
        rightBlockRef.current.style.pointerEvents = rightOpacity > 0.05 ? "auto" : "none";
      }

      // 3. BOTTOM TICKER BAR: fades out quickly as user begins scrolling (p 0.00 -> 0.04)
      let bottomOpacity = 1;
      if (p > 0.01) {
        bottomOpacity = Math.max(0, 1 - (p - 0.01) / 0.03);
      }
      if (bottomBarRef.current) {
        bottomBarRef.current.style.opacity = `${bottomOpacity}`;
      }

      // 4. TOP NAV BAR: fades out cleanly as atmospheric descent approaches (p 0.22 -> 0.28)
      let navOpacity = 1;
      if (p > 0.22) {
        navOpacity = Math.max(0, 1 - (p - 0.22) / 0.06);
      }
      if (navRef.current) {
        navRef.current.style.opacity = `${navOpacity}`;
        navRef.current.style.pointerEvents = navOpacity > 0.1 ? "auto" : "none";
      }
    });

    return () => {
      ctx.revert();
      unsubscribe();
    };
  }, []);

  return (
    <ScrollDirector>
      <SoundController />
      <div
        style={{
          visibility: progress >= 0.88 ? "hidden" : "visible",
        }}
      >
        <EarthScene />
      </div>
      <AtmosphericEntry />

      {/* OPENING HERO OVERLAY — dynamic multi-stage choreography */}
      <div
        ref={heroRef}
        className="fixed inset-0 z-10 pointer-events-none select-none"
        style={{
          opacity: uiOpacity,
          visibility: uiOpacity <= 0.01 ? "hidden" : "visible",
        }}
      >
        {/* TOP BRANDING BAR */}
        <nav
          ref={navRef}
          className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 pt-6 opacity-0 pointer-events-auto transition-opacity duration-150 ease-out"
          style={{ zIndex: 30 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 bg-black/40 border border-zinc-700/60 p-0.5 shadow-[0_0_12px_rgba(16,185,129,0.15)]">
              <img
                src="/sanket-logo-mark.png"
                alt="SANKET Emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-sans font-semibold text-[13px] tracking-[0.18em] text-zinc-100 uppercase leading-none">
                SANKET
              </div>
              <div className="font-mono text-[7.5px] tracking-[0.20em] text-zinc-500 uppercase leading-tight mt-0.5">
                SATELLITE THERMAL INTELLIGENCE SYSTEM
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/intelligence"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 hover:border-emerald-400 text-emerald-400 font-mono text-[9px] tracking-[0.20em] uppercase transition-all duration-200 pointer-events-auto shadow-[0_0_12px_rgba(16,185,129,0.12)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>LAUNCH LIVE MAP ↗</span>
            </a>
          </div>
        </nav>


        {/* LEFT HERO — upgraded component, leftBrandRef forwarded for GSAP stagger */}
        <OpeningHeroOverlay containerRef={leftBrandRef} />

        {/* RIGHT MESSAGE BLOCK — upper-right (pops out smoothly on scroll) */}
        <div
          ref={rightBlockRef}
          className="absolute top-[20%] right-0 flex flex-col px-8 sm:px-10 xl:px-14 text-right pointer-events-none transition-[opacity,transform] duration-75 ease-out will-change-transform"
          style={{
            zIndex: 2,
            maxWidth: "420px",
            opacity: 0,
            transform: "translateX(24px) scale(0.90)",
          }}
        >
          <div className="inline-flex items-center gap-2 self-end px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[8.5px] tracking-[0.24em] uppercase mb-3 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>GLOBAL THERMAL OBSERVATION</span>
          </div>

          <h2 className="font-sans font-bold text-[clamp(2.0rem,3.8vw,3.4rem)] leading-[0.92] tracking-[-0.01em] text-zinc-100 uppercase">
            DATA<br />
            FOR A SAFER<br />
            <span className="text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.3)]">TOMORROW</span>
          </h2>

          <div className="mt-4 mb-4 ml-auto w-14 h-px bg-gradient-to-l from-emerald-500/60 to-transparent" />

          <p className="font-sans text-[clamp(0.82rem,0.95vw,0.92rem)] text-zinc-300 leading-[1.65] max-w-[32ch] ml-auto">
            Satellite thermal intelligence for real-time wildfire detection, risk prediction, and coordinated response.
          </p>

          <div className="mt-4 flex items-center gap-2 justify-end font-mono text-[8px] tracking-[0.22em] text-zinc-500 uppercase">
            <span>NASA VIIRS</span>
            <span className="text-zinc-700">·</span>
            <span>MODIS</span>
            <span className="text-zinc-700">·</span>
            <span className="text-emerald-500/80">375M RESOLUTION</span>
          </div>
        </div>

        {/* BOTTOM TICKER BAR */}
        <div
          ref={bottomBarRef}
          className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-8 sm:px-10 xl:px-14 pb-5 opacity-0"
          style={{ zIndex: 2 }}
        >
          <div className="font-mono text-[8px] tracking-[0.28em] text-zinc-600 uppercase flex items-center gap-2">
            <span className="text-zinc-700">↓</span>
            <span>SCROLL TO BEGIN OBSERVATION</span>
          </div>

          <div className="hidden lg:flex items-center gap-3 font-mono text-[8px] tracking-[0.32em] text-zinc-700 uppercase">
            {["MONITOR", "DETECT", "RESPOND", "PROTECT"].map((word, i) => (
              <React.Fragment key={word}>
                <span>{word}</span>
                {i < 3 && <span className="text-zinc-800">·</span>}
              </React.Fragment>
            ))}
          </div>

          <div className="font-mono text-[8px] tracking-[0.24em] text-zinc-700 uppercase">
            BUILT FOR A RESILIENT TOMORROW
          </div>
        </div>
      </div>

      {/* Mission Telemetry HUD — visible once scrolling begins */}
      {progress > 0.03 && timelinePercent < 84 && (
        <div className="fixed bottom-6 left-6 right-6 z-20 pointer-events-none flex items-center justify-between font-mono text-[9px] tracking-[0.24em] text-zinc-400 select-none">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-zinc-300">ORBITAL MISSION TIMELINE</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-zinc-500">
              SCROLL / ARROW KEYS TO NAVIGATE
            </div>
            <div className="text-emerald-400 font-medium">
              [{timelinePercent.toString().padStart(2, "0")}%]
            </div>
          </div>
        </div>
      )}

      <OrbitalReconnaissanceUI />
      <DescentTelemetry />
      {/* Kept for easy rollback:
      <ThermalAnalysisUI />
      <ClassificationUI />
      <AlertPropagationUI />
      <FinalHeroUI />
      */}

      {/* THERMOS INTELLIGENCE PLATFORM — Mounted seamlessly at atmospheric descent handoff */}
      <ThermosHome
        cinematicOffset={cinematicOffset}
        handoffProgress={progress}
      />
    </ScrollDirector>
  );
}

export default SanketExperience;
