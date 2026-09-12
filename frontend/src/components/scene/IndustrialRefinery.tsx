"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Spatial Anchors for Phase 10B / Phase 11 / Phase 12
 * Anchored precisely at the elevated high-pressure manifold junction on the central distillation tower.
 */
export const FIRE_ORIGIN: [number, number, number] = [-5, 17.5, -38];
export const SMOKE_ORIGIN: [number, number, number] = [-5, 20.0, -38];
export const THERMAL_SCAN_TARGET: [number, number, number] = [-5, 17.0, -38];
export const EMERGENCY_LIGHTS_ORIGIN: [number, number, number] = [-24, 3.5, -12];
export const INSPECTION_TARGET: [number, number, number] = [-3, 17.0, -37];

/**
 * Distillation Column Component
 * Authentic industrial fractionating column with metallic shell, circumferential catwalks,
 * perimeter safety railings, external vertical feed conduits, and practical sodium catwalk lights.
 */
function DistillationColumn({
  position,
  height,
  radius,
  catwalkElevations,
  color = "#52657a",
  hasCatwalkLights = false,
}: {
  position: [number, number, number];
  height: number;
  radius: number;
  catwalkElevations: number[];
  color?: string;
  hasCatwalkLights?: boolean;
}) {
  return (
    <group position={position}>
      {/* Main metallic cylindrical shell */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.95, radius, height, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.42}
          metalness={0.55}
        />
      </mesh>

      {/* Catwalk platforms with safety railings & practical lights */}
      {catwalkElevations.map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          {/* Grate floor platform */}
          <mesh receiveShadow>
            <cylinderGeometry args={[radius + 1.1, radius + 1.1, 0.3, 28]} />
            <meshStandardMaterial color="#324050" roughness={0.55} metalness={0.65} />
          </mesh>
          {/* Outer safety handrail */}
          <mesh position={[0, 0.6, 0]}>
            <torusGeometry args={[radius + 1.05, 0.06, 8, 28]} />
            <meshStandardMaterial color="#7c92ac" roughness={0.3} metalness={0.8} />
          </mesh>
          {/* Mid safety rail */}
          <mesh position={[0, 0.3, 0]}>
            <torusGeometry args={[radius + 1.05, 0.04, 8, 28]} />
            <meshStandardMaterial color="#687e96" roughness={0.35} metalness={0.75} />
          </mesh>
          {/* Practical sodium light under catwalk */}
          {hasCatwalkLights && idx % 2 === 1 && (
            <group position={[0, -0.2, radius + 0.9]}>
              <mesh>
                <sphereGeometry args={[0.12, 8, 8]} />
                <meshBasicMaterial color="#ffa834" />
              </mesh>
              <pointLight
                intensity={2.2}
                distance={18}
                color="#ffa834"
                decay={2.0}
              />
            </group>
          )}
        </group>
      ))}

      {/* External vertical feed conduit running up column */}
      <mesh position={[radius + 0.35, height / 2, 0]}>
        <cylinderGeometry args={[0.22, 0.22, height - 2, 16]} />
        <meshStandardMaterial color="#6a7d92" roughness={0.38} metalness={0.72} />
      </mesh>

      {/* Secondary vertical process line */}
      <mesh position={[-(radius + 0.28), height * 0.4, (radius + 0.28) * 0.5]}>
        <cylinderGeometry args={[0.16, 0.16, height * 0.8, 16]} />
        <meshStandardMaterial color="#5e7185" roughness={0.4} metalness={0.7} />
      </mesh>
    </group>
  );
}

/**
 * Concrete Smokestack Component
 * 75m tapered concrete emission stack with red and white aviation safety warning bands
 * and upper observation platforms.
 */
function TaperedSmokestack({
  position,
  height = 75,
  baseRadius = 5.2,
  topRadius = 3.2,
}: {
  position: [number, number, number];
  height?: number;
  baseRadius?: number;
  topRadius?: number;
}) {
  return (
    <group position={position}>
      {/* Lower weathered concrete shaft */}
      <mesh position={[0, (height - 24) / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[baseRadius * 0.75, baseRadius, height - 24, 32]} />
        <meshStandardMaterial color="#465362" roughness={0.82} metalness={0.12} />
      </mesh>

      {/* Mid-height inspection platform */}
      <mesh position={[0, height - 24, 0]}>
        <cylinderGeometry args={[baseRadius * 0.88, baseRadius * 0.88, 0.6, 28]} />
        <meshStandardMaterial color="#2a3542" roughness={0.65} metalness={0.6} />
      </mesh>

      {/* Upper section base white band */}
      <mesh position={[0, height - 12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[topRadius, baseRadius * 0.75, 24, 32]} />
        <meshStandardMaterial color="#e4ecf4" roughness={0.65} metalness={0.1} />
      </mesh>

      {/* Red aviation safety warning band 1 */}
      <mesh position={[0, height - 19, 0]}>
        <cylinderGeometry args={[baseRadius * 0.71, baseRadius * 0.73, 4.5, 32]} />
        <meshStandardMaterial color="#c0261e" roughness={0.6} metalness={0.15} />
      </mesh>

      {/* Red aviation safety warning band 2 */}
      <mesh position={[0, height - 9, 0]}>
        <cylinderGeometry args={[topRadius * 1.08, topRadius * 1.15, 4.5, 32]} />
        <meshStandardMaterial color="#c0261e" roughness={0.6} metalness={0.15} />
      </mesh>

      {/* Top rim catwalk / crown */}
      <mesh position={[0, height, 0]}>
        <cylinderGeometry args={[topRadius * 1.12, topRadius * 1.12, 0.8, 28]} />
        <meshStandardMaterial color="#222c38" roughness={0.6} metalness={0.75} />
      </mesh>
    </group>
  );
}

/**
 * Multi-Tier Structural Pipe Rack Component
 * Spans laterally across the industrial complex carrying parallel insulated pipelines
 * on heavy structural steel I-beam gantries.
 */
function MultiTierPipeRack({
  xStart,
  xEnd,
  zPos,
  bentSpacing = 15,
}: {
  xStart: number;
  xEnd: number;
  zPos: number;
  bentSpacing?: number;
}) {
  const span = xEnd - xStart;
  const numBents = Math.floor(span / bentSpacing) + 1;
  const bents = useMemo(() => {
    const list: number[] = [];
    for (let i = 0; i <= numBents; i++) {
      list.push(xStart + i * bentSpacing);
    }
    return list;
  }, [xStart, numBents, bentSpacing]);

  return (
    <group position={[0, 0, zPos]}>
      {/* Structural steel bent columns and cross-beams */}
      {bents.map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          {/* Left column */}
          <mesh position={[-1.4, 4.8, 0]} castShadow>
            <boxGeometry args={[0.35, 9.6, 0.35]} />
            <meshStandardMaterial color="#3a4858" roughness={0.52} metalness={0.65} />
          </mesh>
          {/* Right column */}
          <mesh position={[1.4, 4.8, 0]} castShadow>
            <boxGeometry args={[0.35, 9.6, 0.35]} />
            <meshStandardMaterial color="#3a4858" roughness={0.52} metalness={0.65} />
          </mesh>
          {/* Tier 1 cross-beam */}
          <mesh position={[0, 4.2, 0]} castShadow>
            <boxGeometry args={[3.2, 0.28, 0.35]} />
            <meshStandardMaterial color="#2d3946" roughness={0.55} metalness={0.68} />
          </mesh>
          {/* Tier 2 cross-beam */}
          <mesh position={[0, 7.5, 0]} castShadow>
            <boxGeometry args={[3.2, 0.28, 0.35]} />
            <meshStandardMaterial color="#2d3946" roughness={0.55} metalness={0.68} />
          </mesh>
          {/* Top cross-beam */}
          <mesh position={[0, 9.6, 0]} castShadow>
            <boxGeometry args={[3.2, 0.28, 0.35]} />
            <meshStandardMaterial color="#2d3946" roughness={0.55} metalness={0.68} />
          </mesh>
        </group>
      ))}

      {/* Tier 1 parallel process pipelines (4 lines) */}
      {[-0.9, -0.3, 0.3, 0.9].map((zOffset, idx) => (
        <mesh
          key={`t1-${idx}`}
          position={[(xStart + xEnd) / 2, 4.5, zOffset]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.22, 0.22, span, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#5d7288" : "#4e6175"}
            roughness={0.38}
            metalness={0.7}
          />
        </mesh>
      ))}

      {/* Tier 2 high-pressure transmission lines (3 heavy lines) */}
      {[-0.7, 0, 0.7].map((zOffset, idx) => (
        <mesh
          key={`t2-${idx}`}
          position={[(xStart + xEnd) / 2, 7.8, zOffset]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.32, 0.32, span, 16]} />
          <meshStandardMaterial
            color={idx === 1 ? "#6b8096" : "#55677b"}
            roughness={0.35}
            metalness={0.75}
          />
        </mesh>
      ))}

      {/* Top heavy trunk pipeline */}
      <mesh
        position={[(xStart + xEnd) / 2, 10.1, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[0.45, 0.45, span, 16]} />
        <meshStandardMaterial color="#52667a" roughness={0.36} metalness={0.72} />
      </mesh>

      {/* Practical sodium lamps spaced along pipe gantry */}
      {[-60, -30, 0, 30, 60].map((x, idx) => (
        <group key={`gantry-light-${idx}`} position={[x, 3.8, 1.8]}>
          <mesh>
            <sphereGeometry args={[0.15, 8, 8]} />
            <meshBasicMaterial color="#ffa230" />
          </mesh>
          <pointLight
            intensity={2.8}
            distance={22}
            color="#ffa230"
            decay={2.0}
          />
        </group>
      ))}
    </group>
  );
}

/**
 * Horizontal Pressurized Bullet Tank Component
 * Heavy horizontal pressure vessel with hemispherical heads on concrete cradle piers.
 */
function HorizontalBulletTank({
  position,
  rotationY = 0,
  length = 16,
  radius = 3.2,
}: {
  position: [number, number, number];
  rotationY?: number;
  length?: number;
  radius?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Main horizontal cylinder */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, length, 28]} />
        <meshStandardMaterial color="#d8e4f0" roughness={0.32} metalness={0.65} />
      </mesh>

      {/* Left hemispherical head */}
      <mesh position={[-length / 2, 0, 0]} castShadow receiveShadow>
        <sphereGeometry args={[radius, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#d8e4f0" roughness={0.32} metalness={0.65} />
      </mesh>

      {/* Right hemispherical head */}
      <mesh position={[length / 2, 0, 0]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
        <sphereGeometry args={[radius, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#d8e4f0" roughness={0.32} metalness={0.65} />
      </mesh>

      {/* Concrete cradle saddles */}
      <mesh position={[-length * 0.3, -(radius * 0.6), 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, radius * 0.9, radius * 2.2]} />
        <meshStandardMaterial color="#384452" roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[length * 0.3, -(radius * 0.6), 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, radius * 0.9, radius * 2.2]} />
        <meshStandardMaterial color="#384452" roughness={0.8} metalness={0.1} />
      </mesh>
    </group>
  );
}

/**
 * Horton Spherical Gas Storage Tank Component
 * Spherical pressurized gas container elevated on steel pipe columns.
 */
function HortonSphereTank({
  position,
  radius = 9.0,
}: {
  position: [number, number, number];
  radius?: number;
}) {
  const numLegs = 8;
  const legAngles = useMemo(() => {
    const list: number[] = [];
    for (let i = 0; i < numLegs; i++) {
      list.push((i / numLegs) * Math.PI * 2);
    }
    return list;
  }, [numLegs]);

  return (
    <group position={position}>
      {/* Pressure sphere */}
      <mesh position={[0, radius + 2.5, 0]} castShadow receiveShadow>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial color="#cbd8e6" roughness={0.35} metalness={0.68} />
      </mesh>

      {/* Equator walkway ring */}
      <mesh position={[0, radius + 2.5, 0]}>
        <torusGeometry args={[radius + 0.8, 0.15, 8, 32]} />
        <meshStandardMaterial color="#4a5c70" roughness={0.45} metalness={0.75} />
      </mesh>

      {/* Tubular steel support legs */}
      {legAngles.map((angle, idx) => {
        const lx = Math.sin(angle) * (radius * 0.88);
        const lz = Math.cos(angle) * (radius * 0.88);
        return (
          <mesh
            key={idx}
            position={[lx, (radius + 2.5) / 2, lz]}
            castShadow
          >
            <cylinderGeometry args={[0.3, 0.35, radius + 2.5, 12]} />
            <meshStandardMaterial color="#3a4a5c" roughness={0.55} metalness={0.65} />
          </mesh>
        );
      })}
    </group>
  );
}

/**
 * Bulk Cylindrical Crude Oil Storage Tank Component
 * Massive floating roof oil tank with circumferential wind girder.
 */
function BulkOilTank({
  position,
  radius,
  height,
}: {
  position: [number, number, number];
  radius: number;
  height: number;
}) {
  return (
    <group position={position}>
      {/* Main tank cylinder */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, height, 36]} />
        <meshStandardMaterial color="#364556" roughness={0.52} metalness={0.6} />
      </mesh>

      {/* Top wind girder rim */}
      <mesh position={[0, height, 0]}>
        <torusGeometry args={[radius + 0.15, 0.18, 8, 36]} />
        <meshStandardMaterial color="#4a5d72" roughness={0.4} metalness={0.75} />
      </mesh>

      {/* Floating roof recessed deck */}
      <mesh position={[0, height - 0.4, 0]}>
        <cylinderGeometry args={[radius - 0.1, radius - 0.1, 0.2, 36]} />
        <meshStandardMaterial color="#263240" roughness={0.6} metalness={0.5} />
      </mesh>
    </group>
  );
}

/**
 * Roadside Sodium Floodlight Stanchion Component
 * High-mast floodlight pole casting warm sodium light onto the foreground road.
 */
function FloodlightStanchion({
  position,
  rotationY = 0,
  lightColor = "#ffa834",
  lightIntensity = 5.5,
}: {
  position: [number, number, number];
  rotationY?: number;
  lightColor?: string;
  lightIntensity?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Vertical tapered mast */}
      <mesh position={[0, 5.5, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.28, 11, 12]} />
        <meshStandardMaterial color="#3d4c5c" roughness={0.55} metalness={0.7} />
      </mesh>

      {/* Mast head cantilever arm */}
      <mesh position={[0.7, 10.9, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <boxGeometry args={[1.6, 0.15, 0.15]} />
        <meshStandardMaterial color="#3d4c5c" roughness={0.55} metalness={0.7} />
      </mesh>

      {/* Luminaire housing */}
      <mesh position={[1.4, 10.6, 0]}>
        <boxGeometry args={[0.6, 0.25, 0.45]} />
        <meshStandardMaterial color="#242e3a" roughness={0.5} metalness={0.75} />
      </mesh>

      {/* Glowing emitter face */}
      <mesh position={[1.4, 10.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.55, 0.4]} />
        <meshBasicMaterial color={lightColor} />
      </mesh>

      {/* Actual practical light casting ground reflections */}
      <pointLight
        position={[1.4, 10.2, 0]}
        intensity={lightIntensity}
        distance={50}
        color={lightColor}
        decay={2.0}
      />
    </group>
  );
}

/**
 * Industrial Process Hall Component
 * Ground-level enclosure for pumps, compressors, and control units at base of towers.
 */
function ProcessHall({
  position,
  width = 38,
  depth = 14,
  height = 8.5,
}: {
  position: [number, number, number];
  width?: number;
  depth?: number;
  height?: number;
}) {
  return (
    <group position={position}>
      {/* Main building mass */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color="#2e3a48" roughness={0.65} metalness={0.35} />
      </mesh>

      {/* Corrugated industrial roof */}
      <mesh position={[0, height + 0.4, 0]} castShadow>
        <boxGeometry args={[width + 1.2, 0.8, depth + 1.2]} />
        <meshStandardMaterial color="#222c38" roughness={0.7} metalness={0.45} />
      </mesh>

      {/* Equipment roll-up doors */}
      {[-10, 0, 10].map((x, idx) => (
        <mesh key={idx} position={[x, 2.5, depth / 2 + 0.05]}>
          <planeGeometry args={[4.8, 5.0]} />
          <meshStandardMaterial color="#45566a" roughness={0.45} metalness={0.7} />
        </mesh>
      ))}

      {/* Industrial multi-pane window strip */}
      <mesh position={[0, 6.8, depth / 2 + 0.05]}>
        <planeGeometry args={[width - 6, 1.6]} />
        <meshStandardMaterial
          color="#657b92"
          roughness={0.2}
          metalness={0.75}
        />
      </mesh>
    </group>
  );
}

/**
 * Professional 3D Petrochemical Refinery Complex
 * Sited strictly according to docs/GROUND_VISUAL_REFERENCE.md and docs/c7c27c44-83de-4947-985b-24a4d49df491.jpg.
 */
export function IndustrialRefinery() {
  const rootRef = useRef<THREE.Group>(null);
  const beaconsRef = useRef<THREE.Group>(null);

  // Synchronized pulsing aviation warning strobes
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (beaconsRef.current) {
      const pulse = Math.sin(time * 3.8) > 0.15 ? 0.95 : 0.12;
      beaconsRef.current.children.forEach((child) => {
        if ("material" in child) {
          const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
          if (mat) mat.opacity = pulse;
        }
      });
    }
  });

  return (
    <group ref={rootRef}>
      {/* ========================================================================= */}
      {/* 1. FOREGROUND LAYER (z = +5 to +35m)                                      */}
      {/* ========================================================================= */}

      {/* Overhead pipe bridge crossover providing camera descent fly-by parallax */}
      <group position={[18, 0, 32]}>
        {/* Support column left */}
        <mesh position={[-6, 7.5, 0]} castShadow>
          <boxGeometry args={[0.5, 15, 0.5]} />
          <meshStandardMaterial color="#344352" roughness={0.52} metalness={0.7} />
        </mesh>
        {/* Support column right */}
        <mesh position={[6, 7.5, 0]} castShadow>
          <boxGeometry args={[0.5, 15, 0.5]} />
          <meshStandardMaterial color="#344352" roughness={0.52} metalness={0.7} />
        </mesh>
        {/* Overhead gantry cross truss */}
        <mesh position={[0, 14.5, 0]} castShadow>
          <boxGeometry args={[13.5, 1.4, 2.0]} />
          <meshStandardMaterial color="#2c3846" roughness={0.58} metalness={0.72} />
        </mesh>
        {/* Pipes running through gantry */}
        {[-0.6, 0, 0.6].map((zOff, i) => (
          <mesh key={i} position={[0, 14.8, zOff]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.28, 0.28, 30, 16]} />
            <meshStandardMaterial color="#5e7388" roughness={0.34} metalness={0.75} />
          </mesh>
        ))}
      </group>

      {/* Roadside floodlight stanchions */}
      <FloodlightStanchion
        position={[-22, 0, 16]}
        rotationY={0.3}
        lightColor="#ffa834"
        lightIntensity={5.5}
      />
      <FloodlightStanchion
        position={[24, 0, 18]}
        rotationY={-0.3}
        lightColor="#ffa834"
        lightIntensity={5.5}
      />

      {/* Industrial perimeter security fence with steel posts */}
      <group position={[0, 0, 20]}>
        {[-54, -36, -18, 0, 18, 36, 54].map((x, idx) => (
          <mesh key={idx} position={[x, 1.5, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 3.0, 8]} />
            <meshStandardMaterial color="#425364" roughness={0.55} metalness={0.7} />
          </mesh>
        ))}
        {/* Top tension cable */}
        <mesh position={[0, 2.9, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 110, 8]} />
          <meshStandardMaterial color="#55697d" roughness={0.45} metalness={0.75} />
        </mesh>
        {/* Mid rail */}
        <mesh position={[0, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 110, 8]} />
          <meshStandardMaterial color="#55697d" roughness={0.45} metalness={0.75} />
        </mesh>
      </group>

      {/* ========================================================================= */}
      {/* 2. MIDGROUND LAYER: HERO DISTILLATION UNIT & PIPE CORRIDOR                */}
      {/* ========================================================================= */}

      {/* Multi-Tier Structural Pipe Rack across entire complex (z = -28) */}
      <MultiTierPipeRack xStart={-90} xEnd={90} zPos={-28} bentSpacing={15} />

      {/* HERO DISTILLATION COLUMN (Anchoring FIRE_ORIGIN) */}
      <DistillationColumn
        position={[-5, 0, -38]}
        height={48}
        radius={2.8}
        catwalkElevations={[8, 16, 24, 32, 40]}
        color="#54677d"
        hasCatwalkLights
      />

      {/* West Process Tower 2 */}
      <DistillationColumn
        position={[-18, 0, -42]}
        height={40}
        radius={2.2}
        catwalkElevations={[8, 16, 24, 32]}
        color="#48596c"
        hasCatwalkLights
      />

      {/* East Stripper Column 3 */}
      <DistillationColumn
        position={[10, 0, -44]}
        height={44}
        radius={2.4}
        catwalkElevations={[9, 18, 27, 36]}
        color="#4a5c70"
        hasCatwalkLights
      />

      {/* HERO FAILURE MANIFOLD (Anchored at FIRE_ORIGIN: [-5, 17.5, -38]) */}
      <group position={[-5, 17.5, -38]}>
        {/* Main manifold header sitting on catwalk in front of column */}
        <mesh position={[0, 0, 3.3]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.42, 0.42, 5.2, 16]} />
          <meshStandardMaterial color="#8ca4be" roughness={0.28} metalness={0.85} />
        </mesh>
        {/* Riser junction tee */}
        <mesh position={[0, 0.3, 3.3]}>
          <cylinderGeometry args={[0.4, 0.4, 1.8, 16]} />
          <meshStandardMaterial color="#7a92aa" roughness={0.3} metalness={0.82} />
        </mesh>
        {/* Flanged connection joints */}
        <mesh position={[1.6, 0, 3.3]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.62, 0.62, 0.25, 16]} />
          <meshStandardMaterial color="#55697d" roughness={0.35} metalness={0.8} />
        </mesh>
        <mesh position={[-1.6, 0, 3.3]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.62, 0.62, 0.25, 16]} />
          <meshStandardMaterial color="#55697d" roughness={0.35} metalness={0.8} />
        </mesh>
        {/* High-pressure emergency shutoff valve handwheel */}
        <mesh position={[0, 1.1, 3.3]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.06, 8, 16]} />
          <meshStandardMaterial color="#d4281c" roughness={0.4} metalness={0.75} />
        </mesh>
        {/* Warning failure status beacon at origin */}
        <mesh position={[0, 1.6, 3.3]}>
          <sphereGeometry args={[0.18, 8, 8]} />
          <meshBasicMaterial color="#ff9900" />
        </mesh>
      </group>

      {/* Horizontal Pressurized Bullet Storage Tanks (LPG/Propane Bullets) */}
      <HorizontalBulletTank position={[-32, 4.2, -34]} rotationY={0.15} length={16} radius={3.2} />
      <HorizontalBulletTank position={[28, 4.2, -32]} rotationY={-0.2} length={16} radius={3.2} />

      {/* Ground-level operational Process / Compressor Hall */}
      <ProcessHall position={[-6, 0, -52]} width={42} depth={15} height={8.5} />

      {/* ========================================================================= */}
      {/* 3. BACKGROUND LAYER: SMOKESTACK, FLARE STACK, BULK TANKS (z = -65 to -140)*/}
      {/* ========================================================================= */}

      {/* Hero 75m Tapered Concrete Industrial Smokestack */}
      <TaperedSmokestack position={[-42, 0, -70]} height={75} baseRadius={5.4} topRadius={3.4} />

      {/* Structural Lattice Flare Stack (East background) */}
      <group position={[44, 0, -75]}>
        <mesh position={[0, 31, 0]} castShadow>
          <cylinderGeometry args={[1.2, 2.4, 62, 16]} />
          <meshStandardMaterial color="#3c4c5e" roughness={0.45} metalness={0.75} />
        </mesh>
        {/* Catwalk platforms */}
        {[20, 40, 58].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]}>
            <cylinderGeometry args={[2.5, 2.5, 0.4, 16]} />
            <meshStandardMaterial color="#283442" roughness={0.6} metalness={0.65} />
          </mesh>
        ))}
      </group>

      {/* Horton Spherical Gas Storage Tanks */}
      <HortonSphereTank position={[-68, 0, -85]} radius={9.5} />
      <HortonSphereTank position={[72, 0, -90]} radius={9.5} />

      {/* Flanking Bulk Crude Oil Storage Tanks */}
      <BulkOilTank position={[-98, 0, -98]} radius={15} height={17} />
      <BulkOilTank position={[-138, 0, -125]} radius={18} height={20} />
      <BulkOilTank position={[102, 0, -95]} radius={15} height={17} />
      <BulkOilTank position={[142, 0, -125]} radius={18} height={20} />

      {/* ========================================================================= */}
      {/* 4. BALANCED PRACTICAL LIGHTING MATRIX                                      */}
      {/* ========================================================================= */}

      {/* High-power cool white floodlight aimed at Hero Distillation Column */}
      <pointLight
        position={[-5, 24, -20]}
        intensity={8.0}
        distance={75}
        color="#dbe8ff"
        decay={2.0}
      />

      {/* Warm golden sodium floodlight illuminating FIRE_ORIGIN failure point */}
      <pointLight
        position={[-5, 17.5, -28]}
        intensity={8.5}
        distance={60}
        color="#ffa832"
        decay={2.0}
      />

      {/* Ground-level sodium floodlight casting specular reflections on wet tarmac */}
      <pointLight
        position={[-5, 4.0, -14]}
        intensity={6.5}
        distance={55}
        color="#ff9520"
        decay={2.0}
      />

      {/* West cluster task illumination */}
      <pointLight
        position={[-22, 18, -28]}
        intensity={5.5}
        distance={65}
        color="#ffa230"
        decay={2.0}
      />

      {/* East cluster task illumination */}
      <pointLight
        position={[16, 20, -30]}
        intensity={5.8}
        distance={65}
        color="#d2e4ff"
        decay={2.0}
      />

      {/* Smokestack base illumination */}
      <pointLight
        position={[-42, 14, -52]}
        intensity={5.5}
        distance={65}
        color="#ff9826"
        decay={2.0}
      />

      {/* Synchronized Aviation Warning Strobes */}
      <group ref={beaconsRef}>
        {/* Central Hero Column summit */}
        <mesh position={[-5, 48.6, -38]}>
          <sphereGeometry args={[0.55, 12, 12]} />
          <meshBasicMaterial color="#ff1818" transparent opacity={0.95} />
        </mesh>

        {/* West Tower summit */}
        <mesh position={[-18, 40.5, -42]}>
          <sphereGeometry args={[0.48, 12, 12]} />
          <meshBasicMaterial color="#ff2218" transparent opacity={0.9} />
        </mesh>

        {/* East Column summit */}
        <mesh position={[10, 44.5, -44]}>
          <sphereGeometry args={[0.48, 12, 12]} />
          <meshBasicMaterial color="#ff2218" transparent opacity={0.9} />
        </mesh>

        {/* Smokestack dual red warning beacons */}
        <mesh position={[-42, 75.8, -70]}>
          <sphereGeometry args={[0.7, 12, 12]} />
          <meshBasicMaterial color="#ff1111" transparent opacity={0.95} />
        </mesh>
        <mesh position={[-42, 51.5, -70]}>
          <sphereGeometry args={[0.55, 12, 12]} />
          <meshBasicMaterial color="#ff1111" transparent opacity={0.9} />
        </mesh>

        {/* East Flare Stack summit */}
        <mesh position={[44, 62.5, -75]}>
          <sphereGeometry args={[0.5, 12, 12]} />
          <meshBasicMaterial color="#ff1818" transparent opacity={0.9} />
        </mesh>
      </group>

      {/* ========================================================================= */}
      {/* 5. LOGICAL SPATIAL ANCHORS                                                */}
      {/* ========================================================================= */}
      <group position={FIRE_ORIGIN} name="FIRE_ORIGIN" />
      <group position={SMOKE_ORIGIN} name="SMOKE_ORIGIN" />
      <group position={THERMAL_SCAN_TARGET} name="THERMAL_SCAN_TARGET" />
      <group position={EMERGENCY_LIGHTS_ORIGIN} name="EMERGENCY_LIGHTS_ORIGIN" />
      <group position={INSPECTION_TARGET} name="INSPECTION_TARGET" />
    </group>
  );
}

export default IndustrialRefinery;
