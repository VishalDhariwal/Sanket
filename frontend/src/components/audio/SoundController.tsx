"use client";

import { useEffect } from "react";
import { soundEngine } from "@/lib/audio/soundEngine";
import { scrollStore } from "@/lib/three/scrollStore";

export function SoundController() {

  useEffect(() => {
    // Initialize audio engine on client mount
    soundEngine.init();

    // Subscribe to scroll timeline
    const unsubscribe = scrollStore.subscribe((p) => {
      soundEngine.updateProgress(p);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return null;
}

export default SoundController;
