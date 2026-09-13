"use client";

import React, { useRef, useEffect } from "react";
import { useFrame, useLoader, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/three/scrollStore";
import { EARTH_ROTATION } from "@/config/camera.config";
import IndiaTarget from "./IndiaTarget";
import ThermalHotspots from "./ThermalHotspots";
import TargetLockReticle from "./TargetLockReticle";

export function Earth() {
  const earthGroupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const earthMatRef = useRef<THREE.MeshPhongMaterial>(null);
  const cloudsMatRef = useRef<THREE.MeshPhongMaterial>(null);

  // Manual Drag & Interaction State (Stored in Refs for zero re-renders)
  const isInteractiveRef = useRef(true);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);

  const manualYawRef = useRef(EARTH_ROTATION.initialY);
  const manualPitchRef = useRef(0);

  const velYawRef = useRef(0);
  const velPitchRef = useRef(0);

  const lastPointerPosRef = useRef({ x: 0, y: 0 });
  const lastPointerTimeRef = useRef(0);

  // Quaternions for smooth cinematic interpolation
  const currentQuatRef = useRef(
    new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0, EARTH_ROTATION.initialY, 0, "YXZ")
    )
  );

  const dayMap = useLoader(THREE.TextureLoader, "/textures/earth_daymap.jpg");
  const nightMap = useLoader(THREE.TextureLoader, "/textures/earth_nightmap.jpg");
  const cloudsMap = useLoader(THREE.TextureLoader, "/textures/earth_clouds.jpg");

  // Improve texture quality
  [dayMap, nightMap, cloudsMap].forEach((tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
  });

  // Global window pointer event listeners for dragging outside mesh boundary
  useEffect(() => {
    const handleWindowPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;

      const now = performance.now();
      const dt = Math.max(1, now - lastPointerTimeRef.current);
      const dx = e.clientX - lastPointerPosRef.current.x;
      const dy = e.clientY - lastPointerPosRef.current.y;

      lastPointerPosRef.current = { x: e.clientX, y: e.clientY };
      lastPointerTimeRef.current = now;

      // Sensitivity: Controlled, heavy, physical, restrained
      const SENSITIVITY_YAW = 0.0038;
      const SENSITIVITY_PITCH = 0.0028;

      manualYawRef.current += dx * SENSITIVITY_YAW;
      // Vertical tilt clamped to +/- 0.45 rad (~25.8 deg) so Earth cannot flip upside down
      manualPitchRef.current = Math.max(
        -0.45,
        Math.min(0.45, manualPitchRef.current + dy * SENSITIVITY_PITCH)
      );

      // Instantaneous frame velocity for smooth physical inertia on release
      const frameScale = 16.67 / dt;
      velYawRef.current = dx * SENSITIVITY_YAW * frameScale * 0.50;
      velPitchRef.current = dy * SENSITIVITY_PITCH * frameScale * 0.50;
    };

    const handleWindowPointerUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        document.body.style.cursor =
          isHoveredRef.current && isInteractiveRef.current ? "grab" : "default";
      }
    };

    window.addEventListener("pointermove", handleWindowPointerMove, { passive: true });
    window.addEventListener("pointerup", handleWindowPointerUp, { passive: true });
    window.addEventListener("pointercancel", handleWindowPointerUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerup", handleWindowPointerUp);
      window.removeEventListener("pointercancel", handleWindowPointerUp);
      document.body.style.cursor = "default";
    };
  }, []);

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    isHoveredRef.current = true;
    if (isInteractiveRef.current && !isDraggingRef.current) {
      document.body.style.cursor = "grab";
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    isHoveredRef.current = false;
    if (!isDraggingRef.current) {
      document.body.style.cursor = "default";
    }
  };

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    if (!isInteractiveRef.current) return;
    e.stopPropagation();
    isDraggingRef.current = true;
    lastPointerPosRef.current = { x: e.clientX, y: e.clientY };
    lastPointerTimeRef.current = performance.now();
    velYawRef.current = 0;
    velPitchRef.current = 0;
    document.body.style.cursor = "grabbing";
  };

  useFrame((state, delta) => {
    const p = scrollStore.getSmoothed();
    const time = state.clock.getElapsedTime();

    // ----------------------------------------------------
    // 1. Interaction State & Cinematic Takeover Window
    // ----------------------------------------------------
    // Interactive in opening free orbit (p < 0.06) or in settled final hero (p >= 1.65)
    const isInteractive = p < 0.06 || p >= 1.65;
    isInteractiveRef.current = isInteractive;

    if (!isInteractive && isDraggingRef.current) {
      isDraggingRef.current = false;
      document.body.style.cursor = "default";
    }

    // ----------------------------------------------------
    // 2. Physical Inertia & Damping
    // ----------------------------------------------------
    if (!isDraggingRef.current) {
      if (Math.abs(velYawRef.current) > 0.00002) {
        manualYawRef.current += velYawRef.current;
        velYawRef.current *= 0.90; // Smooth physical deceleration
      } else {
        velYawRef.current = 0;
      }

      if (Math.abs(velPitchRef.current) > 0.00002) {
        manualPitchRef.current = Math.max(
          -0.45,
          Math.min(0.45, manualPitchRef.current + velPitchRef.current)
        );
        velPitchRef.current *= 0.90;
      } else {
        velPitchRef.current = 0;
      }

      // Automatic idle planetary rotation (~2x faster idle speed: 0.030 rad/s)
      // Smooth, frame-rate independent via delta; fades cleanly as scroll targeting takes over (p < 0.25)
      if (p < 0.25 || p >= 1.65) {
        const safeDelta = Math.min(delta, 0.1);
        const idleFade = THREE.MathUtils.clamp(1 - p / 0.25, 0, 1);
        manualYawRef.current += safeDelta * 0.030 * idleFade;
      }
    }

    // ----------------------------------------------------
    // 3. Single Authoritative Earth Orientation Pipeline
    // ----------------------------------------------------
    // Manual orientation from user interaction
    const manualEuler = new THREE.Euler(
      manualPitchRef.current,
      manualYawRef.current,
      0,
      "YXZ"
    );
    const manualQuat = new THREE.Quaternion().setFromEuler(manualEuler);

    // Scripted orientation according to cinematic mission timeline:
    // Authoritative India-facing planetary orientation (3.26 rad)
    const scriptedEuler = new THREE.Euler(0, EARTH_ROTATION.targetY, 0, "YXZ");
    const scriptedQuat = new THREE.Quaternion().setFromEuler(scriptedEuler);

    // Smooth spherical slerp blend from manual orientation to India target
    // Blend begins smoothly the moment mission scroll begins (0.0 to 0.30)
    const blendT = THREE.MathUtils.smoothstep(p, 0.0, 0.30);

    // In locked cinematic zone (p >= 0.30 up to final hero), keep manual angles synced for smooth reverse scroll
    if (p >= 0.30 && p < 1.65) {
      manualYawRef.current = EARTH_ROTATION.targetY;
      manualPitchRef.current = 0;
    }

    const targetQuat = new THREE.Quaternion();
    targetQuat.slerpQuaternions(manualQuat, scriptedQuat, blendT);
    currentQuatRef.current.copy(targetQuat);

    // Apply orientation to Earth group (zero auto-spin, completely stable when idle)
    if (earthGroupRef.current) {
      earthGroupRef.current.quaternion.copy(targetQuat);
    }

    // Cloud layer follows planetary orientation with an extremely slow, subtle atmospheric drift
    if (cloudsRef.current) {
      const cloudsDrift = time * 0.0012 + 0.04;
      const driftQuat = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        cloudsDrift
      );
      const cloudTargetQuat = targetQuat.clone().multiply(driftQuat);
      cloudsRef.current.quaternion.copy(cloudTargetQuat);
    }

    // ----------------------------------------------------
    // 4. Night Orbit: Warm golden city lights & cloud density
    // ----------------------------------------------------
    if (earthMatRef.current) {
      earthMatRef.current.emissive.set(0xffc266); // Warm golden amber city lights
      earthMatRef.current.emissiveIntensity = 2.8; // High readability against dark night side
    }

    if (cloudsMatRef.current) {
      cloudsMatRef.current.opacity = 0.18; // Soft readable atmospheric clouds
    }
  });

  return (
    <group>
      {/* Rotating Earth Group: contains planetary body, targeting system, thermal anomalies, and lock reticle */}
      <group ref={earthGroupRef}>
        <mesh
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onPointerDown={handlePointerDown}
        >
          <sphereGeometry args={[2, 128, 128]} />
          <meshPhongMaterial
            ref={earthMatRef}
            map={dayMap}
            emissiveMap={nightMap}
            emissive={new THREE.Color(0xffc266)}
            emissiveIntensity={2.8}
            shininess={32}
            specular={new THREE.Color(0x244060)}
          />
        </mesh>

        {/* India Geospatial Targeting System */}
        <IndiaTarget />

        {/* Thermal Hotspots Cluster across Indian subcontinent */}
        <ThermalHotspots />

        {/* Satellite Target Lock Reticle & Acquisition Sequence */}
        <TargetLockReticle />
      </group>

      {/* Cloud Layer with independent differential rotation */}
      <mesh ref={cloudsRef} scale={1.008}>
        <sphereGeometry args={[2, 128, 128]} />
        <meshPhongMaterial
          ref={cloudsMatRef}
          map={cloudsMap}
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

export default Earth;
