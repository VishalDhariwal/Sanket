"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Restrained deep-space star field for subtle 3D parallax depth.
 * Clean, sharp, natural star colors, no procedural fog or haze.
 */
export function Stars({ count }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const starCount = useMemo(() => {
    if (typeof count === "number") return count;
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return 350;
    }
    return 750;
  }, [count]);

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);
    const sz = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      // Sphere shell between 85 and 180 units
      const r = 85 + Math.random() * 95;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Varied natural star temperatures: mostly cool blue-white, some warm white, rare amber
      const temp = Math.random();
      if (temp < 0.70) {
        // Cool blue-white
        col[i * 3] = 0.85 + Math.random() * 0.12;
        col[i * 3 + 1] = 0.88 + Math.random() * 0.10;
        col[i * 3 + 2] = 0.98 + Math.random() * 0.02;
      } else if (temp < 0.90) {
        // Warm white
        col[i * 3] = 0.98 + Math.random() * 0.02;
        col[i * 3 + 1] = 0.92 + Math.random() * 0.06;
        col[i * 3 + 2] = 0.82 + Math.random() * 0.10;
      } else {
        // Subtle warm amber
        col[i * 3] = 1.0;
        col[i * 3 + 1] = 0.80 + Math.random() * 0.10;
        col[i * 3 + 2] = 0.58 + Math.random() * 0.12;
      }

      // Small, crisp points — no oversized blurry particles
      const b = Math.random();
      if (b > 0.96) {
        sz[i] = 1.2 + Math.random() * 0.6; // Rare bright hero stars
      } else if (b > 0.80) {
        sz[i] = 0.6 + Math.random() * 0.4;
      } else {
        sz[i] = 0.25 + Math.random() * 0.3; // Tiny background stars
      }
    }
    return { positions: pos, colors: col, sizes: sz };
  }, [starCount]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.0004;
    }
  });

  return (
    <points ref={pointsRef} renderOrder={-50}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.45}
        sizeAttenuation
        transparent
        opacity={0.80}
        vertexColors
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default Stars;
