"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useLoader, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const galaxyVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec2 vScreenPos;

  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    vScreenPos = gl_Position.xy / gl_Position.w;
  }
`;

const galaxyFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  varying vec2 vUv;
  varying vec2 vScreenPos;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    vec3 col = tex.rgb;

    // 1. Black floor cutoff: crush noisy star carpet into deep pitch black
    col = max(vec3(0.0), col - 0.065);

    // 2. High-contrast curve: keeps only genuine galactic clouds and distinct stars
    col = pow(col, vec3(1.38));

    // 3. Very subtle exposure (reduced to ~18-20%): subtle cinematic backdrop, not a wallpaper
    col *= 0.20;

    // 4. Subtle cool blue-white tone adjustment for deep orbital space aesthetic
    col = mix(col, col * vec3(0.85, 0.95, 1.15), 0.45);

    // 5. Lower-half darkening: ensures pure black space behind and below Earth
    float verticalGrad = smoothstep(-0.45, 0.35, vScreenPos.y);
    col *= mix(0.05, 1.0, verticalGrad);

    // 6. Feathered attenuation behind UI typography
    float leftDist = length((vScreenPos - vec2(-0.65, 0.15)) * vec2(0.85, 1.2));
    col *= mix(0.35, 1.0, smoothstep(0.18, 0.85, leftDist));

    float rightDist = length((vScreenPos - vec2(0.72, 0.40)) * vec2(0.95, 1.3));
    col *= mix(0.40, 1.0, smoothstep(0.18, 0.80, rightDist));

    // 7. Vignette on outer frame edges
    float cornerDist = length(vScreenPos * vec2(0.75, 1.0));
    col *= smoothstep(1.35, 0.65, cornerDist);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Restrained cinematic deep-space background.
 * Pitch black space with subtle, elegant blue-white celestial haze and distinct stars.
 */
export function GalaxyBackground() {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, "/textures/space/milky-way.jpg");

  useEffect(() => {
    if (texture) {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;
      texture.needsUpdate = true;
    }
  }, [texture]);

  // Subtle celestial drift
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.00004;
    }
  });

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
    }),
    [texture]
  );

  return (
    <mesh
      ref={meshRef}
      renderOrder={-100}
      rotation={[0.22, 0.85, -0.25]}
    >
      <sphereGeometry args={[1200, 64, 32]} />
      <shaderMaterial
        vertexShader={galaxyVertexShader}
        fragmentShader={galaxyFragmentShader}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

export default GalaxyBackground;
