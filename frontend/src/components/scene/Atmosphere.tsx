"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Cinematic atmospheric rim glow.
 * Produces the electric cyan-blue limb scattering seen on orbital Earth imagery.
 */
export function Atmosphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uSunDirection: { value: new THREE.Vector3(2.5, 1.2, -1.0).normalize() },
      uIntensity: { value: 0.30 },
    }),
    []
  );

  const vertexShader = /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vWorldNormal;

    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
      vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform vec3 uSunDirection;
    uniform float uIntensity;

    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vWorldNormal;

    void main() {
      vec3 viewDir = normalize(-vPosition);

      // Smooth grazing limb fresnel — sharp exponent keeps glow strictly on the outer silhouette edge
      float fresnel = 1.0 - max(0.0, dot(viewDir, vNormal));
      float limb = pow(fresnel, 6.0);

      // Sunlit side mask: atmosphere only glows on the illuminated limb side, completely dark on the rest
      float sunFacing = dot(vWorldNormal, normalize(uSunDirection));
      float sunMask = smoothstep(0.05, 0.50, sunFacing);

      // Very dark, deep cinematic midnight navy palette
      vec3 deepNavy = vec3(0.018, 0.075, 0.14);
      vec3 oceanBlue = vec3(0.025, 0.110, 0.19);
      vec3 crestBlue = vec3(0.035, 0.150, 0.25);

      vec3 limbColor = mix(deepNavy, oceanBlue, smoothstep(0.10, 0.50, sunFacing));
      limbColor = mix(limbColor, crestBlue, smoothstep(0.45, 0.85, sunFacing));

      // Atmospheric rim halo — strictly on one side only (no 360 wrap around globe)
      float alpha = (limb * 0.95 + pow(fresnel, 9.0) * 0.50) * sunMask * uIntensity;

      gl_FragColor = vec4(limbColor, clamp(alpha, 0.0, 1.0));
    }
  `;

  useFrame(() => {
    // Aligns lighting crescent with the reference composition
    const sunDir = new THREE.Vector3(3.2, 1.4, -0.8).normalize();
    uniforms.uSunDirection.value.copy(sunDir);
    uniforms.uIntensity.value = 0.30;
  });

  return (
    <mesh ref={meshRef} scale={1.018}>
      <sphereGeometry args={[2, 96, 96]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.FrontSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export default Atmosphere;
