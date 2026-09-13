"use client";

import React from "react";

// Technical SVG icons for the operational steps
function FlameIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function BarChartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

/**
 * Vertical intelligence operational sequence on the right side.
 */
export function RightOperationalSequence() {
  const steps = [
    {
      id: "detect",
      title: "DETECT",
      sub: "Thermal anomalies",
      icon: FlameIcon,
      active: true,
    },
    {
      id: "analyze",
      title: "ANALYZE",
      sub: "AI-powered insights",
      icon: BarChartIcon,
      active: false,
    },
    {
      id: "respond",
      title: "RESPOND",
      sub: "Actionable intelligence",
      icon: MapPinIcon,
      active: false,
    },
    {
      id: "protect",
      title: "PROTECT",
      sub: "People, places and planet",
      icon: ShieldIcon,
      active: false,
    },
  ];

  return (
    <div className="relative flex flex-col gap-4 pl-6 mt-7 select-none text-left ml-auto max-w-[240px]">
      {/* Thin vertical connecting hairline */}
      <div className="absolute left-[7px] top-2.5 bottom-2.5 w-px bg-zinc-800" />

      {steps.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.id} className="relative flex items-center gap-3.5">
            {/* Timeline Node Dot on vertical hairline */}
            <div
              className={`absolute -left-[20.5px] w-2 h-2 rounded-full border transition-colors ${
                s.active
                  ? "bg-emerald-400 border-emerald-300 shadow-[0_0_8px_#34d399]"
                  : "bg-[#06080d] border-zinc-700"
              }`}
            />

            {/* Step Icon */}
            <div className={`flex-shrink-0 ${s.active ? "text-emerald-400" : "text-zinc-500"}`}>
              <Icon className="w-4 h-4" />
            </div>

            {/* Step Labels */}
            <div className="flex flex-col">
              <span
                className={`font-mono text-[10.5px] font-semibold tracking-[0.20em] uppercase leading-none ${
                  s.active ? "text-emerald-400" : "text-zinc-300"
                }`}
              >
                {s.title}
              </span>
              <span className="font-sans text-[10px] text-zinc-400 leading-tight mt-1">
                {s.sub}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}


