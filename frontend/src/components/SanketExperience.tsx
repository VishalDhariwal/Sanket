"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import ScrollDirector from "@/components/scroll/ScrollDirector";
import { scrollStore } from "@/lib/three/scrollStore";
import DescentTelemetry from "@/components/ui/DescentTelemetry";
import VideoGroundPlate from "@/components/scene/VideoGroundPlate";
import ThermalAnalysisUI from "@/components/ui/ThermalAnalysisUI";
import ClassificationUI from "@/components/ui/ClassificationUI";
import AlertPropagationUI from "@/components/ui/AlertPropagationUI";
import FinalHeroUI from "@/components/ui/FinalHeroUI";
import SoundController from "@/components/audio/SoundController";
import AtmosphericEntry from "@/components/scene/AtmosphericEntry";
import { OpeningHeroOverlay } from "@/components/ui/OpeningHeroOverlay";
import { RightOperationalSequence } from "@/components/ui/OpeningMissionUI";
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
          rightBlockRef.current?.children || [],
          { opacity: 0, x: 12 },
          { opacity: 1, x: 0, stagger: 0.08, duration: 0.7 },
          "-=0.5"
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
      const alpha =
        p <= 0.12
          ? 1
          : Math.max(0, Math.min(1, 1 - (p - 0.12) / (0.24 - 0.12)));
      setUiOpacity(alpha);
      setTimelinePercent(Math.round(p * 100));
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

      {/* OPENING HERO OVERLAY — fades out on scroll (p 0.12 to 0.24) */}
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
          className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 pt-6 opacity-0 pointer-events-auto"
          style={{ zIndex: 30 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full border border-zinc-600 flex items-center justify-center flex-shrink-0">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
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

        {/* RIGHT MESSAGE BLOCK — upper-right */}
        <div
          ref={rightBlockRef}
          className="absolute top-[18%] right-0 flex flex-col px-10 xl:px-14 text-right pointer-events-none"
          style={{ zIndex: 2, maxWidth: "38%" }}
        >
          <h2 className="font-sans font-bold text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[0.92] tracking-[-0.01em] text-zinc-100 uppercase opacity-0">
            DATA<br />
            FOR A SAFER<br />
            <span className="text-emerald-400">TOMORROW</span>
          </h2>

          <div className="mt-3.5 mb-3.5 ml-auto w-14 h-px bg-zinc-700 opacity-0" />

          <p className="font-sans text-[clamp(0.78rem,0.95vw,0.9rem)] text-zinc-400 leading-[1.6] max-w-[30ch] ml-auto opacity-0">
            Satellite thermal intelligence for monitoring critical events and coordinating response.
          </p>

          <div className="opacity-0">
            <RightOperationalSequence />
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

      {/* Mission Telemetry HUD — visible once scrolling begins, cleanly exits before Section 01 */}
      {uiOpacity < 0.95 && timelinePercent < 78 && (
        <div className="fixed bottom-6 left-6 right-6 z-20 pointer-events-none flex items-center justify-between font-mono text-[8.5px] tracking-[0.24em] text-zinc-500/80 select-none">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            <span className="text-zinc-400">ORBITAL MISSION TIMELINE</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-zinc-600">
              SCROLL / ARROW KEYS TO NAVIGATE
            </div>
            <div className="text-emerald-400/90 font-medium">
              [{timelinePercent.toString().padStart(2, "0")}%]
            </div>
          </div>
        </div>
      )}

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
