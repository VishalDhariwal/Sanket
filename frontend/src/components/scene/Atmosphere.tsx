"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/three/scrollStore";

/**
 * Natural, physically-grounded atmospheric limb.
 * - Extremely thin (scale 1.013)
 * - Soft, translucent Rayleigh scattering
 * - Sunlit horizon alignment (zero uniform glowing ring on night hemisphere)
 * - Pale cyan-white on sunlit limb, warm sunset tint at terminator
 * - Completely stable normals (zero rotation shimmer)
 */
export function Atmosphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uSunDirection: { value: new THREE.Vector3(-6, 4, 8).normalize() },
      uIntensity: { value: 0.45 },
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

      // Very thin, razor-sharp grazing limb profile — NO thick glowing ring
      float fresnel = 1.0 - max(0.0, dot(viewDir, vNormal));
      float limb = pow(fresnel, 6.5);

      // Sunlit horizon mask: bright on sunlit limb, smoothly fading at terminator
      float sunFacing = dot(vWorldNormal, normalize(uSunDirection));
      float sunMask = smoothstep(-0.15, 0.45, sunFacing);

      // Natural atmospheric coloration:
      // Pale cyan-white on daytime horizon, delicate golden/peach tint at sunset terminator
      vec3 dayLimb = vec3(0.62, 0.82, 0.95);
      vec3 sunsetLimb = vec3(0.88, 0.62, 0.38);
      vec3 limbColor = mix(sunsetLimb, dayLimb, smoothstep(-0.08, 0.28, sunFacing));

      float alpha = limb * sunMask * uIntensity;

      gl_FragColor = vec4(limbColor, clamp(alpha, 0.0, 1.0));
    }
  `;

  useFrame(() => {
    // Physically-grounded western sunset twilight limb (thin grazing limb, zero night glow)
    const sunDir = new THREE.Vector3(-7.2, 2.4, -2.0).normalize();
    uniforms.uSunDirection.value.copy(sunDir);
    uniforms.uIntensity.value = 0.28;
  });

  return (
    <mesh ref={meshRef} scale={1.008}>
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
