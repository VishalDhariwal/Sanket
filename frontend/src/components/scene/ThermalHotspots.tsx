"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  THERMAL_HOTSPOTS,
  ThermalHotspotConfig,
  activePrimaryHotspotWorldPosition,
} from "@/config/hotspots.config";
import { latLonToVector3 } from "@/lib/geo/coordinates";
import { scrollStore } from "@/lib/three/scrollStore";

interface HotspotItemProps {
  config: ThermalHotspotConfig;
  onPrimaryUpdate?: (pos: THREE.Vector3) => void;
}

function HotspotPoint({ config }: HotspotItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Group>(null);
  const haloMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const midMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const coreMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const opacityRef = useRef(0);

  const isPrimary = config.isPrimary;
  const radius = 2.0;

  // Local position on Earth's surface (altitude 0.010 elevates above terrain and cloud layer)
  const localPos = useMemo(
    () => latLonToVector3(config.latitude, config.longitude, radius, 0.010),
    [config.latitude, config.longitude]
  );

  // Surface tangential orientation
  const quaternion = useMemo(() => {
    const normal = localPos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal
    );
  }, [localPos]);

  // Scaled dimensions based on primary vs secondary intensity
  const coreRadius = isPrimary ? 0.008 : 0.004;
  const midRadius = isPrimary ? 0.026 : 0.013;
  const haloRadius = isPrimary ? 0.052 : 0.024;

  useFrame((state) => {
    if (!groupRef.current) return;

    // If this is the primary hotspot, continuously update the global world position
    if (isPrimary) {
      groupRef.current.getWorldPosition(activePrimaryHotspotWorldPosition);
    }

    const p = scrollStore.getSmoothed();

    // Hotspots fade out completely before ground descent and remain hidden during return to orbit
    if (p >= 0.88) {
      groupRef.current.visible = false;
      opacityRef.current = 0;
      return;
    }

    // Check planetary front-facing angle
    const normal = localPos.clone().normalize();
    const parentQuat = groupRef.current.parent?.quaternion || new THREE.Quaternion();
    const worldNormal = normal.clone().applyQuaternion(parentQuat);
    const worldPos = new THREE.Vector3();
    groupRef.current.getWorldPosition(worldPos);
    const toCamera = state.camera.position.clone().sub(worldPos).normalize();
    const facingDot = worldNormal.dot(toCamera);

    // Hotspots are visible from opening orbit (p = 0) and fade out before cloud descent
    const fadeOut = 1.0 - THREE.MathUtils.smoothstep(p, 0.80, 0.88);
    const facingFactor = THREE.MathUtils.smoothstep(facingDot, 0.05, 0.35);

    // Primary point is slightly brighter; secondary points are restrained
    const baseBrightness = isPrimary ? 1.0 : config.intensity * 0.72;
    const targetAlpha = fadeOut * facingFactor * baseBrightness;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, targetAlpha, 0.15);

    const op = opacityRef.current;
    if (op <= 0.005) {
      groupRef.current.visible = false;
      return;
    }

    groupRef.current.visible = true;
    if (haloMatRef.current) haloMatRef.current.opacity = op * (isPrimary ? 0.38 : 0.22);
    if (midMatRef.current) midMatRef.current.opacity = op * (isPrimary ? 0.75 : 0.48);
    if (coreMatRef.current) coreMatRef.current.opacity = op * (isPrimary ? 1.0 : 0.85);

    // Subtle thermal pulse
    if (pulseRef.current) {
      const t = state.clock.getElapsedTime();
      const pulseScale =
        1 + Math.sin(t * config.pulseRate + config.latitude) * (isPrimary ? 0.09 : 0.05);
      pulseRef.current.scale.set(pulseScale, pulseScale, 1);
    }
  });

  return (
    <group ref={groupRef} position={localPos} quaternion={quaternion} visible={false}>
      <group ref={pulseRef}>
        {/* Outer infrared falloff halo */}
        <mesh>
          <ringGeometry args={[midRadius * 0.9, haloRadius, 32]} />
          <meshBasicMaterial
            ref={haloMatRef}
            color="#ef4444"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            polygonOffset
            polygonOffsetFactor={-2}
          />
        </mesh>

        {/* Mid radiant thermal ring */}
        <mesh>
          <ringGeometry args={[coreRadius * 0.85, midRadius, 32]} />
          <meshBasicMaterial
            ref={midMatRef}
            color="#f97316"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            polygonOffset
            polygonOffsetFactor={-2.5}
          />
        </mesh>

        {/* Emissive incandescent core pinpoint */}
        <mesh>
          <circleGeometry args={[coreRadius, 24]} />
          <meshBasicMaterial
            ref={coreMatRef}
            color={isPrimary ? "#ffeedd" : "#ffaa55"}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
            polygonOffset
            polygonOffsetFactor={-3}
          />
        </mesh>
      </group>
    </group>
  );
}

export function ThermalHotspots() {
  return (
    <group>
      {THERMAL_HOTSPOTS.map((hotspot) => (
        <HotspotPoint key={hotspot.id} config={hotspot} />
      ))}
    </group>
  );
}

export default ThermalHotspots;
