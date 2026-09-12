"use client";

import React, { useState } from "react";
import Link from "next/link";

interface LeftNavRailProps {
  /** Forwarded ref for GSAP timeline animation from SanketExperience */
  containerRef?: React.RefObject<HTMLElement | null>;
}

interface NavItem {
  id: string;
  label1: string;
  label2?: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "OVERVIEW",
    label1: "OVERVIEW",
    icon: (
      <svg
        className="w-[19px] h-[19px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 12l8.25-8.25L20.25 12M4.5 10.5v9a1.5 1.5 0 001.5 1.5h12a1.5 1.5 0 001.5-1.5v-9"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.75 21v-6a1.5 1.5 0 011.5-1.5h1.5a1.5 1.5 0 011.5 1.5v6"
        />
      </svg>
    ),
  },
  {
    id: "LIVE_DATA",
    label1: "LIVE",
    label2: "DATA",
    icon: (
      <svg
        className="w-[19px] h-[19px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.348 14.652a3.75 3.75 0 010-5.304m5.304 0a3.75 3.75 0 010 5.304m-7.425 2.121a6.75 6.75 0 010-9.546m9.546 0a6.75 6.75 0 010 9.546M12 12h.008v.008H12V12z"
        />
      </svg>
    ),
  },
  {
    id: "FIRE_DETECTION",
    label1: "FIRE",
    label2: "DETECTION",
    icon: (
      <svg
        className="w-[19px] h-[19px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 3.75 3.75 0 001.43 3.921z"
        />
      </svg>
    ),
  },
  {
    id: "ANALYTICS",
    label1: "ANALYTICS",
    icon: (
      <svg
        className="w-[19px] h-[19px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
        />
      </svg>
    ),
  },
  {
    id: "GALLERY",
    label1: "GALLERY",
    icon: (
      <svg
        className="w-[19px] h-[19px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      </svg>
    ),
  },
  {
    id: "SETTINGS",
    label1: "SETTINGS",
    icon: (
      <svg
        className="w-[19px] h-[19px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
];

export function LeftNavRail({ containerRef }: LeftNavRailProps) {
  const [activeTab, setActiveTab] = useState<string>("OVERVIEW");

  return (
    <aside
      ref={containerRef}
      className="
        fixed left-0 top-0 bottom-0
        w-[62px] xl:w-[78px]
        z-30
        hidden md:flex flex-col items-center justify-between
        bg-[#06080d]/95
        pointer-events-auto select-none
        opacity-0
      "
      style={{
        boxShadow: "none",
      }}
      aria-label="Satellite mission navigation rail"
    >
      {/* ── SUBTLE RIGHT HAIRLINE (starts below top bar logo area) ── */}
      <div
        className="absolute top-[82px] bottom-0 right-0 w-[1px] bg-white/[0.06] pointer-events-none"
        aria-hidden="true"
      />

      {/* ── TOP SPACER + NAVIGATION ITEMS ──────────────────────── */}
      <div className="w-full flex flex-col items-center pt-[98px] gap-2.5 xl:gap-3">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          
          if (item.id === "GALLERY") {
            return (
              <Link
                key={item.id}
                href="/gallery"
                className={`
                  group relative flex flex-col items-center justify-center
                  w-[52px] xl:w-[66px] py-2 xl:py-2.5 rounded-xl
                  transition-colors duration-150 cursor-pointer pointer-events-auto
                  ${
                    isActive
                      ? "bg-[#0c2420]/80 border border-emerald-500/25 text-emerald-400"
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.03] border border-transparent"
                  }
                `}
                title="GALLERY"
              >
                {/* Subtle active left accent indicator */}
                {isActive && (
                  <span
                    className="absolute -left-[5px] xl:-left-[6px] top-2 bottom-2 w-[2.5px] bg-emerald-400 rounded-r-full shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                    aria-hidden="true"
                  />
                )}

                {/* Centered Outline Icon */}
                <div
                  className={`
                    transition-colors duration-150
                    ${isActive ? "text-emerald-400" : "text-zinc-500 group-hover:text-zinc-300"}
                  `}
                >
                  {item.icon}
                </div>

                {/* Label underneath — full text on >=1280px desktop, collapsed/hidden on smaller */}
                <span
                  className={`
                    hidden xl:block
                    text-[7.5px] tracking-[0.05em] uppercase leading-[1.15] text-center mt-1
                    ${
                      isActive
                        ? "text-emerald-400 font-semibold"
                        : "text-zinc-500 group-hover:text-zinc-300"
                    }
                  `}
                >
                  {item.label1}
                  {item.label2 && (
                    <>
                      <br />
                      {item.label2}
                    </>
                  )}
                </span>
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`
                group relative flex flex-col items-center justify-center
                w-[52px] xl:w-[66px] py-2 xl:py-2.5 rounded-xl
                transition-colors duration-150 cursor-pointer pointer-events-auto
                ${
                  isActive
                    ? "bg-[#0c2420]/80 border border-emerald-500/25 text-emerald-400"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.03] border border-transparent"
                }
              `}
            >
              {/* Subtle active left accent indicator */}
              {isActive && (
                <span
                  className="absolute -left-[5px] xl:-left-[6px] top-2 bottom-2 w-[2.5px] bg-emerald-400 rounded-r-full shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                  aria-hidden="true"
                />
              )}

              {/* Centered Outline Icon */}
              <div
                className={`
                  transition-colors duration-150
                  ${isActive ? "text-emerald-400" : "text-zinc-500 group-hover:text-zinc-300"}
                `}
              >
                {item.icon}
              </div>

              {/* Label underneath — full text on >=1280px desktop, collapsed/hidden on smaller */}
              <span
                className={`
                  hidden xl:block
                  text-[7.5px] tracking-[0.05em] uppercase leading-[1.15] text-center mt-1
                  ${
                    isActive
                      ? "text-emerald-400 font-semibold"
                      : "text-zinc-500 group-hover:text-zinc-300"
                  }
                `}
              >
                {item.label1}
                {item.label2 && (
                  <>
                    <br />
                    {item.label2}
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── BOTTOM COMPASS ────────────────────────────────────────── */}
      <div className="flex flex-col items-center pb-6">
        <div
          className="
            relative w-[34px] h-[34px] rounded-full
            border border-zinc-700/60 bg-[#06080d]
            flex items-center justify-center
          "
          title="Orientation: North"
          aria-label="Compass heading: North"
        >
          {/* North indicator needle tip */}
          <div
            className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[4px] border-b-emerald-400"
            aria-hidden="true"
          />

          {/* Precision Cardinal Ticks */}
          <span
            className="absolute top-[2px] left-1/2 -translate-x-1/2 w-[1px] h-[3px] bg-emerald-400"
            aria-hidden="true"
          />
          <span
            className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-[1px] h-[3px] bg-zinc-700"
            aria-hidden="true"
          />
          <span
            className="absolute left-[2px] top-1/2 -translate-y-1/2 h-[1px] w-[3px] bg-zinc-700"
            aria-hidden="true"
          />
          <span
            className="absolute right-[2px] top-1/2 -translate-y-1/2 h-[1px] w-[3px] bg-zinc-700"
            aria-hidden="true"
          />

          {/* Centered Technical 'N' */}
          <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-200 leading-none pl-[0.5px]">
            N
          </span>
        </div>

        {/* Small Azimuth Telemetry Label */}
        <span className="font-mono text-[7px] tracking-[0.24em] text-zinc-600 uppercase mt-1.5">
          000°
        </span>
      </div>
    </aside>
  );
}

export default LeftNavRail;
