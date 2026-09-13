"use client";

import React from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { NAV_ITEMS } from "@/thermos/components/Navbar";
import { ThermosLogo } from "@/thermos/components/ThermosLogo";

export interface AboutContentProps {
  showFooter?: boolean;
}

export function AboutContent({ showFooter = true }: AboutContentProps) {
  return (
    <div className="relative w-full overflow-x-hidden bg-[#040608] select-none text-[#F2F2EF]">
      {/* ========================================================================= */}
      {/* PART 1: ABOUT HERO SECTION                                                */}
      {/* ========================================================================= */}
      <section className="relative w-full h-screen min-h-[660px] overflow-hidden bg-[#040608]">
        {/* Center/Right Hero Earth Image (India at night) */}
        <div className="absolute top-[70px] bottom-0 right-0 left-0 lg:left-[34%] xl:left-[36%] overflow-hidden pointer-events-none z-0">
          <img
            src="/images/about/hero-earth.jpg"
            alt="Satellite thermal observation of India at night"
            className="w-full h-full object-cover object-[56%_42%] sm:object-[54%_42%]"
          />

          {/* Cinematic Blend: Soft wide gradient fading the left edge into near-black */}
          <div className="absolute inset-y-0 left-0 w-36 sm:w-60 lg:w-84 bg-gradient-to-r from-[#040608] via-[#040608]/75 to-transparent pointer-events-none" />

          {/* Subtle bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#040608] via-[#040608]/50 to-transparent pointer-events-none" />

          {/* Subtle top edge fade below navbar */}
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#040608] to-transparent pointer-events-none" />
        </div>

        {/* Upper-Right Microcopy */}
        <div className="absolute top-[92px] right-6 sm:right-10 lg:right-16 z-20 pointer-events-none text-right font-mono text-[9px] sm:text-[10px] tracking-[0.22em] text-[#636A6A] leading-[1.65] uppercase">
          <div>SAME SIGNAL.</div>
          <div>DIFFERENT REALITIES.</div>
          <div>A SAFER TOMORROW.</div>
        </div>

        {/* Hero Layer: Left Editorial Content */}
        <div className="relative z-10 w-full h-[calc(100vh-70px)] mt-[70px] pointer-events-none flex flex-col justify-between px-6 sm:px-10 lg:px-16 xl:px-20 py-8 lg:py-12">
          {/* Upper Workspace: Editorial Copy */}
          <div className="w-full flex-1 flex flex-col items-start justify-center">
            {/* LEFT: Editorial About SANKET Column */}
            <div className="w-full lg:w-[44%] xl:w-[40%] max-w-[580px] flex flex-col pointer-events-auto">
              {/* Eyebrow */}
              <div className="font-mono text-[11px] sm:text-[12px] tracking-[0.28em] text-[#8D9393] uppercase mb-4 sm:mb-5 flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-[#19D3C5]" />
                <span>ABOUT SANKET</span>
              </div>

              {/* Headline */}
              <h1 className="text-[44px] sm:text-[54px] lg:text-[66px] xl:text-[74px] leading-[1.02] font-black tracking-[-0.035em]">
                <span className="block text-[#E8ECEC] sm:whitespace-nowrap">From Space to a</span>
                <span className="block text-[#19D3C5] sm:whitespace-nowrap">Safer India.</span>
              </h1>

              {/* Body */}
              <p className="mt-5 sm:mt-6 text-[#8D9393] text-[13.5px] sm:text-[14.5px] lg:text-[15px] leading-[1.65] font-normal max-w-[460px]">
                SANKET is a satellite-based thermal intelligence system that detects, classifies, and explains thermal anomalies using multi-source data and real-world context — helping authorities respond faster and prevent disasters.
              </p>

              {/* Interactive Action: Watch Our Story */}
              <div className="mt-8 sm:mt-10 flex items-center gap-4">
                <button
                  type="button"
                  className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[rgba(255,255,255,0.14)] hover:border-[#19D3C5] bg-[rgba(10,18,22,0.65)] hover:bg-[rgba(15,35,38,0.85)] text-[#F2F2EF] hover:text-white transition-all duration-300 font-mono text-[11px] tracking-[0.16em] uppercase cursor-pointer shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
                >
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[rgba(25,211,197,0.14)] border border-[rgba(25,211,197,0.35)] group-hover:bg-[#19D3C5] transition-colors duration-300">
                    <Play className="w-2.5 h-2.5 fill-current text-[#19D3C5] group-hover:text-black ml-0.5 transition-colors" />
                  </span>
                  <span>WATCH OUR STORY</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Left: Scroll Cue */}
          <div className="w-full flex items-center justify-between border-t border-zinc-800/30 pt-4 font-mono text-[10px]">
            <div className="flex items-center gap-2.5 tracking-[0.24em] text-[#636A6A]">
              <div className="w-3.5 h-6 rounded-full border border-[#636A6A]/60 flex items-start justify-center p-1">
                <span className="w-1 h-1.5 rounded-full bg-[#19D3C5] animate-pulse" />
              </div>
              <span>SCROLL</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* PART 2: OUR VISION                                                        */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-[640px] lg:h-[720px] bg-[#030608] border-t border-zinc-900/80 flex items-center overflow-hidden py-16 lg:py-0 select-none">
        {/* Dark Mountainous Landscape Background with Glowing India Outline & Thermal Hotspots */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <img
            src="/images/about/vision-mountains.png"
            alt="Dark mountain valley at night with glowing India outline and thermal hotspots"
            className="w-full h-full object-cover object-center"
          />

          {/* Restrained Overlay for Readability (~65-75% visibility) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(2,7,7,0.82) 0%, rgba(2,7,7,0.72) 35%, rgba(2,7,7,0.22) 65%, rgba(2,7,7,0.08) 100%)",
            }}
          />

          {/* Seamless top and bottom edge transitions */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#030608] to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#030608] to-transparent pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* LEFT: Vision Heading + Paragraph (~35-40%) */}
          <div className="w-full lg:w-[38%] xl:w-[36%] max-w-[500px] flex flex-col items-start select-none">
            {/* Small red horizontal line + OUR VISION */}
            <div className="font-mono text-[11px] sm:text-[12px] tracking-[0.28em] text-[#F05A36] uppercase mb-4 sm:mb-5 flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#F05A36]" />
              <span>OUR VISION</span>
            </div>

            {/* Main Heading */}
            <h2 className="text-[38px] sm:text-[46px] lg:text-[50px] xl:text-[56px] leading-[1.04] font-black tracking-[-0.035em]">
              <span className="block text-[#E8ECEC]">A safer India</span>
              <span className="block text-[#E8ECEC]">through space</span>
              <span className="block text-[#19D3C5]">and intelligence.</span>
            </h2>

            {/* Paragraph */}
            <p className="mt-5 sm:mt-6 text-[#8D9393] text-[13.5px] sm:text-[14px] lg:text-[14.5px] leading-[1.68] font-normal max-w-[440px]">
              To build a future where satellite intelligence empowers every stakeholder — from government authorities to local communities — to prevent disasters, protect lives, and create a safer, more resilient India.
            </p>
          </div>

          {/* FAR RIGHT: Micro Message (PEOPLE / PLANET / PREVENTION) */}
          <div className="w-full lg:w-auto flex flex-col items-start lg:items-end justify-center select-none pt-2 lg:pt-0">
            <div className="flex flex-col items-start lg:items-end font-mono text-[9px] sm:text-[9.5px] tracking-[0.26em] text-[#8D9393] uppercase leading-[2.3]">
              <span className="hover:text-[#E8ECEC] transition-colors">PEOPLE</span>
              <span className="hover:text-[#E8ECEC] transition-colors">PLANET</span>
              <span className="hover:text-[#E8ECEC] transition-colors">PREVENTION</span>
              <div className="w-6 h-[1px] bg-white/25 mt-3" />
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* PART 6: FINAL CTA STRIP                                                   */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 lg:py-24 bg-[#030608] border-t border-zinc-900/80 overflow-hidden select-none">
        {/* Dark Mountain Valley Background Plate */}
        <div
          className="absolute inset-0 pointer-events-none z-0 w-full h-full"
          style={{
            backgroundImage: "url('/images/about/cta-mountains.png')",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Subtle dark overlay for text readability (~75% image visibility) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(3,6,8,0.40) 0%, rgba(3,6,8,0.22) 50%, rgba(3,6,8,0.12) 100%)",
            }}
          />
          {/* Top and bottom subtle edge transitions */}
          <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#030608] to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#030608] to-transparent pointer-events-none" />
        </div>

        {/* Centered CTA Content */}
        <div className="relative z-10 max-w-[800px] mx-auto px-6 text-center flex flex-col items-center">
          {/* Headline */}
          <h3 className="text-[28px] sm:text-[34px] lg:text-[40px] font-black tracking-[-0.035em] text-[#E8ECEC] leading-tight">
            Let's turn data into real change.
          </h3>

          {/* Subtitle */}
          <p className="mt-3 sm:mt-4 text-[#8D9393] text-[13.5px] sm:text-[14.5px] leading-relaxed max-w-[480px]">
            Explore our live system and see SANKET in action.
          </p>

          {/* CTA Button: ENTER OBSERVATORY */}
          <div className="mt-7 sm:mt-8 flex items-center justify-center">
            <Link
              href="/observatory"
              className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#19D3C5]/40 hover:border-[#19D3C5] bg-[#051014]/70 hover:bg-[#082024]/90 text-[#E8ECEC] hover:text-white transition-all duration-300 font-mono text-[11px] tracking-[0.16em] uppercase shadow-[0_4px_20px_rgba(0,0,0,0.6)] cursor-pointer"
            >
              <span>ENTER OBSERVATORY</span>
              <span className="text-[#19D3C5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FOOTER (rendered only when showFooter is true)                            */}
      {/* ========================================================================= */}
      {showFooter && (
        <footer className="w-full bg-[#030608] border-t border-zinc-900/80 py-6 sm:py-7 px-6 sm:px-10 lg:px-16 xl:px-20 relative z-20 select-none">
          <div className="w-full max-w-[1680px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            {/* SANKET Logo & Subtitle */}
            <div className="flex items-center flex-shrink-0">
              <ThermosLogo inverted />
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Footer navigation"
              className="flex items-center gap-5 sm:gap-6 lg:gap-7 xl:gap-8 flex-wrap justify-center"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href || "/"}
                  className="font-mono text-[10px] xl:text-[10.5px] tracking-[0.14em] text-[#8D9393] hover:text-[#19D3C5] uppercase transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Tagline */}
            <div className="font-mono text-[9px] sm:text-[9.5px] xl:text-[10px] tracking-[0.24em] text-[#636A6A] uppercase whitespace-nowrap flex-shrink-0">
              FOR A SAFER INDIA TOMORROW
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default AboutContent;
