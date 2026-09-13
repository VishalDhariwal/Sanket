"use client";

import React from "react";
import { Navbar } from "@/thermos/components/Navbar";
import { AboutContent } from "@/components/about/AboutContent";

export default function AboutPage() {
  return (
    <main className="relative w-full min-h-screen overflow-x-hidden bg-[#040608] select-none text-[#F2F2EF]">
      {/* Global Navbar with About active */}
      <Navbar />

      {/* Shared full About page content with footer */}
      <AboutContent showFooter={true} />
    </main>
  );
}
