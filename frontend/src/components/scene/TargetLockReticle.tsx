"use client";

import React, { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import {
  activePrimaryHotspotWorldPosition,
  activeSatelliteSensorWorldPosition,
} from "@/config/hotspots.config";
import { getIndiaLocalPosition, INDIA_TARGET } from "@/config/target.config";
import { scrollStore } from "@/lib/three/scrollStore";

type LockStatus = "ACQUIRING" | "ALIGNING" | "LOCKED";

export function TargetLockReticle() {
  const groupRef = useRef<THREE.Group>(null);
  const arcsRef = useRef<THREE.Group>(null);
  const bracketsRef = useRef<THREE.Group>(null);

  const [opacity, setOpacity] = useState(0);
  const [lockStatus, setLockStatus] = useState<LockStatus>("ACQUIRING");
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [slantRangeKm, setSlantRangeKm] = useState<string>("1,134");
  const [beamActive, setBeamActive] = useState<boolean>(false);

  // Local position on Earth surface
  const localPos = useMemo(() => getIndiaLocalPosition(2.0), []);

  // Surface tangential orientation
  const quaternion = useMemo(() => {
    const normal = localPos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal
    );
  }, [localPos]);

  useFrame((state) => {
    if (!groupRef.current) return;

    // 1. World position of target
    groupRef.current.getWorldPosition(activePrimaryHotspotWorldPosition);

    // 2. Compute true surface normal in world space from Earth center
    const earthCenter = new THREE.Vector3(1.4, -1.6, 0.0);
    const worldNormal = new THREE.Vector3()
      .subVectors(activePrimaryHotspotWorldPosition, earthCenter)
      .normalize();
    const toCamera = new THREE.Vector3()
      .subVectors(state.camera.position, activePrimaryHotspotWorldPosition)
      .normalize();
    const facingDot = worldNormal.dot(toCamera);

    // 3. Scroll progress modulation:
    const p = scrollStore.getSmoothed();
    if (p >= 0.88) {
      if (groupRef.current) groupRef.current.visible = false;
      return;
    }

    const fadeOut = 1.0 - THREE.MathUtils.smoothstep(p, 0.80, 0.86);
    const scrollFactor = THREE.MathUtils.smoothstep(p, 0.60, 0.80) * fadeOut;
    const facingFactor = THREE.MathUtils.smoothstep(facingDot, 0.0, 0.25);

    const targetAlpha = scrollFactor * facingFactor;
    setOpacity((prev) => THREE.MathUtils.lerp(prev, targetAlpha, 0.2));

    // Beam active state (p >= 0.91 triggers beam and reduced UI density)
    const isBeam = p >= 0.91;
    if (isBeam !== beamActive) setBeamActive(isBeam);

    // 4. Acquisition sequence: 0% → 42% → 67% → 89% → 100%
    let newStatus: LockStatus = "ACQUIRING";
    let newPercent = 0;

    if (p < 0.68) {
      newStatus = "ACQUIRING";
      newPercent = 0;
    } else if (p < 0.76) {
      newStatus = "ACQUIRING";
      newPercent = 42;
    } else if (p < 0.83) {
      newStatus = "ALIGNING";
      newPercent = 67;
    } else if (p < 0.90) {
      newStatus = "ALIGNING";
      newPercent = 89;
    } else {
      newStatus = "LOCKED";
      newPercent = 100;
    }

    if (newStatus !== lockStatus) setLockStatus(newStatus);
    if (newPercent !== progressPercent) setProgressPercent(newPercent);

    // 5. Slant range computation from satellite sensor to target
    if (
      activeSatelliteSensorWorldPosition.lengthSq() > 0 &&
      activePrimaryHotspotWorldPosition.lengthSq() > 0
    ) {
      const dist = activeSatelliteSensorWorldPosition.distanceTo(
        activePrimaryHotspotWorldPosition
      );
      const km = Math.round(dist * 1000);
      const str = km.toLocaleString();
      if (str !== slantRangeKm) setSlantRangeKm(str);
    }

    // 6. Reticle animations:
    if (arcsRef.current) {
      if (newPercent < 100) {
        arcsRef.current.rotation.z += 0.03;
      } else {
        arcsRef.current.rotation.z = THREE.MathUtils.lerp(
          arcsRef.current.rotation.z,
          Math.PI / 4,
          0.12
        );
      }
    }

    if (bracketsRef.current) {
      const clampScale = THREE.MathUtils.lerp(1.35, 1.0, newPercent / 100);
      bracketsRef.current.scale.set(clampScale, clampScale, 1);
    }
  });

  if (opacity <= 0.01) return <group ref={groupRef} position={localPos} />;

  // Thermal anomaly colors (red/orange on globe, NOT dominant green)
  const isLocked = progressPercent === 100;
  const thermalArcColor = isLocked ? "#ff5500" : "#f97316";
  const thermalBracketColor = isLocked ? "#ea580c" : "#fdba74";

  return (
    <group ref={groupRef} position={localPos} quaternion={quaternion}>
      {/* 3D Sensor Lock Reticle Geometry in Thermal Red/Orange */}
      <group visible={opacity > 0.01}>
        {/* 4 Sensor Arcs rotating during acquisition */}
        <group ref={arcsRef}>
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((startAngle, i) => (
            <mesh key={i}>
              <ringGeometry
                args={[
                  0.104,
                  0.116,
                  32,
                  1,
                  startAngle + 0.12,
                  Math.PI / 2 - 0.24,
                ]}
              />
              <meshBasicMaterial
                color={thermalArcColor}
                transparent
                opacity={opacity * (isLocked ? 0.95 : 0.7)}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>

        {/* 4 Corner Hairline Brackets clamping inward */}
        <group ref={bracketsRef}>
          {[
            { x: 0.115, y: 0.115 },
            { x: -0.115, y: 0.115 },
            { x: -0.115, y: -0.115 },
            { x: 0.115, y: -0.115 },
          ].map((bracket, i) => (
            <group key={i} position={[bracket.x, bracket.y, 0]}>
              {/* Horizontal line */}
              <mesh position={[(bracket.x > 0 ? -0.012 : 0.012), 0, 0]}>
                <planeGeometry args={[0.024, 0.0035]} />
                <meshBasicMaterial
                  color={thermalBracketColor}
                  transparent
                  opacity={opacity * 0.9}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
              {/* Vertical line */}
              <mesh position={[0, (bracket.y > 0 ? -0.012 : 0.012), 0]}>
                <planeGeometry args={[0.0035, 0.024]} />
                <meshBasicMaterial
                  color={thermalBracketColor}
                  transparent
                  opacity={opacity * 0.9}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Outer Precision Reticle Ring */}
        <mesh>
          <ringGeometry args={[0.132, 0.138, 64]} />
          <meshBasicMaterial
            color={thermalArcColor}
            transparent
            opacity={opacity * (isLocked ? 0.85 : 0.45)}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Target Lock Telemetry HUD Annotation — Restrained & Secondary */}
      {opacity > 0.02 && (
        <Html
          position={[0.16, 0.03, 0.02]}
          center={false}
          distanceFactor={5.5}
          className="pointer-events-none select-none z-50"
          style={{
            opacity: opacity,
            display: opacity > 0.02 ? "block" : "none",
          }}
        >
          {beamActive ? (
            /* Reduced UI Density during Sensor Beam */
            <div className="relative pl-3 font-mono whitespace-nowrap bg-black/90 backdrop-blur-md border-l-2 border-white p-2.5 rounded-r shadow-2xl">
              <div className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#ffffff] animate-pulse" />
                <span className="text-[9.5px] font-bold tracking-[0.26em] text-white">
                  SENSOR ACTIVE
                </span>
              </div>
              <div className="text-[8px] tracking-[0.22em] text-emerald-400 font-medium mt-1 pl-3.5">
                TARGET LOCKED
              </div>
              <div className="text-[7.5px] tracking-[0.2em] text-zinc-300 uppercase mt-0.5 pl-3.5 flex items-center gap-2">
                <span className="inline-block h-1 w-1 rounded-full bg-orange-400 animate-ping" />
                <span>THERMAL SCAN</span>
              </div>
            </div>
          ) : (
            /* Full Acquisition & Tracking Telemetry */
            <div className="relative pl-3 font-mono whitespace-nowrap bg-black/85 backdrop-blur-sm border-l-2 border-orange-500 p-2.5 rounded-r shadow-2xl">
              {/* Header: Region & Coordinates */}
              <div className="flex items-center gap-2 text-white font-sans text-[10.5px] tracking-[0.24em] font-medium">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]" />
                <span>JHARKHAND / THERMAL ANOMALY</span>
              </div>
              <div className="text-[7px] text-zinc-400 tracking-[0.2em] mt-0.5">
                LAT {INDIA_TARGET.latitude.toFixed(4)}° N LON {INDIA_TARGET.longitude.toFixed(4)}° E
              </div>

              {/* Lock Sequence Status */}
              <div className="mt-2 pt-1.5 border-t border-zinc-800">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      isLocked
                        ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                        : "bg-amber-400 animate-pulse"
                    }`}
                  />
                  <span
                    className={`text-[9px] font-bold tracking-[0.24em] ${
                      isLocked ? "text-emerald-300" : "text-amber-300"
                    }`}
                  >
                    {lockStatus === "LOCKED"
                      ? "TARGET LOCKED"
                      : lockStatus === "ALIGNING"
                      ? "SATELLITE ALIGNING"
                      : "TARGET ACQUISITION"}
                  </span>
                  <span className="text-[8px] font-mono tracking-[0.16em] text-zinc-300">
                    [{progressPercent}%]
                  </span>
                </div>

                {/* Slant range & sensor state */}
                <div className="flex items-center gap-3 text-[7px] tracking-[0.18em] text-zinc-400 mt-0.5 pl-3.5">
                  <span>SLANT RNG: {slantRangeKm} KM</span>
                  <span>SENSOR: {isLocked ? "TIRS-LOCKED" : "SLEWING"}</span>
                </div>
              </div>
            </div>
          )}
        </Html>
      )}
    </group>
  );
}

export default TargetLockReticle;
