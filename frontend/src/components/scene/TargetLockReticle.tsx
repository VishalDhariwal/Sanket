"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { activePrimaryHotspotWorldPosition } from "@/config/hotspots.config";
import { getIndiaLocalPosition } from "@/config/target.config";

/**
 * TargetLockReticle
 *
 * Maintains continuous 3D world-position tracking for the primary Jharkhand anomaly.
 * Visual reticle rendering is centralized in the precision 2D DescentTelemetry HUD
 * to guarantee strict pixel dimensions (170-220px shrinking to 120px) and clean typography.
 */
export function TargetLockReticle() {
  const groupRef = useRef<THREE.Group>(null);
  const localPos = useMemo(() => getIndiaLocalPosition(2.0), []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.getWorldPosition(activePrimaryHotspotWorldPosition);
    }
  });

  return <group ref={groupRef} position={localPos} />;
}

export default TargetLockReticle;

