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

  const localPos = useMemo(
    () => latLonToVector3(config.latitude, config.longitude, radius, 0.010),
    [config.latitude, config.longitude]
  );

  const quaternion = useMemo(() => {
    const normal = localPos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal
    );
  }, [localPos]);

  const coreRadius = isPrimary ? 0.008 : 0.004;
  const midRadius = isPrimary ? 0.026 : 0.013;
  const haloRadius = isPrimary ? 0.052 : 0.024;

  useFrame((state) => {
    if (!groupRef.current) return;

    if (isPrimary) {
      groupRef.current.getWorldPosition(activePrimaryHotspotWorldPosition);
    }

    const p = scrollStore.getSmoothed();

    // Hidden in the opening hero (p < 0.45); active only during India descent (0.45 <= p < 0.88)
    if (p < 0.45 || p >= 0.88) {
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

    // Active during India observation (0.40 <= p < 0.56), smoothly fades out during descent (0.54 to 0.68)
    // so satellite imagery and terrain remain the unblocked hero
    const descentFactor =
      THREE.MathUtils.smoothstep(p, 0.40, 0.52) *
      (1.0 - THREE.MathUtils.smoothstep(p, 0.54, 0.68));
    const facingFactor = THREE.MathUtils.smoothstep(facingDot, 0.0, 0.30);

    const baseBrightness = isPrimary ? 1.0 : (config.intensity * 0.72);
    const targetAlpha = descentFactor * facingFactor * baseBrightness;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, targetAlpha, 0.2);

    const op = opacityRef.current;
    if (op <= 0.005) {
      groupRef.current.visible = false;
      return;
    }

    groupRef.current.visible = true;
    if (haloMatRef.current) haloMatRef.current.opacity = op * (isPrimary ? 0.30 : 0.18);
    if (midMatRef.current) midMatRef.current.opacity = op * (isPrimary ? 0.60 : 0.40);
    if (coreMatRef.current) coreMatRef.current.opacity = op * (isPrimary ? 0.75 : 0.55);

    if (pulseRef.current) {
      const t = state.clock.getElapsedTime();
      const pulseScale = 1 + Math.sin(t * config.pulseRate + config.latitude) * (isPrimary ? 0.09 : 0.05);
      pulseRef.current.scale.set(pulseScale, pulseScale, 1);
    }
  });

  return (
    <group ref={groupRef} position={localPos} quaternion={quaternion} visible={false}>
      <group ref={pulseRef}>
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
          />
        </mesh>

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
          />
        </mesh>

        {/* Core ring — stroke only, transparent center, no opaque white disc */}
        <mesh>
          <ringGeometry args={[coreRadius * 0.35, coreRadius, 24]} />
          <meshBasicMaterial
            ref={coreMatRef}
            color="#ff8c42"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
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
