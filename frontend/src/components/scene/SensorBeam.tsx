"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  activePrimaryHotspotWorldPosition,
  activeSatelliteSensorWorldPosition,
} from "@/config/hotspots.config";
import { activeTargetWorldPosition } from "@/config/target.config";
import { scrollStore } from "@/lib/three/scrollStore";

// Volumetric Beam Vertex Shader
const beamVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Phase 08 Narrow Volumetric Halo Fragment Shader
const haloFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 viewDir = normalize(-vPosition);

    float edgeDot = abs(dot(viewDir, vNormal));
    float radialProfile = exp(-pow(edgeDot * 2.5, 2.0));

    float noise = sin(vUv.y * 36.0 - uTime * 6.5) * 0.05 + cos(vUv.y * 18.0 - uTime * 4.0) * 0.03;
    float atmoPenetration = smoothstep(0.68, 0.98, vUv.y);
    float atmoScatter = atmoPenetration * 0.45;

    float longitudinalFade = smoothstep(0.0, 0.06, vUv.y) * smoothstep(1.0, 0.96, vUv.y);
    float alpha = (radialProfile * 0.70 + noise + atmoScatter) * uIntensity * longitudinalFade * 0.65;

    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 1.0));
  }
`;

// Phase 08 Inner Core Fragment Shader
const coreFragmentShader = /* glsl */ `
  uniform float uIntensity;
  uniform vec3 uColor;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 viewDir = normalize(-vPosition);
    float edgeDot = abs(dot(viewDir, vNormal));
    float coreProfile = exp(-pow(edgeDot * 4.2, 2.0));
    float longitudinalFade = smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.97, vUv.y);
    float alpha = coreProfile * uIntensity * longitudinalFade * 0.92;
    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 1.0));
  }
`;

// Realistic Volumetric Torch/Flashlight Cone Fragment Shader
const scanConeFragmentShader = /* glsl */ `
  uniform float uIntensity;
  uniform vec3 uColor;
  uniform vec3 uCoreColor;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 viewDir = normalize(-vPosition);
    float NdotV = abs(dot(viewDir, vNormal));
    float safeDot = clamp(NdotV, 0.0, 1.0);
    float safeUvY = clamp(vUv.y, 0.0, 1.0);

    // 1. Soft radial silhouette edge falloff (guaranteed 0.0 at mesh outline, no hard borders)
    float edgeFade = smoothstep(0.02, 0.42, safeDot);
    float radial = pow(safeDot, 0.80) * edgeFade;

    // 2. Lengthwise falloff: brightest at satellite aperture (vUv.y = 1.0), diffusing toward Earth (vUv.y = 0.0)
    float lengthwise = mix(0.20, 0.85, pow(safeUvY, 1.15));

    // 3. Ground atmospheric contact feathering near India surface (smooth blend into footprint)
    float groundFade = smoothstep(0.0, 0.18, safeUvY);

    // Total volumetric light density
    float density = radial * lengthwise * groundFade * uIntensity;

    // Dual-tone color: crisp pale cyan envelope with bright luminous ice-white core
    vec3 col = mix(uColor, uCoreColor, pow(safeDot, 1.8) * 0.60);

    // Radiance added to scene in AdditiveBlending (calibrated to preserve Earth surface clarity)
    vec3 radiant = col * (density * 0.45);

    gl_FragColor = vec4(radiant, 1.0);
  }
`;

// Phase 14 Soft Illuminated Observation Footprint Shaders
const footprintVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const footprintFragmentShader = /* glsl */ `
  uniform float uIntensity;
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - vec2(0.5);
    float d = length(centered) * 2.0; // 0.0 at center, 1.0 at edge
    if (d > 1.0) discard;

    // Soft Gaussian observation wash across India (broad illuminated area)
    float wash = exp(-pow(d * 1.6, 2.0));

    // Soft perimeter boundary demarcation matching cone base (0.88 to 0.94)
    float distToRing = abs(d - 0.90);
    float boundary = (1.0 - smoothstep(0.0, 0.035, distToRing)) * 0.80;

    // Delicate inner reticle ring (around d = 0.45)
    float innerReticle = (1.0 - smoothstep(0.0, 0.025, abs(d - 0.45))) * 0.45;

    // Subtle breathing pulse
    float pulse = 1.0 + sin(uTime * 2.0) * 0.04;

    float alpha = (wash * 0.75 + boundary + innerReticle) * uIntensity * pulse;

    vec3 coreCol = vec3(0.96, 0.99, 1.0);
    vec3 edgeCol = uColor;
    vec3 col = mix(edgeCol, coreCol, wash * 0.8) * (1.1 + wash * 0.8);

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

export function SensorBeam() {
  // Phase 08 Refs
  const p8BeamGroupRef = useRef<THREE.Group>(null);
  const p8HaloRef = useRef<THREE.Mesh>(null);
  const p8CoreRef = useRef<THREE.Mesh>(null);
  const p8ApertureFlareRef = useRef<THREE.Mesh>(null);
  const p8ContactGlowRef = useRef<THREE.Group>(null);
  const p8IntensityRef = useRef(0);

  // Phase 14 / Opening Volumetric Torch Refs
  const p14ScanGroupRef = useRef<THREE.Group>(null);
  const p14FlareGroupRef = useRef<THREE.Group>(null);
  const p14FootprintGroupRef = useRef<THREE.Group>(null);
  const p14FootprintMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const p14IntensityRef = useRef(1.0);

  // Volumetric beam shader uniforms (initialized to active opening intensity)
  const p14OuterUniforms = useMemo(
    () => ({
      uIntensity: { value: 0.55 },
      uColor: { value: new THREE.Color(0x38bdf8) }, // Translucent atmospheric cyan
      uCoreColor: { value: new THREE.Color(0xd4f5f0) }, // Pale cyan-white (less blown-out)
    }),
    []
  );

  const baseLength = 1.0;

  // Phase 08 Geometries
  const p8OuterGeo = useMemo(
    () => new THREE.CylinderGeometry(0.012, 0.078, baseLength, 32, 16, true),
    []
  );
  const p8InnerGeo = useMemo(
    () => new THREE.CylinderGeometry(0.003, 0.022, baseLength, 24, 8, true),
    []
  );

  // Volumetric Torch Geometry:
  // Top radius 0.008 fits satellite aperture; bottom radius 0.12 covers localized target footprint
  const p14OuterConeGeo = useMemo(
    () => new THREE.CylinderGeometry(0.008, 0.12, baseLength, 64, 24, true),
    []
  );

  // Footprint Plane Geometry (matches 0.12 radius cone base: 0.30 x 0.30 plane)
  const p14FootprintGeo = useMemo(() => new THREE.PlaneGeometry(0.30, 0.30), []);

  // Procedural Soft Gaussian Footprint Texture (Zero harsh borders, soft glowing observation wash)
  const footprintTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d")!;

    // Pure feathered Gaussian radial gradient (no radar rings, no reticle ticks)
    const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0.00, "rgba(210, 240, 235, 0.22)"); // Subtle pale core
    grad.addColorStop(0.22, "rgba(186, 230, 253, 0.14)"); // Pale cyan
    grad.addColorStop(0.52, "rgba(56, 189, 248, 0.07)");  // Atmospheric cyan envelope
    grad.addColorStop(0.80, "rgba(14, 165, 233, 0.02)");  // Outer feather
    grad.addColorStop(1.00, "rgba(14, 165, 233, 0.00)");  // Smooth fade to zero

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  // Phase 08 Uniforms
  const p8HaloUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uColor: { value: new THREE.Color(0xffffff) },
    }),
    []
  );
  const p8CoreUniforms = useMemo(
    () => ({
      uIntensity: { value: 0 },
      uColor: { value: new THREE.Color(0xffffff) },
    }),
    []
  );

  useFrame((state) => {
    const p = scrollStore.getSmoothed();
    const time = state.clock.getElapsedTime();

    // ----------------------------------------------------
    // 1. Phase 08 Initial Targeting Beam (p: 0.50 to 0.78)
    // ----------------------------------------------------
    const p8TargetIntensity =
      p >= 0.52 && p < 0.78
        ? THREE.MathUtils.smoothstep(p, 0.52, 0.58) * (1.0 - THREE.MathUtils.smoothstep(p, 0.74, 0.78))
        : 0;

    p8IntensityRef.current = THREE.MathUtils.lerp(p8IntensityRef.current, p8TargetIntensity, 0.14);
    const p8Int = p8IntensityRef.current;

    p8HaloUniforms.uIntensity.value = p8Int;
    p8HaloUniforms.uTime.value = time;
    p8CoreUniforms.uIntensity.value = p8Int;

    if (p8BeamGroupRef.current) {
      if (p8Int <= 0.005) {
        p8BeamGroupRef.current.visible = false;
        if (p8ContactGlowRef.current) p8ContactGlowRef.current.visible = false;
      } else {
        p8BeamGroupRef.current.visible = true;
        if (p8ContactGlowRef.current) p8ContactGlowRef.current.visible = true;

        const sensorPos = activeSatelliteSensorWorldPosition;
        const targetPos = activePrimaryHotspotWorldPosition;

        const dir = new THREE.Vector3().subVectors(targetPos, sensorPos);
        const dist = dir.length();

        if (dist > 0.01) {
          const midpoint = new THREE.Vector3().addVectors(sensorPos, targetPos).multiplyScalar(0.5);
          dir.normalize();

          const localDown = new THREE.Vector3(0, -1, 0);
          const quat = new THREE.Quaternion().setFromUnitVectors(localDown, dir);

          p8BeamGroupRef.current.position.copy(midpoint);
          p8BeamGroupRef.current.quaternion.copy(quat);
          p8BeamGroupRef.current.scale.set(1, dist / baseLength, 1);

          if (p8ApertureFlareRef.current) {
            p8ApertureFlareRef.current.position.set(0, dist * 0.5, 0);
            const flarePulse = (1 + Math.sin(time * 7.0) * 0.07) * p8Int;
            p8ApertureFlareRef.current.scale.set(flarePulse, flarePulse, flarePulse);
          }

          if (p8ContactGlowRef.current) {
            p8ContactGlowRef.current.position.copy(targetPos);
            const earthCenter = new THREE.Vector3(1.4, -1.6, 0.0);
            const surfaceNormal = new THREE.Vector3().subVectors(targetPos, earthCenter).normalize();
            const contactQuat = new THREE.Quaternion().setFromUnitVectors(
              new THREE.Vector3(0, 0, 1),
              surfaceNormal
            );
            p8ContactGlowRef.current.quaternion.copy(contactQuat);
            const contactPulse = (1 + Math.sin(time * 4.5) * 0.06) * p8Int;
            p8ContactGlowRef.current.scale.set(contactPulse, contactPulse, 1);
          }
        }
      }
    }

    // ----------------------------------------------------
    // 2. Wide Observation Torch Cone:
    // Visible at Opening Orbit (p < 0.30), fades gracefully as camera moves to mission target (0.10 to 0.22)
    // Returns during Final Return to Orbit (p >= 1.50)
    // ----------------------------------------------------
    const openingIntensity = p < 0.30 ? 1.0 - THREE.MathUtils.smoothstep(p, 0.10, 0.22) : 0;
    const finalHeroIntensity = p >= 1.50 ? THREE.MathUtils.smoothstep(p, 1.54, 1.62) : 0;
    const pScanTargetIntensity = Math.max(openingIntensity, finalHeroIntensity);

    p14IntensityRef.current = THREE.MathUtils.lerp(p14IntensityRef.current, pScanTargetIntensity, 0.25);
    const p14Int = p14IntensityRef.current;

    const sensorPos = activeSatelliteSensorWorldPosition;
    const targetPos = activeTargetWorldPosition;

    if (p14FlareGroupRef.current) {
      if (p14Int > 0.01) {
        p14FlareGroupRef.current.visible = true;
        p14FlareGroupRef.current.position.copy(sensorPos);
        p14FlareGroupRef.current.scale.setScalar(p14Int);
      } else {
        p14FlareGroupRef.current.visible = false;
      }
    }

    if (p14ScanGroupRef.current && p14FootprintGroupRef.current) {
      if (p14Int <= 0.005) {
        p14ScanGroupRef.current.visible = false;
        p14FootprintGroupRef.current.visible = false;
      } else {
        p14ScanGroupRef.current.visible = true;
        p14FootprintGroupRef.current.visible = true;

        const dir = new THREE.Vector3().subVectors(targetPos, sensorPos);
        const dist = dir.length();

        if (dist > 0.01) {
          const midpoint = new THREE.Vector3().addVectors(sensorPos, targetPos).multiplyScalar(0.5);
          dir.normalize();

          const localDown = new THREE.Vector3(0, -1, 0);
          const quat = new THREE.Quaternion().setFromUnitVectors(localDown, dir);

          p14ScanGroupRef.current.position.copy(midpoint);
          p14ScanGroupRef.current.quaternion.copy(quat);
          p14ScanGroupRef.current.scale.set(1, dist / baseLength, 1);

          // Drive shader uniform for soft volumetric scanning appearance
          p14OuterUniforms.uIntensity.value = p14Int * 0.50;

          // Localized soft footprint on India: matches narrower cone base radius
          const earthCenter = new THREE.Vector3(1.4, -1.6, 0.0);
          const surfaceNormal = new THREE.Vector3().subVectors(targetPos, earthCenter).normalize();

          // Slightly elevated above clouds (z = 0.012) to avoid z-fighting
          p14FootprintGroupRef.current.position
            .copy(targetPos)
            .addScaledVector(surfaceNormal, 0.012);

          const contactQuat = new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 0, 1),
            surfaceNormal
          );
          p14FootprintGroupRef.current.quaternion.copy(contactQuat);
          p14FootprintGroupRef.current.scale.set(1, 1, 1);

          if (p14FootprintMatRef.current) {
            p14FootprintMatRef.current.opacity = p14Int * 0.35;
          }
        }
      }
    }
  });

  return (
    <>
      {/* ==================================================== */}
      {/* 1. PHASE 08 INITIAL TARGETING BEAM ASSEMBLY           */}
      {/* ==================================================== */}
      <group ref={p8BeamGroupRef} visible={false}>
        {/* Soft Translucent Volumetric White Halo */}
        <mesh ref={p8HaloRef} geometry={p8OuterGeo}>
          <shaderMaterial
            vertexShader={beamVertexShader}
            fragmentShader={haloFragmentShader}
            uniforms={p8HaloUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Thin Bright White Volumetric Inner Core Ray */}
        <mesh ref={p8CoreRef} geometry={p8InnerGeo}>
          <shaderMaterial
            vertexShader={beamVertexShader}
            fragmentShader={coreFragmentShader}
            uniforms={p8CoreUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Satellite Aperture Optical Flare */}
        <mesh ref={p8ApertureFlareRef}>
          <sphereGeometry args={[0.024, 16, 16]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.9}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Phase 08 Earth Surface Contact Footprint */}
      <group ref={p8ContactGlowRef} visible={false}>
        <mesh position={[0, 0, 0.003]}>
          <ringGeometry args={[0.032, 0.095, 48]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[0, 0, 0.005]}>
          <circleGeometry args={[0.030, 32]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.85}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* ==================================================== */}
      {/* 2. PHASE 14 WIDE OBSERVATION SCAN CONE ASSEMBLY      */}
      {/* ==================================================== */}
      <group ref={p14ScanGroupRef} visible={true}>
        {/* Outer Wide Translucent Pale Cyan Observation Cone — ShaderMaterial for soft edges */}
        <mesh geometry={p14OuterConeGeo} renderOrder={10}>
          <shaderMaterial
            vertexShader={beamVertexShader}
            fragmentShader={scanConeFragmentShader}
            uniforms={p14OuterUniforms}
            transparent
            depthTest={false}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Restrained small aperture glow at sensor mouth */}
      <group ref={p14FlareGroupRef} visible={true}>
        {/* Tiny aperture core dot */}
        <mesh renderOrder={12}>
          <sphereGeometry args={[0.006, 12, 12]} />
          <meshBasicMaterial
            color="#b8ecf0"
            transparent
            opacity={0.65}
            depthTest={false}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Broad Soft Gaussian Observation Footprint on India (Zero harsh rings or ticks) */}
      <group ref={p14FootprintGroupRef} visible={true}>
        <mesh geometry={p14FootprintGeo} renderOrder={10}>
          <meshBasicMaterial
            ref={p14FootprintMatRef}
            map={footprintTexture ?? undefined}
            transparent
            opacity={0}
            depthTest={false}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            polygonOffset
            polygonOffsetFactor={-2.0}
          />
        </mesh>
      </group>
    </>
  );
}

export default SensorBeam;
