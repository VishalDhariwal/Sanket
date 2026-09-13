"use client";

import React, { useEffect, useRef } from "react";
import { ScanSearch, Layers, Network, Bell } from "lucide-react";

const PURPOSE_STEPS = [
  {
    step: "01",
    title: "DETECT EARLY",
    desc: "Identify thermal anomalies from satellite data.",
    icon: ScanSearch,
    isLast: false,
  },
  {
    step: "02",
    title: "UNDERSTAND DEEPLY",
    desc: "Combine geospatial, industrial and historical context.",
    icon: Layers,
    isLast: false,
  },
  {
    step: "03",
    title: "CLASSIFY ACCURATELY",
    desc: "Distinguish between industrial fire, flare, crop burn, etc.",
    icon: Network,
    isLast: false,
  },
  {
    step: "04",
    title: "ENABLE ACTION",
    desc: "Real-time alerts to authorities and stakeholders.",
    icon: Bell,
    isLast: true,
  },
];

export function SolutionContent() {
  const purposeVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = purposeVideoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.play().catch(() => {});

    // IntersectionObserver ensures video plays whenever scrolled into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full flex flex-col bg-[#030608] text-[#F2F2EF]">
      {/* ========================================================================= */}
      {/* PART 1: WHY SANKET / BECAUSE A HOTSPOT IS JUST THE BEGINNING              */}
      {/* ========================================================================= */}
      <section className="relative w-full lg:h-[540px] xl:h-[550px] bg-[#030608] border-t border-zinc-900/80 flex items-center overflow-hidden pt-[38px] pb-[38px] select-none">
        {/* Subtle Near-black / Deep Green-Black Ambient Tint */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[380px] bg-[radial-gradient(ellipse_at_center,rgba(25,211,197,0.04),transparent_70%)] pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#030608] to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#030608] to-transparent pointer-events-none" />
        </div>

        {/* Content Container: Three-Column Balance (31% / 42% / 27%) */}
        <div className="relative z-10 w-full max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-18 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-3 xl:gap-6">
          {/* COLUMN 1: Left Copy (~31%) */}
          <div className="w-full lg:w-[31%] xl:w-[31%] max-w-[480px] flex flex-col items-start select-none">
            {/* Eyebrow */}
            <div className="font-mono text-[11px] sm:text-[11.5px] tracking-[0.28em] text-[#F05A36] uppercase mb-3 flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#F05A36]" />
              <span>WHY SANKET</span>
            </div>

            {/* Headline: 46–48px desktop, tight line-height ~1.0 */}
            <h2 className="text-[36px] sm:text-[40px] lg:text-[46px] xl:text-[48px] leading-[1.0] font-black tracking-[-0.035em]">
              <span className="block text-[#E8ECEC]">Because a</span>
              <span className="block text-[#E8ECEC]">hotspot is just</span>
              <span className="block text-[#F05A36]">the beginning.</span>
            </h2>

            {/* Paragraph: font-size ~16-17px, line-height ~1.55, max-w ~480px, gap ~26px */}
            <p className="mt-[26px] text-[#8D9393] text-[14.5px] sm:text-[15.5px] lg:text-[16px] xl:text-[16.5px] leading-[1.55] font-normal max-w-[460px]">
              A thermal signal alone cannot tell us what’s happening. SANKET adds context — land use, industrial activity, infrastructure, and historical patterns — to understand not just where a hotspot is, but what it means.
            </p>
          </div>

          {/* COLUMN 2: Center Visual (~42%) — 4 Floating GIS Layers */}
          <div className="w-full lg:w-[42%] xl:w-[42%] flex items-center justify-center relative select-none">
            <div className="relative w-[340px] sm:w-[390px] md:w-[420px] lg:w-[440px] xl:w-[460px] max-w-[460px] h-[310px] sm:h-[360px] md:h-[390px] lg:h-[420px] xl:h-[430px] max-h-[430px] flex items-center justify-center">
              {/* Subtle ambient illumination behind image */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(25,211,197,0.06),transparent_70%)] pointer-events-none" />

              {/* Exact Provided Reference Asset with Soft Vignette Mask */}
              <img
                src="/images/about/why-sanket-stack.jpg"
                alt="SANKET 4 Floating GIS Map Layers"
                className="w-full h-full object-contain pointer-events-none select-none"
                style={{
                  maskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, black 74%, transparent 100%)",
                  WebkitMaskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, black 74%, transparent 100%)",
                }}
              />
            </div>
          </div>

          {/* COLUMN 3: Right-Side Labels (~27%) — Vertically Aligned to Layers */}
          <div className="w-full lg:w-[27%] xl:w-[27%] flex flex-col justify-between h-auto lg:h-[420px] xl:h-[430px] gap-5 lg:gap-0 select-none py-1">
            {/* Label 1: Top Layer (Thermal Anomaly) */}
            <div className="group flex items-start gap-3">
              <div className="flex items-center pt-1.5 gap-1.5 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F05A36]" />
                <span className="w-5 sm:w-6 lg:w-7 xl:w-8 h-[1px] bg-gradient-to-r from-[#F05A36]/60 to-[#F05A36]/20" />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[11px] xl:text-[11.5px] font-bold tracking-[0.14em] text-[#E8ECEC] uppercase group-hover:text-white transition-colors">
                  THERMAL ANOMALY
                </span>
                <span className="font-mono text-[9px] xl:text-[9.5px] tracking-[0.12em] text-[#8D9393] uppercase mt-0.5">
                  (VIIRS / FIRMS)
                </span>
              </div>
            </div>

            {/* Label 2: Second Layer (Land Use & Industrial Context) */}
            <div className="group flex items-start gap-3">
              <div className="flex items-center pt-1.5 gap-1.5 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#19D3C5]" />
                <span className="w-5 sm:w-6 lg:w-7 xl:w-8 h-[1px] bg-gradient-to-r from-[#19D3C5]/60 to-[#19D3C5]/20" />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[11px] xl:text-[11.5px] font-bold tracking-[0.14em] text-[#E8ECEC] uppercase group-hover:text-white transition-colors leading-[1.35]">
                  LAND USE &<br className="hidden xl:inline" /> INDUSTRIAL CONTEXT
                </span>
                <span className="font-mono text-[9px] xl:text-[9.5px] tracking-[0.12em] text-[#8D9393] uppercase mt-0.5">
                  (OSM, GLOBAL DATABASES)
                </span>
              </div>
            </div>

            {/* Label 3: Third Layer (Historical Patterns) */}
            <div className="group flex items-start gap-3">
              <div className="flex items-center pt-1.5 gap-1.5 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#19D3C5]" />
                <span className="w-5 sm:w-6 lg:w-7 xl:w-8 h-[1px] bg-gradient-to-r from-[#19D3C5]/60 to-[#19D3C5]/20" />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[11px] xl:text-[11.5px] font-bold tracking-[0.14em] text-[#E8ECEC] uppercase group-hover:text-white transition-colors leading-[1.35]">
                  HISTORICAL<br className="hidden xl:inline" /> PATTERNS
                </span>
                <span className="font-mono text-[9px] xl:text-[9.5px] tracking-[0.12em] text-[#8D9393] uppercase mt-0.5">
                  (TIME-SERIES ANALYSIS)
                </span>
              </div>
            </div>

            {/* Label 4: Bottom Layer (Real-World Insights) */}
            <div className="group flex items-start gap-3">
              <div className="flex items-center pt-1.5 gap-1.5 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#19D3C5]" />
                <span className="w-5 sm:w-6 lg:w-7 xl:w-8 h-[1px] bg-gradient-to-r from-[#19D3C5]/60 to-[#19D3C5]/20" />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[11px] xl:text-[11.5px] font-bold tracking-[0.14em] text-[#E8ECEC] uppercase group-hover:text-white transition-colors leading-[1.35]">
                  REAL-WORLD<br className="hidden xl:inline" /> INSIGHTS
                </span>
                <span className="font-mono text-[9px] xl:text-[9.5px] tracking-[0.12em] text-[#8D9393] uppercase mt-0.5">
                  (CLASSIFICATION & EXPLAINABILITY)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* PART 2: OUR PURPOSE SECTION                                               */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-[600px] lg:h-[680px] bg-[#040608] border-t border-zinc-900/80 flex items-center overflow-hidden py-16 lg:py-0">
        {/* Real Video Element (z-index: 0) */}
        <video
          ref={purposeVideoRef}
          src="/videos/purpose-refinery.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        {/* Subtle Dark Overlay (z-index: 1) */}
        <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
          {/* Overall subtle darkening overlay */}
          <div className="absolute inset-0 bg-[#040608]/30 pointer-events-none" />

          {/* Left readability gradient: soft black wash behind the left headline & paragraph */}
          <div className="absolute inset-y-0 left-0 w-full sm:w-[55%] lg:w-[48%] bg-gradient-to-r from-[#040608]/80 via-[#040608]/50 to-transparent pointer-events-none" />

          {/* Very mild darkening behind the 4-step flow */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-[58%] bg-gradient-to-l from-[#040608]/40 via-[#040608]/15 to-transparent pointer-events-none" />

          {/* Subtle top & bottom edge blend into the page */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#040608] to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#040608] to-transparent pointer-events-none" />
        </div>

        {/* Content Container (z-index: 2) */}
        <div className="relative z-[2] w-full max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* LEFT: Purpose Headline & Body (~34-38%) */}
          <div className="w-full lg:w-[36%] xl:w-[35%] max-w-[500px] flex flex-col items-start">
            {/* Eyebrow */}
            <div className="font-mono text-[11px] sm:text-[12px] tracking-[0.28em] text-[#F05A36] uppercase mb-4 sm:mb-5 flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#F05A36]" />
              <span>OUR PURPOSE</span>
            </div>

            {/* Headline */}
            <h2 className="text-[40px] sm:text-[48px] lg:text-[54px] xl:text-[62px] leading-[1.03] font-black tracking-[-0.035em]">
              <span className="block text-[#E8ECEC]">Technology</span>
              <span className="block text-[#E8ECEC]">for a</span>
              <span className="block text-[#F05A36]">safer</span>
              <span className="block text-[#F05A36]">tomorrow.</span>
            </h2>

            {/* Paragraph */}
            <p className="mt-5 sm:mt-6 text-[#8D9393] text-[13.5px] sm:text-[14.5px] lg:text-[15px] leading-[1.65] font-normal max-w-[440px]">
              We believe satellite data can do more than just show hotspots — it can create real-world impact. SANKET bridges the gap between space-borne data and ground action, enabling faster decisions, safer industries, and resilient communities.
            </p>
          </div>

          {/* RIGHT: 4-Step Horizontal Intelligence Flow (~62-66%) */}
          <div className="w-full lg:w-[64%] xl:w-[65%] relative">
            {/* Flow Connecting Line (Desktop) */}
            <div className="absolute top-[34px] left-[34px] right-[34px] h-[1px] bg-gradient-to-r from-[#19D3C5]/30 via-[#19D3C5]/40 to-[#F05A36]/40 pointer-events-none hidden lg:block z-0" />

            {/* 4 Steps Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 xl:gap-6 relative z-10">
              {PURPOSE_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.step}
                    className="group relative flex flex-col items-start select-none"
                  >
                    {/* Mobile vertical connector */}
                    {idx < PURPOSE_STEPS.length - 1 && (
                      <div className="lg:hidden absolute left-[33px] top-[68px] bottom-[-32px] w-[1px] bg-zinc-800/80 pointer-events-none" />
                    )}

                    {/* Circular Node (~68px) */}
                    <div
                      className={`w-[68px] h-[68px] rounded-full flex items-center justify-center bg-[#070b0e] transition-all duration-300 ease-out cursor-default ${
                        step.isLast
                          ? "border border-[#F05A36]/50 group-hover:border-[#F05A36] group-hover:shadow-[0_0_16px_rgba(240,90,54,0.25)]"
                          : "border border-[#19D3C5]/35 group-hover:border-[#19D3C5]/85 group-hover:shadow-[0_0_16px_rgba(25,211,197,0.2)]"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 transition-all duration-300 ease-out ${
                          step.isLast
                            ? "text-[#F05A36] group-hover:drop-shadow-[0_0_8px_rgba(240,90,54,0.6)]"
                            : "text-[#19D3C5] group-hover:drop-shadow-[0_0_8px_rgba(25,211,197,0.5)]"
                        }`}
                      />
                    </div>

                    {/* Step Meta / Copy */}
                    <div className="mt-5 flex flex-col items-start">
                      <span className="font-mono text-[9.5px] tracking-[0.2em] text-[#636A6A] mb-1 font-medium">
                        STEP {step.step}
                      </span>
                      <h3
                        className={`font-mono text-[11.5px] xl:text-[12px] font-bold tracking-[0.14em] uppercase transition-colors duration-200 ${
                          step.isLast
                            ? "text-[#E8ECEC] group-hover:text-[#F05A36]"
                            : "text-[#E8ECEC] group-hover:text-white"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[12px] xl:text-[12.5px] text-[#8D9393] leading-[1.55] max-w-[200px] lg:max-w-[170px]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SolutionContent;
