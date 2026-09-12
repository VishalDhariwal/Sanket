"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import IndustrialRefinery from "./IndustrialRefinery";

/**
 * Atmospheric Ground Arrival Scene (Phase 10B Repaired)
 *
 * Professional ground environment for the petrochemical refinery:
 * - Expansive wet dark asphalt terrain (no cutoffs, no black void)
 * - Heavy concrete plant apron and service roads
 * - Wet asphalt roadway running through foreground with specular pools catching practical lamps
 * - Balanced industrial night lighting (cool blue sky fill + directional moonlight)
 * - Atmospheric exponential fog blending terrain smoothly into overcast horizon
 * - Zero square debug particles or synthetic snow
 */
export function GroundScene() {
  const fogPlanesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (fogPlanesRef.current) {
      fogPlanesRef.current.children.forEach((plane, idx) => {
        plane.position.x = Math.sin(time * 0.03 + idx * 1.8) * 14;
      });
    }
  });

  return (
    <group>
      {/* 1. Atmospheric Overcast Night Fog — Blends distant tanks and ground into slate haze */}
      <fogExp2 attach="fog" args={["#0c121a", 0.0035]} />

      {/* 2. Environmental Night Lighting System */}
      {/* Rich slate ambient fill lifting darks so industrial geometry is clearly readable */}
      <ambientLight intensity={1.35} color="#586c85" />

      {/* Directional key light from front-left illuminating structural faces */}
      <directionalLight
        position={[25, 60, 85]}
        intensity={1.8}
        color="#c8dcf2"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      {/* Soft top-down overcast sky moonlight fill */}
      <directionalLight
        position={[-50, 110, 40]}
        intensity={1.1}
        color="#92a8c2"
      />

      {/* Sky and ground bounce */}
      <hemisphereLight args={["#6a829e", "#1e2632", 0.65]} />

      {/* 3. REAL 3D PETROCHEMICAL REFINERY COMPLEX */}
      <IndustrialRefinery />

      {/* 4. INDUSTRIAL GROUND ENVIRONMENT */}
      {/* A. Vast Base Industrial Terrain (2200m x 2200m — seamlessly reaches fog horizon) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -30]} receiveShadow>
        <planeGeometry args={[2200, 2200]} />
        <meshStandardMaterial
          color="#1c2532"
          roughness={0.46}
          metalness={0.2}
        />
      </mesh>

      {/* B. Heavy Concrete Plant Apron (Underneath the refinery towers and pipe racks) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -45]} receiveShadow>
        <planeGeometry args={[340, 160]} />
        <meshStandardMaterial
          color="#222c3a"
          roughness={0.52}
          metalness={0.16}
        />
      </mesh>

      {/* C. Wet Asphalt Service Tarmac covering Foreground (z = -15 to +120) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 40]} receiveShadow>
        <planeGeometry args={[420, 130]} />
        <meshStandardMaterial
          color="#151d28"
          roughness={0.22}
          metalness={0.45}
          envMapIntensity={1.3}
        />
      </mesh>

      {/* D. Wet Specular Puddle Patches (Reflecting warm sodium and cool task lights) */}
      <group position={[0, 0.04, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-8, 0, 20]} receiveShadow>
          <planeGeometry args={[45, 16]} />
          <meshStandardMaterial
            color="#101722"
            roughness={0.11}
            metalness={0.7}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[18, 0, 12]} receiveShadow>
          <planeGeometry args={[38, 14]} />
          <meshStandardMaterial
            color="#101722"
            roughness={0.12}
            metalness={0.68}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, 0, -16]} receiveShadow>
          <planeGeometry args={[52, 18]} />
          <meshStandardMaterial
            color="#101722"
            roughness={0.13}
            metalness={0.65}
          />
        </mesh>
      </group>

      {/* E. Contact Grounding Skirts (AO grounding shadows directly under heavy units) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, 0.02, -42]}>
        <planeGeometry args={[65, 40]} />
        <meshBasicMaterial color="#090d12" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[55, 0.02, -55]}>
        <planeGeometry args={[75, 50]} />
        <meshBasicMaterial color="#090d12" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-65, 0.02, -55]}>
        <planeGeometry args={[75, 50]} />
        <meshBasicMaterial color="#090d12" transparent opacity={0.65} />
      </mesh>

      {/* 5. Layered Atmospheric Depth Fog Strata (Deep background horizon) */}
      <group ref={fogPlanesRef}>
        <mesh position={[0, 36, -130]}>
          <planeGeometry args={[850, 100]} />
          <meshBasicMaterial
            color="#0e131b"
            transparent
            opacity={0.22}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, 52, -230]}>
          <planeGeometry args={[1200, 150]} />
          <meshBasicMaterial
            color="#0b1016"
            transparent
            opacity={0.34}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

export default GroundScene;
