"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { latLonToVector3 } from "@/lib/geo/coordinates";
import { getIndiaBoundaryVectors } from "@/lib/geo/indiaBoundary";

// Preload satellite model
useGLTF.preload("/models/satellite.glb");

// Thermal Hotspots across India (matching reference image)
const HOTSPOTS_DATA = [
  { id: "delhi", name: "Delhi NCR", lat: 28.6139, lon: 77.209, size: 1.15, isPrimary: false },
  { id: "jharkhand", name: "Jharkhand Basin", lat: 23.8241, lon: 86.4428, size: 1.35, isPrimary: true },
  { id: "odisha", name: "Odisha Smelter", lat: 20.9517, lon: 85.2285, size: 1.0, isPrimary: false },
  { id: "mp", name: "Central MP", lat: 23.2599, lon: 77.4126, size: 1.05, isPrimary: false },
  { id: "maharashtra", name: "Chandrapur Sector", lat: 19.9615, lon: 79.2961, size: 0.95, isPrimary: false },
  { id: "punjab", name: "Punjab Agri Belt", lat: 31.1471, lon: 75.3412, size: 1.1, isPrimary: false },
];

/**
 * 3D India Sovereign Boundary Outline on Earth Sphere
 */
function IndiaBoundary() {
  const lineGeometry = useMemo(() => {
    const vectors = getIndiaBoundaryVectors(2.0, 0.007);
    return new THREE.BufferGeometry().setFromPoints(vectors);
  }, []);

  return (
    <primitive
      object={
        new THREE.Line(
          lineGeometry,
          new THREE.LineBasicMaterial({
            color: new THREE.Color("#f5a536"),
            transparent: true,
            opacity: 0.88,
            blending: THREE.AdditiveBlending,
            linewidth: 1.5,
          })
        )
      }
    />
  );
}

/**
 * Pulsing Thermal Hotspot Marker
 */
function HotspotMarker({
  lat,
  lon,
  size,
  isPrimary,
}: {
  lat: number;
  lon: number;
  size: number;
  isPrimary: boolean;
}) {
  const haloRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const localPos = useMemo(() => latLonToVector3(lat, lon, 2.0, 0.010), [lat, lon]);

  const orientation = useMemo(() => {
    const normal = localPos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
  }, [localPos]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (haloRef.current) {
      const pulse = 1 + Math.sin(t * 3.2 + lat * 0.1) * 0.22;
      haloRef.current.scale.set(pulse, pulse, 1);
      const mat = haloRef.current.material as THREE.MeshBasicMaterial;
      if (mat) mat.opacity = 0.58 + Math.sin(t * 3.2 + lat * 0.1) * 0.22;
    }
    if (ringRef.current && isPrimary) {
      const expand = (t * 0.75) % 1;
      ringRef.current.scale.set(1 + expand * 2.4, 1 + expand * 2.4, 1);
      const rMat = ringRef.current.material as THREE.MeshBasicMaterial;
      if (rMat) rMat.opacity = Math.max(0, 0.75 * (1 - expand));
    }
  });

  return (
    <group position={localPos} quaternion={orientation}>
      {/* Core bright white-yellow point */}
      <mesh>
        <circleGeometry args={[0.007 * size, 16]} />
        <meshBasicMaterial color="#ffffff" depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Mid hot orange body */}
      <mesh position={[0, 0, 0.001]}>
        <circleGeometry args={[0.022 * size, 16]} />
        <meshBasicMaterial
          color="#ff7f1a"
          transparent
          opacity={0.92}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer pulsing thermal halo */}
      <mesh ref={haloRef} position={[0, 0, 0.002]}>
        <circleGeometry args={[0.048 * size, 20]} />
        <meshBasicMaterial
          color="#ff3a00"
          transparent
          opacity={0.65}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Expanding alert shockwave ring for primary hotspot */}
      {isPrimary && (
        <mesh ref={ringRef} position={[0, 0, 0.003]}>
          <ringGeometry args={[0.032, 0.040, 24]} />
          <meshBasicMaterial
            color="#ff5500"
            transparent
            opacity={0.7}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}
    </group>
  );
}

/**
 * Atmospheric Rim Shader with Grazing Limb Glow
 */
function AtmosphereGlow() {
  const uniforms = useMemo(
    () => ({
      uColorTeal: { value: new THREE.Color("#19D3C5") },
      uColorSky: { value: new THREE.Color("#0077b6") },
    }),
    []
  );

  const vertexShader = `
    varying vec3 vNormal;
    varying vec3 vPosition;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform vec3 uColorTeal;
    uniform vec3 uColorSky;
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vec3 viewDir = normalize(-vPosition);
      float edge = 1.0 - max(0.0, dot(viewDir, vNormal));
      float limb = pow(edge, 3.8);
      vec3 col = mix(uColorSky, uColorTeal, pow(edge, 1.8));
      float alpha = smoothstep(0.04, 0.95, limb) * 0.70;
      gl_FragColor = vec4(col, alpha);
    }
  `;

  return (
    <mesh>
      <sphereGeometry args={[2.038, 64, 64]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Earth Globe Component
 */
function EarthGlobe() {
  const earthRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  const nightMap = useLoader(THREE.TextureLoader, "/textures/earth_nightmap.jpg");
  const cloudsMap = useLoader(THREE.TextureLoader, "/textures/earth_clouds.jpg");

  useMemo(() => {
    nightMap.colorSpace = THREE.SRGBColorSpace;
    cloudsMap.colorSpace = THREE.SRGBColorSpace;
    nightMap.anisotropy = 8;
  }, [nightMap, cloudsMap]);

  useFrame(() => {
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.00016;
    }
  });

  return (
    // Earth centered in center/right (x: 0.60, y: -0.10) with India angled forward and tilted toward satellite
    <group ref={earthRef} position={[0.60, -0.10, 0]} rotation={[0.22, 3.35, -0.06]}>
      {/* Night Earth Sphere with glowing amber city lights */}
      <mesh receiveShadow castShadow>
        <sphereGeometry args={[2.0, 64, 64]} />
        <meshStandardMaterial
          map={nightMap}
          emissiveMap={nightMap}
          emissive={new THREE.Color("#ffba52")}
          emissiveIntensity={1.45}
          color={new THREE.Color("#081222")}
          roughness={0.88}
          metalness={0.08}
        />
      </mesh>

      {/* Atmosphere Rim Glow */}
      <AtmosphereGlow />

      {/* Cloud Layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.012, 64, 64]} />
        <meshStandardMaterial
          alphaMap={cloudsMap}
          transparent
          opacity={0.15}
          color={new THREE.Color("#8fa8c0")}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* India National Boundary Outline */}
      <IndiaBoundary />

      {/* Thermal Hotspots Cluster across India */}
      {HOTSPOTS_DATA.map((spot) => (
        <HotspotMarker key={spot.id} {...spot} />
      ))}
    </group>
  );
}

/**
 * Landsat 8 / VIIRS Satellite in Orbit
 */
function SatelliteModel() {
  const { scene } = useGLTF("/models/satellite.glb");
  const satelliteRef = useRef<THREE.Group>(null);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    const normScale = maxDim > 0 ? 1 / maxDim : 1;

    clone.position.set(0, 0, 0);

    // Refine PBR materials for realistic aerospace look (gold MLI foil, solar panels)
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((mat) => {
            if (mat instanceof THREE.MeshStandardMaterial) {
              const n = mat.name.toLowerCase();
              if (n.includes("gold") || n.includes("foil") || n.includes("yellow")) {
                mat.metalness = 0.95;
                mat.roughness = 0.20;
                mat.color = new THREE.Color("#dfb53d");
              } else if (n.includes("solar") || n.includes("panel") || n.includes("blue")) {
                mat.metalness = 0.90;
                mat.roughness = 0.16;
                mat.color = new THREE.Color("#18304c");
              } else {
                mat.metalness = 0.85;
                mat.roughness = 0.30;
                mat.color = new THREE.Color("#cbd5e1");
              }
            }
          });
        }
      }
    });

    const wrapper = new THREE.Group();
    wrapper.scale.setScalar(normScale * 0.92);
    wrapper.add(clone);
    return wrapper;
  }, [scene]);

  useFrame((state) => {
    if (!satelliteRef.current) return;
    const t = state.clock.getElapsedTime();
    // Micro orbital sway
    satelliteRef.current.position.y = 0.98 + Math.sin(t * 0.5) * 0.015;
    satelliteRef.current.position.x = -1.02 + Math.cos(t * 0.45) * 0.012;
  });

  return (
    <group
      ref={satelliteRef}
      position={[-1.02, 0.98, 2.22]}
      rotation={[0.38, -0.65, 0.44]}
    >
      <primitive object={clonedScene} />
    </group>
  );
}

/**
 * Volumetric Cyan Sensor Beam Projecting from Satellite onto India
 */
function VolumetricSensorBeam() {
  const beamRef = useRef<THREE.Mesh>(null);

  // Satellite aperture: [-1.02, 0.98, 2.22]
  // India target in world space: [0.36, 0.42, 1.84]
  const pSat = useMemo(() => new THREE.Vector3(-0.96, 0.94, 2.18), []);
  const pEarth = useMemo(() => new THREE.Vector3(0.36, 0.42, 1.84), []);

  const { midpoint, length, orientation } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(pEarth, pSat);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(pSat, pEarth).multiplyScalar(0.5);

    // Cylinder default orientation is along Y axis (0, 1, 0)
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );

    return { midpoint: mid, length: len, orientation: quat };
  }, [pSat, pEarth]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorCore: { value: new THREE.Color("#19D3C5") },
      uColorGlow: { value: new THREE.Color("#0ea89b") },
    }),
    []
  );

  const vertexShader = `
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

  const fragmentShader = `
    uniform float uTime;
    uniform vec3 uColorCore;
    uniform vec3 uColorGlow;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vec3 viewDir = normalize(-vPosition);
      float edge = abs(dot(viewDir, vNormal));
      
      // Soft radial edge falloff (cone silhouette)
      float radial = pow(edge, 1.35);

      // Longitudinal gradient: brighter near satellite aperture (vUv.y = 1.0)
      float lengthFade = smoothstep(0.0, 0.95, vUv.y);

      // Ground feathering: smoothly fades to zero at contact point (vUv.y = 0.0), eliminating any harsh base seam
      float groundFade = smoothstep(0.0, 0.28, vUv.y);

      // Subtle energy scanline ripple
      float scan = sin(vUv.y * 36.0 - uTime * 4.0) * 0.08 + 0.92;

      float alpha = radial * (0.22 + lengthFade * 0.54) * groundFade * scan * 0.65;
      vec3 col = mix(uColorGlow, uColorCore, radial * 0.85);

      gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
    }
  `;

  useFrame((state) => {
    if (beamRef.current) {
      const mat = beamRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms.uTime) {
        mat.uniforms.uTime.value = state.clock.getElapsedTime();
      }
    }
  });

  return (
    <mesh ref={beamRef} position={midpoint} quaternion={orientation}>
      {/* Top radius (satellite): 0.035, Bottom radius (India): 0.54 */}
      <cylinderGeometry args={[0.035, 0.54, length, 36, 1, true]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.FrontSide}
      />
    </mesh>
  );
}

/**
 * Deep Space Starfield
 */
function DeepSpaceStars() {
  const starGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const count = 600;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const radius = THREE.MathUtils.randFloat(20, 65);
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      const phi = THREE.MathUtils.randFloat(0, Math.PI);
      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.cos(phi);
      positions[i + 2] = -radius * Math.sin(phi) * Math.sin(theta);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  return (
    <points geometry={starGeo}>
      <pointsMaterial
        size={0.16}
        color="#bce0f0"
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Sunrise Rim Flare on Earth's upper-right horizon
 */
function SunburstHorizon() {
  return (
    <mesh position={[2.10, 1.30, -0.3]}>
      <circleGeometry args={[0.85, 32]} />
      <meshBasicMaterial
        color="#a5e8ff"
        transparent
        opacity={0.22}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/**
 * Main Exported AboutHeroScene Component
 */
export function AboutHeroScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-auto overflow-hidden">
      <Canvas
        camera={{
          position: [0, 0, 4.8],
          fov: 42,
          near: 0.1,
          far: 500,
        }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.95,
        }}
        dpr={[1, 1.5]}
        style={{ background: "#040608" }}
      >
        <ambientLight intensity={0.16} color="#081424" />
        
        {/* Subtle fill light */}
        <directionalLight
          position={[-3.5, 2.5, 3.2]}
          intensity={0.65}
          color="#d6f0ff"
        />

        {/* Dedicated key light highlighting the satellite gold & solar arrays */}
        <directionalLight
          position={[-1.0, 2.2, 3.8]}
          intensity={2.2}
          color="#fff8eb"
        />

        {/* Sunward rim light on right */}
        <directionalLight
          position={[5.0, 3.2, -2.0]}
          intensity={0.75}
          color="#ffeed8"
        />

        {/* Deep Space Starfield */}
        <DeepSpaceStars />

        {/* Sunrise Rim Glow on Earth upper right */}
        <SunburstHorizon />

        {/* 3D Earth Globe with India facing forward */}
        <React.Suspense fallback={null}>
          <EarthGlobe />
          {/* Orbital Satellite */}
          <SatelliteModel />
          {/* Volumetric Sensor Beam to India */}
          <VolumetricSensorBeam />
        </React.Suspense>
      </Canvas>
    </div>
  );
}
