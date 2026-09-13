"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import Earth from "./Earth";
import Atmosphere from "./Atmosphere";
import GalaxyBackground from "./GalaxyBackground";
import Satellite from "./Satellite";
import CameraRig from "./CameraRig";
import SensorBeam from "./SensorBeam";
import { EARTH_ROTATION, SATELLITE_POSITION } from "@/config/camera.config";
// AtmosphericEntry moved to DOM layer in SanketExperience
// GroundScene (3D refinery) preserved but disabled — ground is now HTML VideoGroundPlate
// import GroundScene from "./GroundScene";
import { scrollStore } from "@/lib/three/scrollStore";

import { useFrame } from "@react-three/fiber";

function SceneDirector() {
  const [showOrbit, setShowOrbit] = React.useState(true);
  const [showBeam, setShowBeam] = React.useState(true);
  const dirLightRef = React.useRef<THREE.DirectionalLight>(null);
  const ambLightRef = React.useRef<THREE.AmbientLight>(null);

  React.useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      // Orbit scene active initially (p < 0.78) and returns during Phase 14 (p >= 1.45)
      setShowOrbit(p < 0.78 || p >= 1.45);
      // Sensor beam active during initial target lock (p < 0.78) AND final hero (p >= 1.50)
      setShowBeam(p < 0.78 || p >= 1.50);
    });
    return unsub;
  }, []);

  useFrame(() => {
    if (dirLightRef.current && ambLightRef.current) {
      // Cinematic western grazing twilight: subtle horizon rim, India in deep blue-hour night
      dirLightRef.current.position.set(-6.5, 1.8, -3.0);
      dirLightRef.current.intensity = 0.9;
      ambLightRef.current.intensity = 0.04;
      ambLightRef.current.color.set(0x06101e);
    }
  });

  return (
    <>
      <CameraRig />

      <group visible={showOrbit}>
        <directionalLight
          ref={dirLightRef}
          position={[-6.5, 1.8, -3.0]}
          intensity={0.9}
          color={0xffeedd}
        />
        <ambientLight ref={ambLightRef} intensity={0.04} color={0x06101e} />

        <group position={EARTH_ROTATION.worldPosition}>
          <Earth />
          <Atmosphere />
        </group>

        <Satellite
          position={SATELLITE_POSITION}
          rotation={[0.15, -0.4, 0.08]}
          scale={0.29}
        />

        <group visible={showBeam}>
          <SensorBeam />
        </group>
        <GalaxyBackground />
      </group>

      {/* Cloud occlusion overlay moved to DOM layer in SanketExperience */}
    </>
  );
}

export function EarthScene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        className="pointer-events-auto"
        camera={{
          position: [-0.4, 0.2, 4.8],
          fov: 45,
          near: 0.1,
          far: 2000,
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.75,
          preserveDrawingBuffer: true,
        }}
        dpr={[1, 1.5]}
        style={{ background: "#050505", pointerEvents: "auto", touchAction: "pan-y" }}
      >
        <Suspense fallback={null}>
          <SceneDirector />

          {/* Restrained bloom capturing sensor aperture flare and ground contact glow */}
          <EffectComposer>
            <Bloom
              intensity={0.4}
              luminanceThreshold={0.55}
              luminanceSmoothing={0.85}
              mipmapBlur
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}

export default EarthScene;
