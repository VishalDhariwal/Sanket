"use client";

import React, { useEffect, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/three/scrollStore";
import { groundVideoRef } from "@/lib/videoRef";

// Vertex shader — writes directly to clip space, bypassing camera matrices.
// PlaneGeometry([2,2]) vertices span -1..1 in X/Y → exact viewport fill.
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Fragment shader — maps video luminance + flame intensity to a scientific thermal palette.
// Palette:
//   COLD:          black / deep navy
//   LOW-MID:       violet
//   MID:           purple / magenta
//   HOT:           red / orange
//   VERY HOT:      yellow
//   EXTREME CORE:  near-white
const fragmentShader = /* glsl */ `
  uniform sampler2D uVideo;
  uniform float uThermalMix;       // 0 = transparent (raw video shows), 1 = full thermal
  uniform vec2 uResolution;
  uniform vec2 uVideoResolution;

  varying vec2 vUv;

  vec3 thermalPalette(float t) {
    t = clamp(t, 0.0, 1.0);
    // 0.00 - 0.15: COLD (black to deep navy)
    if (t < 0.15) return mix(vec3(0.00, 0.00, 0.02), vec3(0.02, 0.03, 0.18), t / 0.15);
    // 0.15 - 0.30: LOW-MID (deep navy to deep violet)
    if (t < 0.30) return mix(vec3(0.02, 0.03, 0.18), vec3(0.24, 0.02, 0.48), (t - 0.15) / 0.15);
    // 0.30 - 0.45: MID (violet to vivid purple/magenta)
    if (t < 0.45) return mix(vec3(0.24, 0.02, 0.48), vec3(0.68, 0.02, 0.52), (t - 0.30) / 0.15);
    // 0.45 - 0.62: HOT (magenta to crimson red)
    if (t < 0.62) return mix(vec3(0.68, 0.02, 0.52), vec3(0.88, 0.12, 0.02), (t - 0.45) / 0.17);
    // 0.62 - 0.78: HOT-ORANGE (crimson red to pure orange)
    if (t < 0.78) return mix(vec3(0.88, 0.12, 0.02), vec3(1.00, 0.46, 0.00), (t - 0.62) / 0.16);
    // 0.78 - 0.90: VERY HOT (orange to radiant yellow)
    if (t < 0.90) return mix(vec3(1.00, 0.46, 0.00), vec3(1.00, 0.92, 0.10), (t - 0.78) / 0.12);
    // 0.90 - 1.00: EXTREME FIRE CORE (yellow to blinding incandescent white)
    return mix(vec3(1.00, 0.92, 0.10), vec3(1.00, 1.00, 1.00), (t - 0.90) / 0.10);
  }

  // Exact object-fit: cover UV mapping matching the HTML video underneath
  vec2 coverUv(vec2 uv, vec2 screenRes, vec2 videoRes) {
    if (screenRes.x <= 0.0 || screenRes.y <= 0.0 || videoRes.x <= 0.0 || videoRes.y <= 0.0) return uv;
    float screenAspect = screenRes.x / screenRes.y;
    float videoAspect = videoRes.x / videoRes.y;
    vec2 scale = vec2(1.0);
    if (screenAspect > videoAspect) {
      scale = vec2(1.0, screenAspect / videoAspect);
    } else {
      scale = vec2(videoAspect / screenAspect, 1.0);
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 uv = coverUv(vUv, uResolution, uVideoResolution);
    vec4 vid = texture2D(uVideo, uv);

    // Baseline structural luminance (keeps refinery columns, pipes, tanks readable in deep navy/violet)
    float lum = dot(vid.rgb, vec3(0.299, 0.587, 0.114));

    // Flame heat detection:
    // Fire pixels in petrochemical combustion have strong red/orange dominance and low blue
    float fireHue = max(0.0, vid.r - vid.b * 0.75);
    float fireCore = smoothstep(0.40, 0.95, lum) * smoothstep(0.25, 0.80, vid.r);

    // Thermal temperature composite:
    // Background/structures: lum * 0.35 -> sits cleanly in navy/violet range (0.05 - 0.25)
    // Secondary heat/smoke: 0.30 - 0.55 -> purple/magenta
    // Active flame: 0.60 - 0.85 -> red/orange/yellow
    // Core combustion: 0.85 - 1.00 -> near-white
    float thermalIntensity = clamp(lum * 0.30 + fireHue * 0.55 + fireCore * 0.35, 0.0, 1.0);

    vec3 thermalColor = thermalPalette(thermalIntensity);

    // Premultiplied alpha for seamless WebGL composition over HTML video plate
    gl_FragColor = vec4(thermalColor * uThermalMix, uThermalMix);
  }
`;

function ss(x: number, lo: number, hi: number): number {
  const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}

function ThermalQuad() {
  const textureRef = useRef<THREE.VideoTexture | null>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uVideo: { value: null as THREE.Texture | null },
      uThermalMix: { value: 0 },
      uResolution: { value: new THREE.Vector2(1920, 1080) },
      uVideoResolution: { value: new THREE.Vector2(1280, 720) },
    }),
    []
  );

  useEffect(() => {
    return () => {
      textureRef.current?.dispose();
    };
  }, []);

  useFrame(() => {
    const p = scrollStore.getSmoothed();
    const video = groundVideoRef.current;

    // Lazily create VideoTexture once the video element is available
    if (!textureRef.current && video) {
      const tex = new THREE.VideoTexture(video);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.SRGBColorSpace;
      textureRef.current = tex;
      if (matRef.current) {
        matRef.current.uniforms.uVideo.value = tex;
      }
    }

    // Force video texture update every frame
    if (textureRef.current) {
      textureRef.current.needsUpdate = true;
    }

    // Thermal mix: 0 at p <= 0.94, reaches 1.0 at p >= 0.97, fades out at p 1.40 to 1.45
    const mix = ss(p, 0.94, 0.97) * (1 - ss(p, 1.40, 1.45));

    // Direct uniform assignment on the active ShaderMaterial instance
    if (matRef.current) {
      matRef.current.uniforms.uThermalMix.value = mix;
      if (typeof window !== "undefined") {
        matRef.current.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
        if (video && video.videoWidth > 0) {
          matRef.current.uniforms.uVideoResolution.value.set(video.videoWidth, video.videoHeight);
        }
      }
    }

    if (typeof window !== "undefined") {
      (window as any).__thermalDebug = {
        p,
        mix,
        hasTexture: !!textureRef.current,
        hasVideoRef: !!video,
        videoReadyState: video?.readyState,
        videoCurrentTime: video?.currentTime,
        matUniformMix: matRef.current?.uniforms.uThermalMix.value,
      };
    }
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * ThermalCanvas — Phase 11/12 GPU thermal shader overlay.
 *
 * Sits at z-2, above the HTML video (z-1), below UI (z-20+).
 * Transparent (alpha:0) until p=0.94, then crossfades to full
 * FLIR false-color thermal view by p=0.97.
 */
export function ThermalCanvas() {
  return null;
}

export default ThermalCanvas;
