"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Cinematic deep-space star field with varied brightness clusters.
 * Not uniform — denser toward galactic plane, with a few brighter stars.
 */
export function Stars({ count = 2200 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 70 + Math.random() * 80;

      // Slight galactic plane bias — more stars near equator
      const galacticBias = 1.0 - Math.abs(Math.cos(phi)) * 0.3;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Varied star temperatures: most cool blue-white, rare warm
      const temp = Math.random();
      if (temp < 0.7) {
        // Cool blue-white
        col[i * 3] = 0.82 + Math.random() * 0.15;
        col[i * 3 + 1] = 0.86 + Math.random() * 0.12;
        col[i * 3 + 2] = 0.95 + Math.random() * 0.05;
      } else if (temp < 0.9) {
        // Warm white
        col[i * 3] = 0.95 + Math.random() * 0.05;
        col[i * 3 + 1] = 0.90 + Math.random() * 0.08;
        col[i * 3 + 2] = 0.80 + Math.random() * 0.10;
      } else {
        // Rare warm orange
        col[i * 3] = 1.0;
        col[i * 3 + 1] = 0.78 + Math.random() * 0.12;
        col[i * 3 + 2] = 0.55 + Math.random() * 0.15;
      }

      // Mostly dim, a few brighter
      const brightness = Math.random();
      if (brightness > 0.97) {
        sz[i] = 1.5 + Math.random() * 1.2; // Rare bright stars
      } else if (brightness > 0.85) {
        sz[i] = 0.6 + Math.random() * 0.8;
      } else {
        sz[i] = 0.15 + Math.random() * 0.4 * galacticBias;
      }
    }
    return { positions: pos, colors: col, sizes: sz };
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.0008;
    }
  });

  return (
    <points ref={pointsRef}>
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
        size={0.5}
        sizeAttenuation
        transparent
        opacity={0.85}
        vertexColors
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default Stars;
