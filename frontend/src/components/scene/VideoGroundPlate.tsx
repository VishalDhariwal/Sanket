"use client";

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/three/scrollStore";
import { soundEngine } from "@/lib/audio/soundEngine";

/**
 * VideoGroundPlate — Cinematic fullscreen ground video with original embedded audio.
 *
 * Video: /public/videos/ground.mp4
 *
 * Audio Behavior:
 *   - Uses original audio embedded inside ground.mp4
 *   - Controlled by global SOUND ON/OFF toggle via soundEngine
 *   - Smooth volume crossfade:
 *       p 0.83–0.89  → volume fades in 0.0 → 1.0
 *       p 0.89–1.38  → volume 1.0 (original sirens/fire/emergency audio)
 *       p 1.38–1.45  → volume fades out 1.0 → 0.0
 *   - Procedural soundbed ducked to 0 so no clashing/competing audio
 *   - Browser autoplay policy safe: falls back to muted if unclicked, unlocks on first gesture
 *   - Video pauses when leaving section; resets when scrolling back above
 */

const PLATE_ACTIVE_START = 0.78;
const FADE_IN_START = 0.83;
const FADE_IN_END = 0.89;

export function VideoGroundPlate() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const wasPlayingRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // Register video with centralized soundEngine for synchronized sound toggle
    soundEngine.registerVideo(video);

    // Configure video playback properties
    video.autoplay = false;
    video.controls = false;
    video.playsInline = true;
    video.loop = false;
    video.preload = "auto";

    // Set initial mute state from soundEngine
    video.muted = soundEngine.getMuted();

    // User gesture audio unlock for browser autoplay policies
    const unlockAudio = () => {
      if (videoRef.current && !soundEngine.getMuted()) {
        videoRef.current.muted = false;
      }
    };
    window.addEventListener("click", unlockAudio, { passive: true });
    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("touchstart", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio, { passive: true });
    window.addEventListener("wheel", unlockAudio, { passive: true });

    // Reset to start on metadata load
    const onMeta = () => {
      video.currentTime = 0;
    };
    video.addEventListener("loadedmetadata", onMeta);

    let lastVisible = false;
    let lastInPlayZone = false;

    function tick() {
      rafRef.current = requestAnimationFrame(tick);
      const p = scrollStore.getSmoothed();

      // Visual opacity envelope
      let opacity = 0;
      if (p >= FADE_IN_START && p < FADE_IN_END) {
        const t = (p - FADE_IN_START) / (FADE_IN_END - FADE_IN_START);
        opacity = t * t * (3 - 2 * t);
      } else if (p >= FADE_IN_END && p < 1.40) {
        opacity = 1;
      } else if (p >= 1.40 && p < 1.46) {
        const outT = (p - 1.40) / 0.06;
        opacity = 1 - outT * outT * (3 - 2 * outT);
      } else {
        opacity = 0;
      }

      // Visibility toggle
      const shouldBeVisible = p >= PLATE_ACTIVE_START && p < 1.46;

      if (shouldBeVisible !== lastVisible) {
        lastVisible = shouldBeVisible;
        container!.style.display = shouldBeVisible ? "block" : "none";
      }

      if (!shouldBeVisible) {
        // Scrolled above or past ground section
        if (lastInPlayZone) {
          lastInPlayZone = false;
          video!.pause();
          soundEngine.setVideoVolume(0);
          wasPlayingRef.current = false;
        }
        if (p < PLATE_ACTIVE_START && video!.currentTime > 0.5) {
          video!.currentTime = 0;
        }
        return;
      }

      container!.style.opacity = String(opacity);

      // Play zone: video plays when in ground section
      const inPlayZone = p >= FADE_IN_START && p < 1.44;

      if (inPlayZone && !lastInPlayZone) {
        // Entering ground section: start playback with original embedded audio
        video!.muted = soundEngine.getMuted();
        video!.play().catch(() => {
          // If unmuted autoplay blocked by browser policy, play muted as fallback so visuals work
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().catch(() => {});
          }
        });
        wasPlayingRef.current = true;
      } else if (!inPlayZone && lastInPlayZone) {
        // Leaving ground section: pause video and silence audio
        video!.pause();
        soundEngine.setVideoVolume(0);
        wasPlayingRef.current = false;
      }

      // Smooth audio volume crossfade envelope
      let audioVol = 0;
      if (p >= FADE_IN_START && p < FADE_IN_END) {
        const t = (p - FADE_IN_START) / (FADE_IN_END - FADE_IN_START);
        audioVol = t * t * (3 - 2 * t);
      } else if (p >= FADE_IN_END && p < 1.38) {
        audioVol = 1.0;
      } else if (p >= 1.38 && p < 1.45) {
        const outT = (p - 1.38) / 0.07;
        audioVol = Math.max(0, 1.0 - outT * outT * (3 - 2 * outT));
      } else {
        audioVol = 0;
      }
      soundEngine.setVideoVolume(audioVol);

      lastInPlayZone = inPlayZone;
    }

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("loadedmetadata", onMeta);
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      window.removeEventListener("wheel", unlockAudio);
      soundEngine.unregisterVideo(video);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        display: "none",
        opacity: 0,
        pointerEvents: "none",
        background: "#000",
      }}
    >
      <video
        ref={videoRef}
        src="/videos/ground.mp4"
        playsInline
        preload="auto"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          display: "block",
          filter: "brightness(1.05) contrast(1.02)",
        }}
      />
    </div>
  );
}

export default VideoGroundPlate;
