"use client";

import React, { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import {
  activePrimaryHotspotWorldPosition,
  activeSatelliteSensorWorldPosition,
} from "@/config/hotspots.config";
import { activeTargetWorldPosition } from "@/config/target.config";
import { scrollStore } from "@/lib/three/scrollStore";

interface SatelliteProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

export function Satellite({
  position = [1.15, 0.58, 2.2],
  rotation = [0.2, -0.55, 0.12],
  scale = 0.52,
}: SatelliteProps) {
  const rootRef = useRef<THREE.Group>(null);
  const driftRef = useRef<THREE.Group>(null);
  const sensorApertureRef = useRef<THREE.Group>(null);

  const { scene } = useGLTF("/models/satellite.glb");

  const cruiseQuat = useMemo(() => {
    return new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation));
  }, [rotation]);

  const currentAttitude = useRef(cruiseQuat.clone());
  const hasInitRef = useRef(false);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    // Compute bounding box to normalize scale and center the pivot accurately
    const box = new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    const maxDim = Math.max(size.x, size.y, size.z);
    const normScale = maxDim > 0 ? 1 / maxDim : 1;

    // Center pivot on the satellite bus (which is already at 0, 0, 0 in GLB space)
    clone.position.set(0, 0, 0);

    // Physical sensor aperture on Landsat 8 nadir instrument deck (+X)
    const sensorAnchor = new THREE.Group();
    sensorAnchor.name = "PhysicalSensorApertureAnchor";
    sensorAnchor.position.set(2.48, 0.0, 0.0);
    clone.add(sensorAnchor);
    sensorApertureRef.current = sensorAnchor;

    // Refine PBR materials for realistic aerospace look (gold MLI foil, solar cells, chassis)
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (mesh.material) {
          const materials = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];

          materials.forEach((mat) => {
            if (mat instanceof THREE.MeshStandardMaterial) {
              const name = mat.name.toLowerCase();

              if (name.includes("gold") || name.includes("bronze")) {
                mat.metalness = 0.92;
                mat.roughness = 0.22;
                mat.envMapIntensity = 1.5;
              } else if (name.includes("solar")) {
                mat.metalness = 0.85;
                mat.roughness = 0.18;
                mat.envMapIntensity = 1.3;
              } else if (name.includes("silver") || name.includes("white")) {
                mat.metalness = 0.75;
                mat.roughness = 0.3;
              } else {
                mat.metalness = 0.8;
                mat.roughness = 0.35;
              }
            }
          });
        }
      }
    });

    const wrapper = new THREE.Group();
    wrapper.scale.setScalar(normScale);
    wrapper.add(clone);
    return wrapper;
  }, [scene]);

  useFrame((state, delta) => {
    if (!rootRef.current || !driftRef.current) return;

    const t = state.clock.getElapsedTime();
    const p = scrollStore.getSmoothed();

    // 1. Subtle micro-drifts for living aerospace presence
    const driftY = Math.sin(t * 0.45) * 0.012;
    const driftX = Math.cos(t * 0.35) * 0.008;
    const driftZ = Math.sin(t * 0.25) * 0.006;
    driftRef.current.position.set(driftX, driftY, driftZ);

    if (p >= 1.45) {
      // Phase 14 Return to Orbit:
      const enterT = THREE.MathUtils.smoothstep(p, 1.54, 1.64);
      const offscreenPos = new THREE.Vector3(2.8, 1.2, 2.7);
      const finalHeroPos = new THREE.Vector3(2.20, 0.45, 2.8);
      rootRef.current.position.lerpVectors(offscreenPos, finalHeroPos, enterT);

      // Controlled aerospace attitude: aim sensor payload (-X) toward India
      const satWorldPos = new THREE.Vector3();
      rootRef.current.getWorldPosition(satWorldPos);
      const toTarget = activeTargetWorldPosition.clone().sub(satWorldPos).normalize();
      const localSensorAxis = new THREE.Vector3(-1, 0, 0);
      const pointQuat = new THREE.Quaternion().setFromUnitVectors(localSensorAxis, toTarget);
      const rollQuat = new THREE.Quaternion().setFromAxisAngle(toTarget, 0.45);
      pointQuat.multiply(rollQuat);

      currentAttitude.current.slerp(pointQuat, 0.08);
      driftRef.current.quaternion.copy(currentAttitude.current);
    } else {
      rootRef.current.position.set(...position);

      // 2. Sensor Payload Attitude: nadir aperture (-X) points directly toward India
      const satWorldPos = new THREE.Vector3();
      rootRef.current.getWorldPosition(satWorldPos);

      const targetPos =
        p >= 0.50 && activePrimaryHotspotWorldPosition.lengthSq() > 0
          ? activePrimaryHotspotWorldPosition
          : activeTargetWorldPosition;

      if (targetPos.lengthSq() > 0) {
        const toTarget = targetPos.clone().sub(satWorldPos).normalize();
        // Nadir sensor aperture / nozzle is along local -X
        const localSensorAxis = new THREE.Vector3(-1, 0, 0);
        // Solar array extends along local -Y, +Z
        const localWingAxis = new THREE.Vector3(0, -0.65, 0.76).normalize();

        // Align sensor optical axis with target
        const baseQuat = new THREE.Quaternion().setFromUnitVectors(localSensorAxis, toTarget);

        // Desired wing direction: pointing upward and left into deep space
        const desiredWing = new THREE.Vector3(-0.6, 0.8, -0.2).normalize();
        const projectedWing = desiredWing
          .clone()
          .sub(toTarget.clone().multiplyScalar(desiredWing.dot(toTarget)))
          .normalize();

        const currentWing = localWingAxis.clone().applyQuaternion(baseQuat);
        const twistQuat = new THREE.Quaternion().setFromUnitVectors(currentWing, projectedWing);
        const pointQuat = twistQuat.multiply(baseQuat);

        // Snap immediately on first frame to eliminate initial attitude lag
        if (!hasInitRef.current) {
          currentAttitude.current.copy(pointQuat);
          hasInitRef.current = true;
        } else {
          currentAttitude.current.slerp(pointQuat, 0.08);
        }
      } else {
        currentAttitude.current.slerp(cruiseQuat, 0.08);
      }
      driftRef.current.quaternion.copy(currentAttitude.current);
    }

    // 3. Update root and drift world matrices and capture authoritative sensor aperture world position
    if (rootRef.current) {
      rootRef.current.updateWorldMatrix(true, true);
    }
    if (sensorApertureRef.current) {
      sensorApertureRef.current.getWorldPosition(activeSatelliteSensorWorldPosition);
    }
  });

  return (
    <group ref={rootRef} position={position}>
      <group ref={driftRef} scale={scale}>
        {/* Dedicated rim light to accentuate aerospace contours */}
        <pointLight
          position={[-1.2, 1.0, -0.8]}
          intensity={0.6}
          color="#a5c9eb"
          distance={4}
        />
        {/* Earth bounce light on underside sensor bay */}
        <directionalLight
          position={[0.5, -1.5, 0.5]}
          intensity={0.35}
          color="#386b99"
        />
        <primitive object={clonedScene} />

        {/* Authoritative sensor aperture anchor placed exactly on visible nozzle mouth */}
        <group ref={sensorApertureRef} position={[-0.2007, 0.0, 0.0]} />
      </group>
    </group>
  );
}

useGLTF.preload("/models/satellite.glb");

export default Satellite;
