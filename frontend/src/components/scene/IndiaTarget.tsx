"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  activeTargetWorldPosition,
  getIndiaLocalPosition,
} from "@/config/target.config";
import { scrollStore } from "@/lib/three/scrollStore";

export function IndiaTarget() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Group>(null);
  const monitoredGroupRef = useRef<THREE.Group>(null);

  // Materials refs for zero-render opacity modulation
  const ringMat1Ref = useRef<THREE.MeshBasicMaterial>(null);
  const ringMat2Ref = useRef<THREE.MeshBasicMaterial>(null);
  const tickMatsRef = useRef<THREE.MeshBasicMaterial[]>([]);
  const monRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const monCoreMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const monTickMatsRef = useRef<THREE.MeshBasicMaterial[]>([]);

  const opacityRef = useRef(0);
  const monitoredOpacityRef = useRef(0);

  // Local position on Earth's surface (radius 2.0)
  const localPos = useMemo(() => getIndiaLocalPosition(2.0), []);

  // Compute orientation tangential to the spherical surface
  const orientationQuaternion = useMemo(() => {
    const normal = localPos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal
    );
  }, [localPos]);

  useFrame((state) => {
    if (!groupRef.current) return;

    // Continuously update the global target world position
    groupRef.current.getWorldPosition(activeTargetWorldPosition);

    // Front-facing angle check
    const earthCenter = new THREE.Vector3(1.4, -1.6, 0.0);
    const worldNormal = new THREE.Vector3()
      .subVectors(activeTargetWorldPosition, earthCenter)
      .normalize();
    const toCamera = new THREE.Vector3()
      .subVectors(state.camera.position, activeTargetWorldPosition)
      .normalize();
    const facingDot = worldNormal.dot(toCamera);

    // Modulate visibility based on scroll progress and surface angle
    // Fades out before descent (p >= 0.52) so 3D rings do not balloon into camera during zoom
    const p = scrollStore.getSmoothed();
    const scrollFactor =
      THREE.MathUtils.smoothstep(p, 0.28, 0.42) *
      (1.0 - THREE.MathUtils.smoothstep(p, 0.48, 0.53));
    const facingFactor = THREE.MathUtils.smoothstep(facingDot, 0.0, 0.3);

    const targetOpacity = scrollFactor * facingFactor;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, targetOpacity, 0.2);

    // Phase 14: Restrained monitored marker (1.48 to 1.72)
    const monitoredFactor = THREE.MathUtils.smoothstep(p, 1.48, 1.58);
    monitoredOpacityRef.current = THREE.MathUtils.lerp(
      monitoredOpacityRef.current,
      monitoredFactor * facingFactor,
      0.2
    );

    const op = opacityRef.current;
    const monOp = monitoredOpacityRef.current;

    // Direct mutation of materials (Zero React re-renders = zero flicker)
    if (ringRef.current) {
      ringRef.current.visible = op > 0.008;
      if (ringRef.current.visible) {
        if (ringMat1Ref.current) ringMat1Ref.current.opacity = op * 0.65;
        if (ringMat2Ref.current) ringMat2Ref.current.opacity = op * 0.75;
        tickMatsRef.current.forEach((m) => {
          if (m) m.opacity = op * 0.7;
        });
        const t = state.clock.getElapsedTime();
        const pulse = 1 + Math.sin(t * 2.8) * 0.035;
        ringRef.current.scale.set(pulse, pulse, 1);
      }
    }

    if (monitoredGroupRef.current) {
      monitoredGroupRef.current.visible = monOp > 0.008;
      if (monitoredGroupRef.current.visible) {
        if (monRingMatRef.current) monRingMatRef.current.opacity = monOp * 0.75;
        if (monCoreMatRef.current) monCoreMatRef.current.opacity = monOp * 0.90;
        monTickMatsRef.current.forEach((m) => {
          if (m) m.opacity = monOp * 0.7;
        });
      }
    }
  });

  return (
    <group ref={groupRef} position={localPos} quaternion={orientationQuaternion}>
      {/* 3D Geometric Base Reticle in Thermal Red/Orange */}
      <group ref={ringRef} visible={false}>
        {/* Outer thermal anomaly ring */}
        <mesh>
          <ringGeometry args={[0.070, 0.078, 64]} />
          <meshBasicMaterial
            ref={ringMat1Ref}
            color="#ea580c"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Inner thermal radiant ring */}
        <mesh>
          <ringGeometry args={[0.038, 0.044, 48]} />
          <meshBasicMaterial
            ref={ringMat2Ref}
            color="#f97316"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Minimal 4-point thermal hairline ticks */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => {
          const tickLen = 0.020;
          const tickDist = 0.092;
          const x = Math.cos(angle) * tickDist;
          const y = Math.sin(angle) * tickDist;
          return (
            <mesh key={i} position={[x, y, 0]} rotation={[0, 0, angle]}>
              <planeGeometry args={[tickLen, 0.003]} />
              <meshBasicMaterial
                ref={(el) => {
                  if (el) tickMatsRef.current[i] = el;
                }}
                color="#f97316"
                transparent
                opacity={0}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          );
        })}
      </group>

      {/* Phase 14: Restrained Monitored Incident Marker (elevated to z: 0.024 above clouds with polygonOffset to kill z-fighting) */}
      <group ref={monitoredGroupRef} position={[0, 0, 0.024]} visible={false}>
        {/* Outer monitored ring */}
        <mesh>
          <ringGeometry args={[0.018, 0.023, 32]} />
          <meshBasicMaterial
            ref={monRingMatRef}
            color="#3ddc84"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
            polygonOffset
            polygonOffsetFactor={-2}
          />
        </mesh>

        {/* Pinpoint core beacon */}
        <mesh>
          <circleGeometry args={[0.007, 16]} />
          <meshBasicMaterial
            ref={monCoreMatRef}
            color="#3ddc84"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
            polygonOffset
            polygonOffsetFactor={-2}
          />
        </mesh>

        {/* 4 subtle hairline ticks */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => {
          const x = Math.cos(angle) * 0.028;
          const y = Math.sin(angle) * 0.028;
          return (
            <mesh key={i} position={[x, y, 0]} rotation={[0, 0, angle]}>
              <planeGeometry args={[0.007, 0.0018]} />
              <meshBasicMaterial
                ref={(el) => {
                  if (el) monTickMatsRef.current[i] = el;
                }}
                color="#3ddc84"
                transparent
                opacity={0}
                side={THREE.DoubleSide}
                depthWrite={false}
                polygonOffset
                polygonOffsetFactor={-2}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export default IndiaTarget;
