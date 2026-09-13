// Editorial Earth Observation — the homepage is a pinned presentation of one signal becoming intelligence.
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart2, BarChart3, Bell, BrainCircuit, CheckCircle2, CircleHelp, Crosshair, Database, EyeOff, Factory, FileSpreadsheet, Flame, History, Layers3, LayoutDashboard, Leaf, MapPinned, Pickaxe, Play, Satellite, ScanLine, ShieldAlert, ShieldCheck, SlidersHorizontal, Target, TreePine, TrendingUp, Users, Wind, X, Zap } from "lucide-react";
import React, { cloneElement, Fragment, isValidElement, useEffect, useMemo, useRef, useState } from "react";
import { Navbar } from "../components/Navbar";
import { ThermosLogo } from "../components/ThermosLogo";
import { SolutionContent } from "@/components/solution/SolutionContent";
import { AboutContent } from "@/components/about/AboutContent";
const sceneCount = 5;
const easeCurve = [0.16, 1, 0.3, 1] as const;
const exitEase = [0.7, 0, 0.84, 0] as const;

const sceneVariants: Variants = {
  initial: { opacity: 0, scale: 1.012 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: easeCurve } },
  exit: { opacity: 0, scale: 0.992, transition: { duration: 0.28, ease: exitEase } }
};

const headingVariants: Variants = {
  initial: { opacity: 0, y: 32, filter: "blur(5px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: easeCurve,
      delay: 0.12,
    },
  },
  exit: {
    opacity: 0,
    y: -18,
    filter: "blur(3px)",
    transition: {
      duration: 0.22,
    },
  },
};

const subtitleVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeCurve,
      delay: 0.24,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
    },
  },
};

const eyebrowVariants: Variants = {
  initial: { opacity: 0, y: 12, letterSpacing: "0.22em" },
  animate: {
    opacity: 1,
    y: 0,
    letterSpacing: "0.14em",
    transition: {
      duration: 0.5,
      ease: easeCurve,
      delay: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.18,
    },
  },
};

const textLineVariants: Variants = {
  initial: { opacity: 0, y: 22, filter: "blur(4px)" },
  animate: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.62,
      ease: easeCurve,
      delay,
    },
  }),
  exit: {
    opacity: 0,
    y: -12,
    filter: "blur(2px)",
    transition: { duration: 0.2 },
  },
};

import { MagneticText as ZoomText } from "../components/MagneticProximity";


const staggerItemVariants: Variants = {
  initial: { opacity: 0, y: 16, filter: "blur(3px)", scale: 0.96 },
  animate: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: 0.52,
      ease: easeCurve,
      delay: 0.26 + index * 0.06,
    },
  }),
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } },
};

const cornerBadgeVariants: Variants = {
  initial: { opacity: 0, scale: 0.88 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, delay: 0.4, ease: easeCurve },
  },
  exit: { opacity: 0, scale: 0.92, transition: { duration: 0.18 } },
};

const heroStatsVariants: Variants = {
  initial: { opacity: 0, y: 18, scale: 0.95 },
  animate: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: easeCurve,
      delay: 0.38 + custom * 0.09,
    },
  }),
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <motion.div
      className={`story-eyebrow ${dark ? "story-eyebrow--dark" : ""}`}
      variants={eyebrowVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ cursor: "default" }}
    >
      <span className="eyebrow-rule" />
      <span className="story-eyebrow__text">
        <ZoomText size="body">{children}</ZoomText>
      </span>
    </motion.div>
  );
}

function SceneShell({ index, children, className = "", id }: { index: number; children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`story-scene ${className}`}>
      {children}
    </section>
  );
}

interface SourceCardItem {
  id: string;
  title: string;
  desc: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive?: boolean;
}

const PROBLEM_SOURCE_CARDS: SourceCardItem[] = [
  {
    id: "industrial",
    title: "INDUSTRIAL ACTIVITY",
    desc: "Factories, plants and industrial zones",
    image: "/images/problem/industrial.jpg",
    icon: Factory,
    isActive: true,
  },
  {
    id: "gas-flare",
    title: "GAS FLARE",
    desc: "Energy production and flaring activity",
    image: "/images/problem/gas-flare.jpg",
    icon: Flame,
  },
  {
    id: "crop-burning",
    title: "CROP BURNING",
    desc: "Agricultural residue burning",
    image: "/images/problem/crop-burning.jpg",
    icon: Leaf,
  },
  {
    id: "wildfire",
    title: "WILDFIRE",
    desc: "Forest and vegetation fires",
    image: "/images/problem/wildfire.jpg",
    icon: TreePine,
  },
  {
    id: "mining",
    title: "MINING ACTIVITY",
    desc: "Surface mining and heavy machinery",
    image: "/images/problem/mining.jpg",
    icon: Pickaxe,
  },
  {
    id: "persistent-heat",
    title: "PERSISTENT HEAT",
    desc: "Continuous heat sources in urban/industrial areas",
    image: "/images/problem/persistent-heat.jpg",
    icon: Factory,
  },
];

function SceneProblem() {
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
  const activeCardIndex = hoveredCardIndex !== null ? hoveredCardIndex : 0;

  return (
    <SceneShell index={0} className="scene-problem" id="section-problem">
      <div className="relative w-full min-h-screen flex flex-col pt-[74px] pb-6 bg-[#040807] overflow-hidden">
        {/* TOP CONTENT AREA */}
        <div className="relative w-full flex-1 flex flex-col lg:flex-row">
          {/* Cinematic Background Video Plate occupying the right ~58–60% */}
          <div className="absolute top-0 right-0 h-full w-full lg:w-[60%] pointer-events-none overflow-hidden z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/images/problem/refinery-hero.jpg"
              className="w-full h-full object-cover object-[center_30%] filter brightness-[0.74] contrast-[1.08] saturate-[0.88]"
            >
              <source src="/videos/problem-chimney.mp4" type="video/mp4" />
              <source src="/videos/Untitled%20design%20(1).mp4" type="video/mp4" />
              <source src="/videos/problem-refinery.mp4" type="video/mp4" />
              <source src="/videos/ground.mp4" type="video/mp4" />
            </video>

            {/* Soft gradient mask on the left of the video bleeding into dark section background */}
            <div
              className="absolute inset-y-0 left-0 w-[55%] pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(4,8,7,1) 0%, rgba(4,8,7,0.95) 12%, rgba(4,8,7,0.75) 28%, rgba(4,8,7,0.30) 48%, rgba(4,8,7,0.05) 70%, rgba(4,8,7,0) 100%)",
              }}
            />

            {/* Top dark vignette */}
            <div className="absolute inset-x-0 top-0 h-[15%] bg-gradient-to-b from-[#040807] via-[#040807]/60 to-transparent pointer-events-none" />

            {/* Bottom dark vignette */}
            <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#040807] via-[#040807]/90 to-transparent pointer-events-none" />

            {/* Right edge subtle vignette */}
            <div className="absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-[#040807]/60 to-transparent pointer-events-none" />
          </div>

          {/* Reticle + Telemetry HUD */}
          {/* 1. Tracking rectangle centered on hot chimney tip (center 73.4vw, top ~16.5vh) */}
          <div className="absolute top-[15.2%] left-[72.4%] z-20 pointer-events-none select-none hidden lg:block">
            <div className="relative w-10 h-13 border border-[#EF2D2D]/90 shrink-0">
              {/* Corner ticks */}
              <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#EF2D2D]" />
              <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-[#EF2D2D]" />
              <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-[#EF2D2D]" />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#EF2D2D]" />
            </div>

            {/* Thin horizontal red connector line: tracking rectangle -> HUD panel */}
            <div className="absolute top-1/2 left-full w-[3.5vw] h-[1px] bg-[#EF2D2D]/70" />
          </div>

          {/* 2. Compact Telemetry HUD Panel in clean dark area beside chimney (left ~78vw, top ~18vh) */}
          <div className="absolute top-[17.8%] left-[78vw] z-20 pointer-events-none select-none hidden lg:block border border-[#EF2D2D]/60 bg-[#030807]/85 backdrop-blur-md px-3 py-2.5 font-mono text-[8.5px] w-[238px] shadow-2xl">
            {/* Header */}
            <div className="flex items-center gap-1.5 text-[#FF6A00] font-bold tracking-wider text-[9px] pb-1 border-b border-[#EF2D2D]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-pulse" />
              <span>THERMAL ANOMALY DETECTED</span>
            </div>
            {/* Rows */}
            <div className="space-y-0.5 pt-1 text-[9px]">
              <div className="flex justify-between items-center">
                <span className="text-[#8D9393]">LAT</span>
                <span className="font-semibold text-[#F2F2EF]">26.8462° N</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#8D9393]">LON</span>
                <span className="font-semibold text-[#F2F2EF]">88.9462° E</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#8D9393]">BRIGHTNESS</span>
                <span className="font-semibold text-[#F2F2EF]">312.4 K</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#8D9393]">CONFIDENCE</span>
                <span className="font-semibold text-[#F2F2EF]">87%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#8D9393]">SOURCE</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-2 bg-[#EF2D2D] rounded-[1px] inline-block" />
                  <span className="font-semibold text-[#F2F2EF]">VIIRS (NPP)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Edge Technical Message */}
          <div className="absolute right-6 top-[50%] -translate-y-1/2 z-20 hidden 2xl:flex flex-col items-start pointer-events-none select-none font-mono">
            <div className="text-left text-[9.5px] tracking-[0.25em] leading-[1.65] text-[#8D9393] uppercase">
              <div>SAME</div>
              <div>SIGNAL.</div>
              <div className="mt-1">DIFFERENT</div>
              <div>STORIES.</div>
            </div>
            <div className="w-10 h-[1px] bg-[#8D9393]/40 mt-2" />
          </div>

          {/* Subtle green atmospheric haze (Hero area only) */}
          <div className="absolute inset-0 h-[72vh] bg-[radial-gradient(ellipse_at_70%_35%,rgba(16,185,129,0.04)_0%,transparent_65%)] pointer-events-none z-0" />

          {/* Left ~38%: Problem statement content */}
          <div className="relative z-10 w-full lg:w-[38vw] flex flex-col justify-center text-left px-4 sm:px-8 lg:pl-12 lg:pr-4 pb-4">
            {/* Red vertical hairline dropping down from 01 */}
            <div className="absolute left-4 sm:left-8 lg:left-12 top-0 lg:top-4 w-[1.5px] h-24 bg-gradient-to-b from-[#FF6A00] to-transparent pointer-events-none hidden lg:block" />

            {/* 01 ─── PROBLEM STATEMENT */}
            <motion.div
              className="flex items-center gap-3 text-[11px] font-mono tracking-[0.2em] text-[#8D9393] mb-[26px] uppercase lg:pl-6"
              variants={eyebrowVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <span className="text-[#FF6A00] font-bold">01</span>
              <span className="w-8 h-[1px] bg-[#FF6A00] inline-block" />
              <span className="tracking-[0.25em] text-[#8D9393]">PROBLEM STATEMENT</span>
            </motion.div>

            {/* Editorial Headline */}
            <motion.h1
              className="font-sans font-black tracking-[-0.04em] uppercase text-left text-[#F2F2EF] lg:pl-6"
              variants={headingVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <div className="text-[clamp(42px,5.5vw,58px)] lg:text-[clamp(58px,4.1vw,76px)] leading-[0.94]">
                WE CAN
              </div>
              <div className="text-[clamp(38px,5vw,54px)] lg:text-[clamp(54px,3.8vw,70px)] leading-[0.94] whitespace-nowrap">
                DETECT THE{" "}
                <span className="bg-gradient-to-r from-[#FF6A00] to-[#EF2D2D] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(255,106,0,0.35)]">
                  HEAT.
                </span>
              </div>
              <div className="text-[#8D9393] font-medium mt-[30px] text-[clamp(26px,3.6vw,34px)] lg:text-[clamp(32px,2.5vw,44px)] tracking-tight whitespace-nowrap leading-[1.08]">
                BUT DO WE KNOW
              </div>
              <div className="text-[#00D5AE] font-black text-[clamp(28px,3.8vw,36px)] lg:text-[clamp(34px,2.7vw,48px)] tracking-tight leading-[1.08] mt-1">
                WHAT IT IS?
              </div>
            </motion.h1>

            {/* Supporting Copy with vertical teal line */}
            <motion.div
              className="mt-[36px] max-w-[520px] border-l-2 border-[#00D5AE] pl-4 py-0.5 lg:ml-6"
              variants={subtitleVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <p className="text-[13px] xl:text-[14px] leading-relaxed text-[#8D9393] font-normal">
                &ldquo;Satellite systems such as FIRMS detect thermal anomalies
                across the planet, but a hotspot alone does not explain
                its source, context, or risk.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom: 6 Equal Visual Source Cards & Micro Copy */}
        <div className="w-full px-4 sm:px-8 lg:px-12 mt-auto pb-4 z-20 shrink-0">
          <div 
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4 w-full lg:px-[1.5vw] max-w-[95vw] mx-auto"
            onMouseLeave={() => setHoveredCardIndex(null)}
          >
            {PROBLEM_SOURCE_CARDS.map((card, index) => {
              const Icon = card.icon;
              const isActive = index === activeCardIndex;
              return (
                <div
                  key={card.id}
                  onMouseEnter={() => setHoveredCardIndex(index)}
                  className={`group relative flex flex-col bg-[#07100e] transition-[border-color,box-shadow] duration-200 ease-out rounded-[4px] overflow-hidden h-[160px] lg:h-[165px] ${
                    isActive
                      ? "border border-[#FF6A00] shadow-[0_0_15px_rgba(255,106,0,0.15)]"
                      : "border border-[rgba(120,145,140,0.28)]"
                  }`}
                >
                  {/* Photo Header ~48% */}
                  <div className="relative h-[48%] w-full overflow-hidden bg-black shrink-0">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover scale-100 group-hover:scale-[1.025] filter grayscale saturate-[0.15] brightness-[0.62] contrast-[1.05] group-hover:grayscale-0 group-hover:saturate-100 group-hover:brightness-[0.9] group-hover:contrast-[1.05] transition-[filter,transform] duration-[350ms] ease-out motion-reduce:transition-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07100e] via-transparent to-black/20 pointer-events-none" />
                  </div>

                  {/* Card Body */}
                  <div className="p-3 lg:p-4 flex items-start gap-3 flex-1 bg-[#07100e]">
                    {/* Left Icon + telemetry dots */}
                    <div className="flex flex-col items-center justify-between self-stretch shrink-0">
                      <Icon className={`w-4 h-4 lg:w-5 lg:h-5 transition-colors duration-200 ${isActive ? "text-[#F2F2EF]" : "text-[#8D9393]"}`} />
                      <div className={`text-[8.5px] font-mono tracking-tighter mt-auto transition-colors duration-200 ${isActive ? "text-[#FF6A00]" : "text-[#8D9393]"}`}>
                        <span>⚲ --</span>
                      </div>
                    </div>

                    {/* Right text */}
                    <div className="min-w-0 flex-1 flex flex-col">
                      <h4 className="text-[10px] sm:text-[11px] lg:text-[11.5px] font-bold tracking-wider uppercase text-[#F2F2EF] truncate">
                        {card.title}
                      </h4>
                      <p className="text-[9.5px] lg:text-[10.5px] text-[#8D9393] leading-[1.3] mt-1 line-clamp-2">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Micro Copy */}
          <div className="flex items-center justify-between text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.2em] text-[#8D9393] uppercase pt-2.5 pb-0.5 mt-2 border-t border-[#1a2e28]">
            <div className="flex items-center gap-2">
              <span>D A T A &nbsp;·&nbsp; C O N T E X T &nbsp;·&nbsp; A &nbsp;S A F E R &nbsp;T O M O R R O W</span>
              <span className="w-8 h-[1px] bg-[#8D9393]/40 inline-block" />
            </div>
            <div className="flex items-center gap-2">
              <span>M O R E &nbsp;T H A N &nbsp;P I X E L S .</span>
              <span className="w-8 h-[2px] bg-[#00D5AE] inline-block" />
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}

function SceneUnknown() {
  return (
    <SceneShell index={1} className="scene-unknown" id="section-gap">
      <div style={{ position: 'relative', width: '100%', minHeight: '100vh', height: '100vh', overflow: 'hidden', background: '#020608' }}>

        {/* ── CINEMATIC BACKGROUND ── */}
        <img
          src="/images/gap-reference.png"
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            display: 'block',
          }}
        />
        {/* Subtle left-side readability gradient */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(90deg, rgba(2,6,8,0.72) 0%, rgba(2,6,8,0.38) 28%, rgba(2,6,8,0.06) 52%, transparent 70%)',
        }} />
        {/* Subtle bottom vignette */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(0deg, rgba(2,6,8,0.55) 0%, transparent 22%)',
        }} />

        {/* ── LEFT EDITORIAL CONTENT ── */}
        <div style={{
          position: 'absolute', top: '19vh', left: 'clamp(28px, 5vw, 80px)',
          zIndex: 10, maxWidth: 520,
        }}>
          {/* Section marker */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28,
            fontFamily: 'var(--font-mono, monospace)', fontSize: 12,
            letterSpacing: '0.22em', textTransform: 'uppercase',
          }}>
            <span style={{ color: '#E85D3A', fontWeight: 600 }}>02</span>
            <span style={{ width: 32, height: 1.5, background: '#E85D3A', display: 'inline-block' }} />
            <span style={{ color: '#8D9393' }}>THE GAP</span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 'clamp(54px, 4.4vw, 78px)', fontWeight: 420,
            lineHeight: 0.98, margin: 0, letterSpacing: '-0.025em',
          }}>
            <span style={{ display: 'block', color: '#F2F2EF' }}>A coordinate is</span>
            <span style={{ display: 'block' }}>
              <span style={{ color: '#F2F2EF' }}>not </span>
              <span style={{ color: '#19D3C5' }}>intelligence.</span>
            </span>
          </h1>

          {/* Description */}
          <p style={{
            marginTop: 26, color: '#8D9393', fontSize: 'clamp(15px, 1.1vw, 18px)',
            lineHeight: 1.72, maxWidth: 440, fontWeight: 370,
          }}>
            Satellites detect thermal anomalies,
            but a hotspot alone doesn't explain the cause,
            the context, or the risk on the ground.
          </p>

          {/* Divider */}
          <div style={{
            width: 36, height: 1, background: 'rgba(255,255,255,0.12)',
            margin: '26px 0',
          }} />

          {/* Tagline */}
          <div style={{
            fontFamily: 'var(--font-mono, monospace)', fontSize: 11,
            letterSpacing: '0.38em', color: '#636A6A',
            lineHeight: 1.9, textTransform: 'uppercase',
          }}>
            <div>SAME SIGNAL.</div>
            <div>DIFFERENT REALITIES.</div>
          </div>
        </div>

        {/* ── SATELLITE DETECTION ANNOTATION ── */}
        <div style={{
          position: 'absolute', top: '14vh', left: '32%',
          zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        }}>
          {/* Label */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: 'var(--font-mono, monospace)', fontSize: 11,
            letterSpacing: '0.18em', color: '#D0D4D4',
            textTransform: 'uppercase',
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              border: '1.5px solid rgba(25,211,197,0.6)',
              display: 'inline-block',
            }} />
            SATELLITE DETECTION
          </div>
          <div style={{
            fontFamily: 'var(--font-mono, monospace)', fontSize: 10.5,
            color: '#636A6A', marginTop: 6, lineHeight: 1.65,
            letterSpacing: '0.06em', paddingLeft: 16,
          }}>
            <div>Captures thermal anomalies</div>
            <div>from space (VIIRS / FIRMS)</div>
          </div>
          {/* Connector line */}
          <div style={{
            width: 1, height: 48, background: 'linear-gradient(180deg, rgba(25,211,197,0.35) 0%, transparent 100%)',
            marginTop: 8, marginLeft: 4,
          }} />
        </div>

        {/* ── THERMAL ANOMALY PANEL ── */}
        <div style={{
          position: 'absolute', top: '28vh', right: 'clamp(60px, 10vw, 180px)',
          width: 'clamp(340px, 26vw, 430px)', zIndex: 10,
          background: 'rgba(8,14,18,0.78)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: 14, overflow: 'hidden',
          backdropFilter: 'blur(6px)',
        }}>
          {/* Panel header */}
          <div style={{
            padding: '14px 20px 12px',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            fontFamily: 'var(--font-mono, monospace)', fontSize: 10.5,
            letterSpacing: '0.2em', color: '#E85D3A',
            textTransform: 'uppercase', display: 'flex',
            alignItems: 'center', gap: 8,
          }}>
            <Flame size={13} strokeWidth={1.5} />
            THERMAL ANOMALY DETECTED
          </div>

          {/* Panel body */}
          <div style={{ display: 'flex', padding: '16px 20px 18px', gap: 16 }}>
            {/* Left: thermal crop */}
            <div style={{
              width: 120, height: 120, borderRadius: 8, overflow: 'hidden',
              flexShrink: 0, position: 'relative',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <img
                src="/images/gap-reference.png"
                alt=""
                style={{
                  width: '200%', height: '200%',
                  objectFit: 'cover', objectPosition: '60% 72%',
                  filter: 'brightness(1.1) contrast(1.05)',
                }}
              />
              {/* Crosshair overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Crosshair size={28} strokeWidth={0.8} color="rgba(232,93,58,0.7)" />
              </div>
            </div>

            {/* Right: telemetry */}
            <div style={{
              flex: 1, fontFamily: 'var(--font-mono, monospace)',
              display: 'flex', flexDirection: 'column', gap: 12,
            }}>
              {[
                { label: null, value: '28.6139° N', sub: '77.2090° E' },
                { label: 'BRIGHTNESS', value: '312.4 K', sub: null },
                { label: 'DETECTED ON', value: '2025-09-10', sub: null },
                { label: 'SOURCE', value: 'NASA FIRMS', sub: null },
              ].map((row, i) => (
                <div key={i}>
                  {row.label && (
                    <div style={{ fontSize: 8.5, letterSpacing: '0.18em', color: '#4A5252', marginBottom: 2 }}>
                      {row.label}
                    </div>
                  )}
                  <div style={{ fontSize: 13, color: '#E8ECEC', letterSpacing: '0.04em', fontWeight: 500 }}>
                    {row.value}
                  </div>
                  {row.sub && (
                    <div style={{ fontSize: 12.5, color: '#8D9393', letterSpacing: '0.04em', marginTop: 1 }}>
                      {row.sub}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── BOTTOM LEFT CAPTION ── */}
        <div style={{
          position: 'absolute', bottom: 'clamp(24px, 3.5vh, 44px)',
          left: 'clamp(28px, 5vw, 80px)', zIndex: 10,
        }}>
          <div style={{
            fontFamily: 'var(--font-mono, monospace)', fontSize: 10,
            letterSpacing: '0.24em', color: '#636A6A',
            textTransform: 'uppercase', lineHeight: 1.7,
          }}>
            <div>FROM DETECTION</div>
            <div>TO REAL-WORLD IMPACT</div>
          </div>
          <div style={{
            width: 28, height: 1, background: 'rgba(255,255,255,0.14)',
            marginTop: 8,
          }} />
        </div>

        {/* ── BOTTOM RIGHT CAPTION ── */}
        <div style={{
          position: 'absolute', bottom: 'clamp(24px, 3.5vh, 44px)',
          right: 'clamp(40px, 5vw, 80px)', zIndex: 10,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <span style={{
            fontFamily: 'var(--font-mono, monospace)', fontSize: 10,
            letterSpacing: '0.24em', color: '#636A6A',
            textTransform: 'uppercase',
          }}>TOWARDS A SAFER TOMORROW</span>
          <span style={{
            width: 48, height: 1, background: 'rgba(255,255,255,0.14)',
            display: 'inline-block',
          }} />
        </div>

      </div>
    </SceneShell>
  );
}

const APPROACH_CARDS = [
  {
    num: "01",
    title: "DATA INGESTION",
    subtitle: "Multiple satellite & geospatial sources",
    visual: "/images/approach/v_final_1.png",
    items: [
      { label: "NASA FIRMS (VIIRS)", icon: Satellite },
      { label: "Satellite Optical & SAR", icon: ScanLine },
      { label: "OpenStreetMap (OSM)", icon: MapPinned },
      { label: "Industrial Databases", icon: Database },
    ],
  },
  {
    num: "02",
    title: "PREPROCESSING",
    subtitle: "Clean, align and prepare data for analysis",
    visual: "/images/approach/v_final_2.png",
    items: [
      { label: "Noise Filtering", icon: SlidersHorizontal },
      { label: "Cloud Masking", icon: EyeOff },
      { label: "Geospatial Alignment", icon: Crosshair },
      { label: "Multi-source Fusion", icon: Layers3 },
    ],
  },
  {
    num: "03",
    title: "CONTEXT ENRICHMENT",
    subtitle: "Add real-world meaning",
    visual: "/images/approach/v_final_3.png",
    items: [
      { label: "Land Use & Land Cover", icon: TreePine },
      { label: "Industrial Infrastructure", icon: Factory },
      { label: "Population & Assets", icon: Users },
      { label: "Historical Patterns", icon: History },
    ],
  },
  {
    num: "04",
    title: "AI ANALYSIS",
    subtitle: "Classify and explain the thermal signal",
    visual: "/images/approach/v_final_4.png",
    items: [
      { label: "Fire Type Classification", icon: Flame },
      { label: "Confidence Scoring", icon: BarChart2 },
      { label: "Anomaly Explanation", icon: BrainCircuit },
      { label: "Time-series Analysis", icon: TrendingUp },
    ],
  },
  {
    num: "05",
    title: "INSIGHTS & ALERTS",
    subtitle: "Turn intelligence into action",
    visual: "/images/approach/v_final_5.png",
    items: [
      { label: "Real-time Alerts (SOS)", icon: Bell },
      { label: "Dashboard Visuals", icon: LayoutDashboard },
      { label: "Risk Assessment", icon: ShieldAlert },
      { label: "Report Generation", icon: FileSpreadsheet },
    ],
  },
  {
    num: "06",
    title: "IMPACT",
    subtitle: "Safer communities, faster response",
    visual: "/images/approach/v_final_6.png",
    items: [
      { label: "Faster Response", icon: Zap },
      { label: "Reduced Casualties", icon: CheckCircle2 },
      { label: "Environmental Safety", icon: Leaf },
      { label: "Informed Decision Making", icon: Target },
    ],
  },
];

function ScenePipeline() {
  return (
    <SceneShell index={3} className="scene-pipeline" id="section-approach">
      <div
        style={{
          position: "relative",
          width: "100%",
          minHeight: "100vh",
          height: "auto",
          background: "#020807",
          display: "flex",
          flexDirection: "column",
          padding: "72px 48px 36px 48px",
          overflow: "hidden",
          userSelect: "none",
          color: "#F2F2EF",
        }}
      >
        {/* Subtle teal glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "30%",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(45,212,191,0.04) 0%, transparent 70%)",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        />

        {/* Top thin separator line */}
        <div
          style={{
            position: "absolute",
            top: "40px",
            left: "48px",
            right: "48px",
            height: "1px",
            background: "linear-gradient(90deg, rgba(45,212,191,0.3) 0%, rgba(45,212,191,0.08) 40%, transparent 100%)",
          }}
        />

        {/* OUR APPROACH label */}
        <motion.div
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "#2dd4bf",
            marginBottom: "14px",
            cursor: "default",
          }}
        >
          <ZoomText size="body">OUR APPROACH</ZoomText>
        </motion.div>

        {/* Three-column layout */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "32px",
            width: "100%",
          }}
        >
          {/* Left — Headline ~34% */}
          <motion.div
            variants={headingVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
              flex: "0 0 auto",
            }}
          >
            <h1
              style={{
                fontSize: "clamp(26px, 2.3vw, 41px)",
                fontWeight: 450,
                lineHeight: 1.12,
                margin: 0,
                letterSpacing: "-0.5px",
                cursor: "default",
              }}
            >
              <div style={{ whiteSpace: "nowrap" }}>
                <ZoomText>Six layers of context.</ZoomText>
              </div>
              <div style={{ whiteSpace: "nowrap", color: "#2dd4bf" }}>
                <ZoomText>One explainable interface.</ZoomText>
              </div>
            </h1>
          </motion.div>

          {/* Center — Description ~42% */}
          <motion.div
            variants={subtitleVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
              flex: "0 0 42%",
              maxWidth: "42%",
              paddingTop: "6px",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.7,
                color: "rgba(242,242,239,0.6)",
                margin: 0,
                maxWidth: "460px",
                cursor: "default",
              }}
            >
              <ZoomText size="body">
                SANKET combines multi-source satellite data, geospatial context, and
                AI-driven analysis to detect, classify, and explain thermal anomalies —
                turning data into timely, actionable intelligence.
              </ZoomText>
            </p>
          </motion.div>

          {/* Right — Micro message ~24% */}
          <motion.div
            variants={subtitleVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
              flex: "0 0 auto",
              display: "flex",
              alignItems: "flex-start",
              gap: "16px",
              paddingTop: "6px",
              marginLeft: "auto",
            }}
          >
            {/* Vertical teal divider */}
            <div
              style={{
                width: "2px",
                height: "80px",
                background: "linear-gradient(180deg, #2dd4bf 0%, rgba(45,212,191,0.15) 100%)",
                borderRadius: "1px",
                flexShrink: 0,
              }}
            />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2px",
                cursor: "default",
              }}
            >
              {["DETECT", "UNDERSTAND", "ACT"].map((word, i) => (
                <span
                  key={word}
                  style={{
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "2.5px",
                    textTransform: "uppercase",
                    color: i === 2 ? "#2dd4bf" : "rgba(242,242,239,0.35)",
                    lineHeight: 1.8,
                  }}
                >
                  <ZoomText size="body">{word}</ZoomText>
                </span>
              ))}
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "rgba(242,242,239,0.55)",
                  lineHeight: 1.8,
                  marginTop: "4px",
                }}
              >
                <ZoomText size="body">FOR A SAFER INDIA</ZoomText>
              </span>
            </div>
          </motion.div>
        </div>

        {/* PART 2 — SIX PROCESS CARDS */}
        <motion.div
          variants={staggerItemVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            marginTop: "16px",
            gap: "8px",
          }}
        >
          {APPROACH_CARDS.map((card, index) => (
            <React.Fragment key={card.num}>
              {/* Process Card */}
              <div
                className="group"
                style={{
                  flex: "1 1 0%",
                  minWidth: 0,
                  height: "410px",
                  background: "#030c0a",
                  border: "1px solid rgba(45, 212, 191, 0.16)",
                  borderRadius: "14px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "16px 14px 14px 14px",
                  transition: "transform 220ms ease-out, border-color 220ms ease-out, box-shadow 220ms ease-out",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.borderColor = "rgba(45, 212, 191, 0.42)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(45, 212, 191, 0.16)";
                }}
              >
                {/* Card Top: Number, Title, Subtitle */}
                <div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "7px" }}>
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#2dd4bf",
                        flexShrink: 0,
                      }}
                    >
                      {card.num}
                    </span>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                        color: "#F2F2EF",
                        textTransform: "uppercase",
                      }}
                    >
                      <ZoomText size="body">{card.title}</ZoomText>
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: "10.5px",
                      lineHeight: "1.35",
                      color: "rgba(242,242,239,0.5)",
                      marginTop: "4px",
                    }}
                  >
                    <ZoomText size="body">{card.subtitle}</ZoomText>
                  </div>
                </div>

                {/* Card Center Visual */}
                <div
                  style={{
                    width: "100%",
                    height: "126px",
                    background: "#010504",
                    borderRadius: "8px",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "8px 0",
                    border: "1px solid rgba(45, 212, 191, 0.08)",
                  }}
                >
                  <img
                    src={card.visual}
                    alt={card.title}
                    className="transition-all duration-200 ease-out group-hover:contrast-[1.06] group-hover:brightness-[1.05]"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </div>

                {/* Card Bottom List */}
                <div
                  style={{
                    background: "rgba(4, 18, 14, 0.75)",
                    border: "1px solid rgba(45, 212, 191, 0.12)",
                    borderRadius: "10px",
                    padding: "9px 9px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  {card.items.map((item, idx) => {
                    const ItemIcon = item.icon;
                    return (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "7px",
                        }}
                      >
                        <ItemIcon
                          size={12}
                          strokeWidth={1.5}
                          style={{
                            color: "rgba(242, 242, 239, 0.75)",
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            fontSize: "10px",
                            color: "#d2d6d4",
                            fontWeight: 400,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          <ZoomText size="body">{item.label}</ZoomText>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Small teal right arrow between cards */}
              {index < APPROACH_CARDS.length - 1 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    padding: "0 2px",
                  }}
                >
                  <svg
                    width="15"
                    height="10"
                    viewBox="0 0 16 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ opacity: 0.7 }}
                  >
                    <path
                      d="M1 5H14M14 5L10 1M14 5L10 9"
                      stroke="#2dd4bf"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* PART 3 — BOTTOM IMPACT STRIP */}
        <motion.div
          variants={staggerItemVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{
            width: "100%",
            minHeight: "116px",
            background: "#030a08",
            border: "1px solid rgba(45, 212, 191, 0.2)",
            borderRadius: "13px",
            padding: "16px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "24px",
            gap: "14px",
          }}
        >
          {/* 4 Impact Metrics */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flex: 1,
              justifyContent: "space-between",
              gap: "14px",
            }}
          >
            {/* Metric 1 */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "1px solid rgba(45, 212, 191, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#2dd4bf",
                  flexShrink: 0,
                }}
              >
                <ShieldCheck size={19} strokeWidth={1.6} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#F2F2EF",
                    textTransform: "uppercase",
                  }}
                >
                  <span style={{ color: "#2dd4bf", fontFamily: "monospace", marginRight: "4px" }}>01 /</span>
                  <ZoomText size="body">EARLY DETECTION</ZoomText>
                </div>
                <div
                  style={{
                    fontSize: "11.5px",
                    color: "rgba(242, 242, 239, 0.55)",
                    marginTop: "2px",
                  }}
                >
                  <ZoomText size="body">Hours to minutes</ZoomText>
                </div>
              </div>
            </div>

            {/* Vertical divider */}
            <div
              style={{
                width: "1px",
                height: "34px",
                background: "rgba(45, 212, 191, 0.15)",
                flexShrink: 0,
              }}
            />

            {/* Metric 2 */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "1px solid rgba(45, 212, 191, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#2dd4bf",
                  flexShrink: 0,
                }}
              >
                <Users size={19} strokeWidth={1.6} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#F2F2EF",
                    textTransform: "uppercase",
                  }}
                >
                  <span style={{ color: "#2dd4bf", fontFamily: "monospace", marginRight: "4px" }}>02 /</span>
                  <ZoomText size="body">SAFER COMMUNITIES</ZoomText>
                </div>
                <div
                  style={{
                    fontSize: "11.5px",
                    color: "rgba(242, 242, 239, 0.55)",
                    marginTop: "2px",
                  }}
                >
                  <ZoomText size="body">Reduced risk & loss</ZoomText>
                </div>
              </div>
            </div>

            {/* Vertical divider */}
            <div
              style={{
                width: "1px",
                height: "34px",
                background: "rgba(45, 212, 191, 0.15)",
                flexShrink: 0,
              }}
            />

            {/* Metric 3 */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "1px solid rgba(45, 212, 191, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#2dd4bf",
                  flexShrink: 0,
                }}
              >
                <Leaf size={19} strokeWidth={1.6} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#F2F2EF",
                    textTransform: "uppercase",
                  }}
                >
                  <span style={{ color: "#2dd4bf", fontFamily: "monospace", marginRight: "4px" }}>03 /</span>
                  <ZoomText size="body">CLEANER ENVIRONMENT</ZoomText>
                </div>
                <div
                  style={{
                    fontSize: "11.5px",
                    color: "rgba(242, 242, 239, 0.55)",
                    marginTop: "2px",
                  }}
                >
                  <ZoomText size="body">Less uncontrolled fires</ZoomText>
                </div>
              </div>
            </div>

            {/* Vertical divider */}
            <div
              style={{
                width: "1px",
                height: "34px",
                background: "rgba(45, 212, 191, 0.15)",
                flexShrink: 0,
              }}
            />

            {/* Metric 4 */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "1px solid rgba(45, 212, 191, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#2dd4bf",
                  flexShrink: 0,
                }}
              >
                <BarChart3 size={19} strokeWidth={1.6} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#F2F2EF",
                    textTransform: "uppercase",
                  }}
                >
                  <span style={{ color: "#2dd4bf", fontFamily: "monospace", marginRight: "4px" }}>04 /</span>
                  <ZoomText size="body">DATA-DRIVEN GOVERNANCE</ZoomText>
                </div>
                <div
                  style={{
                    fontSize: "11.5px",
                    color: "rgba(242, 242, 239, 0.55)",
                    marginTop: "2px",
                  }}
                >
                  <ZoomText size="body">Better decisions</ZoomText>
                </div>
              </div>
            </div>
          </div>

          {/* Thin vertical teal divider */}
          <div
            style={{
              width: "1px",
              height: "48px",
              background: "#2dd4bf",
              opacity: 0.45,
              margin: "0 12px",
              flexShrink: 0,
            }}
          />

          {/* Far Right message */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2px",
              flexShrink: 0,
              fontFamily: "monospace",
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              lineHeight: 1.6,
            }}
          >
            <span style={{ color: "rgba(242, 242, 239, 0.4)" }}>
              <ZoomText size="body">SAME SIGNAL.</ZoomText>
            </span>
            <span style={{ color: "rgba(242, 242, 239, 0.4)" }}>
              <ZoomText size="body">DIFFERENT REALITIES.</ZoomText>
            </span>
            <span style={{ color: "#F2F2EF", fontWeight: 600 }}>
              <ZoomText size="body">A SAFER TOMORROW.</ZoomText>
            </span>
          </div>
        </motion.div>

        {/* BOTTOM MICROCOPY */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            marginTop: "18px",
            paddingBottom: "0",
            fontFamily: "monospace",
            fontSize: "9.5px",
            letterSpacing: "0.22em",
            color: "rgba(242, 242, 239, 0.38)",
            textTransform: "uppercase",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <ZoomText size="body">SANKET — FROM SPACE TO SAFETY</ZoomText>
            <span
              style={{
                display: "inline-block",
                width: "28px",
                height: "1px",
                background: "#2dd4bf",
                opacity: 0.45,
              }}
            />
          </div>
          <div>
            <ZoomText size="body">PEOPLE | PLANET | PREVENTION</ZoomText>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}

interface HomeProps {
  cinematicOffset?: number;
  handoffProgress?: number;
}

export default function Home({
  cinematicOffset = 0,
  handoffProgress = 1,
}: HomeProps = {}) {
  const [scene, setScene] = useState(0);
  const problemRef = useRef<HTMLDivElement>(null);
  const gapRef = useRef<HTMLDivElement>(null);
  const solutionRef = useRef<HTMLDivElement>(null);
  const approachRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  const scrollToScene = (next: number) => {
    const H = typeof window !== "undefined" ? window.innerHeight : 1000;
    const sectionRefs: Record<number, React.RefObject<HTMLDivElement | null>> = {
      0: problemRef,
      1: gapRef,
      2: solutionRef,
      3: approachRef,
      4: aboutRef,
    };
    const targetEl = sectionRefs[next]?.current;

    let targetY = 0;
    if (targetEl) {
      targetY = window.scrollY + targetEl.getBoundingClientRect().top;
    } else {
      if (next === 0) targetY = cinematicOffset;
      else if (next === 1) targetY = cinematicOffset + H;
      else if (next === 2) targetY = cinematicOffset + 2 * H;
      else if (next === 3) targetY = cinematicOffset + 3 * H;
      else if (next === 4) targetY = cinematicOffset + 4 * H;
    }

    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const H = window.innerHeight || 1000;

      // If user is still in the globe sequence (before Problem Statement)
      if (cinematicOffset > 0 && scrollY < cinematicOffset - 80) {
        setScene(0);
        return;
      }

      const getTop = (el: HTMLElement | null, fallback: number) => {
        if (!el) return fallback;
        return window.scrollY + el.getBoundingClientRect().top;
      };

      const gapTop = getTop(gapRef.current, cinematicOffset + H);
      const solutionTop = getTop(solutionRef.current, cinematicOffset + 2 * H);
      const approachTop = getTop(approachRef.current, cinematicOffset + 3 * H);
      const aboutTop = getTop(aboutRef.current, cinematicOffset + 4 * H);

      const triggerY = scrollY + H * 0.38;

      let currentScene = 0;
      if (triggerY >= aboutTop) {
        currentScene = 4;
      } else if (triggerY >= approachTop) {
        currentScene = 3;
      } else if (triggerY >= solutionTop) {
        currentScene = 2;
      } else if (triggerY >= gapTop) {
        currentScene = 1;
      } else {
        currentScene = 0;
      }

      setScene((prev) => (prev !== currentScene ? currentScene : prev));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const searchParams = new URLSearchParams(window.location.search);
    const sceneParam = searchParams.get("scene") || searchParams.get("slide");
    if (sceneParam !== null) {
      const target = parseInt(sceneParam, 10);
      if (!isNaN(target) && target >= 0 && target < sceneCount) {
        setTimeout(() => {
          scrollToScene(target);
        }, 300);
      }
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, [cinematicOffset]);

  const lightNav = false;
  const goToDashboard = () => {
    if (typeof window !== "undefined") {
      window.location.href = "/intelligence";
    }
  };

  const isIntegrated = cinematicOffset > 0;
  const isVisible = !isIntegrated || handoffProgress >= 0.78;
  const handoffOpacity = isIntegrated
    ? Math.max(0, Math.min(1, (handoffProgress - 0.78) / 0.05))
    : 1;

  return (
    <div
      className="story-page"
      style={{
        position: "relative",
        zIndex: 35,
        minHeight: "100vh",
        opacity: handoffOpacity,
        visibility: isVisible ? "visible" : "hidden",
        pointerEvents: !isIntegrated || handoffProgress >= 0.82 ? "auto" : "none",
        transition: "opacity 0.3s ease",
      }}
    >
      <Navbar
        light={lightNav}
        currentScene={scene}
        onSelectScene={scrollToScene}
        onLaunch={goToDashboard}
      />

      <main className="story-flow">
        {/* SECTION 01 — PROBLEM STATEMENT */}
        <div ref={problemRef} id="section-problem" className="w-full">
          <SceneProblem />
        </div>

        {/* SECTION 02 — THE GAP */}
        <div ref={gapRef} id="section-gap" className="w-full">
          <SceneUnknown />
        </div>

        {/* SECTION 03 — SOLUTION */}
        <div ref={solutionRef} id="section-solution" className="w-full">
          <SolutionContent />
        </div>

        {/* SECTION 04 — APPROACH */}
        <div ref={approachRef} id="section-approach" className="w-full">
          <ScenePipeline />
        </div>

        {/* FULL ABOUT PAGE CONTENT (FINAL SCROLL SECTION) */}
        <div
          ref={aboutRef}
          id="about-section"
          className="relative z-30 w-full bg-[#040608]"
        >
          <AboutContent showFooter={true} />
        </div>
      </main>

      {/* Story Rail (Sections 01, 02, 03, 04) */}
      <div 
        className="story-rail" 
        aria-label="Story progress"
        style={{
          opacity: scene >= 4 ? 0 : 1,
          pointerEvents: scene >= 4 ? "none" : "auto",
          transition: "opacity 0.25s ease",
        }}
      >
        {[
          { index: 0, num: "01" },
          { index: 1, num: "02" },
          { index: 2, num: "03" },
          { index: 3, num: "04" },
        ].map((item) => (
          <button
            key={item.index}
            type="button"
            aria-label={`Go to section ${item.num}`}
            className={scene === item.index ? "is-active" : ""}
            onClick={() => scrollToScene(item.index)}
          >
            <span className="story-rail__tick zoom-tick" />
            <span className="story-rail__num"><ZoomText>{item.num}</ZoomText></span>
          </button>
        ))}
      </div>
    </div>
  );
}
