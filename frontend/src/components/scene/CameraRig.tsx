"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  orbitPositionSpline,
  orbitLookAtSpline,
  groundPositionSpline,
  groundLookAtSpline,
  getCameraFov,
} from "@/config/camera.config";
import { activeTargetWorldPosition } from "@/config/target.config";
import { scrollStore } from "@/lib/three/scrollStore";

export function CameraRig() {
  const { camera } = useThree();
  const smoothedProgressRef = useRef(0);
  const lookAtRef = useRef(new THREE.Vector3(1.4, -1.0, 0.0));

  useFrame((state, delta) => {
    const targetProgress = scrollStore.getTarget();

    if (scrollStore.jumpRequested) {
      smoothedProgressRef.current = targetProgress;
      scrollStore.jumpRequested = false;
    } else {
      // Smooth inertia / damping for heavy cinematic dolly feel
      smoothedProgressRef.current = THREE.MathUtils.damp(
        smoothedProgressRef.current,
        targetProgress,
        4.5,
        delta
      );
    }

    const p = Math.max(0, Math.min(1.72, smoothedProgressRef.current));
    scrollStore.setSmoothed(p);

    let targetPos: THREE.Vector3;
    let targetLookAt: THREE.Vector3;
    let targetFov: number;

    if (p < 0.78) {
      // Orbital descent phase (0.00 to 0.78)
      const orbitT = Math.min(1, p / 0.78);
      targetPos = orbitPositionSpline.getPoint(orbitT);
      const splineLookAt = orbitLookAtSpline.getPoint(orbitT);

      // Lock onto the authoritative Jharkhand target early.
      // Blend starts at p=0.18 (after establishing shot) and is fully locked by p=0.30
      // (before Earth rotation settles at p=0.30). This eliminates any CatmullRom
      // overshoot drift that occurred when the blend started at p=0.44.
      if (p >= 0.18 && activeTargetWorldPosition.lengthSq() > 0) {
        const lockBlend = THREE.MathUtils.smoothstep(p, 0.18, 0.30);
        targetLookAt = new THREE.Vector3().lerpVectors(
          splineLookAt,
          activeTargetWorldPosition,
          lockBlend
        );
      } else {
        targetLookAt = splineLookAt;
      }

      targetFov = getCameraFov(p);
    } else if (p < 1.44) {
      // Ground arrival phase (0.78 to 1.00) & Phase 13 hold/collapse (1.00 to 1.44)
      const groundT = Math.min(1, Math.max(0, (Math.min(1.0, p) - 0.78) / 0.22));
      targetPos = groundPositionSpline.getPoint(groundT);
      targetLookAt = groundLookAtSpline.getPoint(groundT);
      targetFov = getCameraFov(Math.min(1.0, p));
    } else {
      // Phase 14 Return to Orbit (1.44 to 1.72)
      // Camera smoothly ascends through stratospheric clouds and glides into final orbital composition
      const returnT = Math.min(1, Math.max(0, (p - 1.44) / (1.58 - 1.44)));
      const easeT = returnT * returnT * (3 - 2 * returnT);

      // Start: high stratospheric orbital vantage
      const startOrbitPos = new THREE.Vector3(0.55, 0.22, 4.1);
      // Final: expansive orbital composition framing Earth on right, space on left
      const finalOrbitPos = new THREE.Vector3(0.15, 0.35, 5.2);
      targetPos = new THREE.Vector3().lerpVectors(startOrbitPos, finalOrbitPos, easeT);

      const startOrbitLookAt = activeTargetWorldPosition.clone();
      const finalOrbitLookAt = new THREE.Vector3(1.55, -0.45, 0.3);
      targetLookAt = new THREE.Vector3().lerpVectors(startOrbitLookAt, finalOrbitLookAt, easeT);

      targetFov = THREE.MathUtils.lerp(38, 44, easeT);
    }

    // Subtle breathing drift that maintains organic aerospace presence.
    // Fully suppressed during final approach (p=0.60→0.78) so reticle stays centered.
    const time = state.clock.getElapsedTime();
    const approachFade = 1 - THREE.MathUtils.smoothstep(p, 0.60, 0.72); // 1 → 0 during approach
    const driftScale = (p < 0.78 || p >= 1.48 ? 1.0 : 0.2) * approachFade;
    const driftX = Math.sin(time * 0.22) * 0.008 * driftScale;
    const driftY = Math.cos(time * 0.18) * 0.006 * driftScale;
    const driftZ = Math.sin(time * 0.14) * 0.004 * driftScale;

    camera.position.set(
      targetPos.x + driftX,
      targetPos.y + driftY,
      targetPos.z + driftZ
    );

    // Sample LookAt spline target (locked directly to trajectory for zero lag / zero overshoot)
    lookAtRef.current.copy(targetLookAt);
    camera.lookAt(lookAtRef.current);

    // Controlled FOV transition (cinematic telephoto tightening)
    if ("fov" in camera) {
      const perspCamera = camera as THREE.PerspectiveCamera;
      if (Math.abs(perspCamera.fov - targetFov) > 0.01) {
        perspCamera.fov = targetFov;
        perspCamera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

export default CameraRig;
