"use client";

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;

  // Pseudo-random noise function
  float noise(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    
    // Base dark background
    vec3 color = vec3(0.0);

    // Subtle chromatic aberration and ripple calculation based on mouse
    float dist = distance(uv, uMouse);
    float ripple = sin(dist * 20.0 - uTime * 2.0) * 0.05;
    
    // Only apply ripple near mouse
    float mask = smoothstep(0.3, 0.0, dist);
    ripple *= mask;

    // Distort UVs
    vec2 distortedUv = uv + ripple;

    // Add cinematic grainy noise
    float n = noise(uv * uTime * 0.1) * 0.03;
    
    // Calculate final colors (separating RGB slightly for chromatic aberration)
    float r = sin(distortedUv.x * 10.0 + uTime) * 0.05 * mask;
    float g = sin(distortedUv.y * 12.0 + uTime + 0.1) * 0.05 * mask;
    float b = sin((distortedUv.x + distortedUv.y) * 15.0 + uTime + 0.2) * 0.1 * mask;

    // Add a very subtle cyan glow overall
    color += vec3(0.0, 0.05, 0.1) + vec3(r, g + 0.02, b + 0.05) + n;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function ShaderPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      // @ts-ignore
      meshRef.current.material.uniforms.uTime.value = state.clock.elapsedTime;
      
      // Map mouse coordinates to normalized device coordinates (-1 to +1 -> 0 to 1 for shader)
      // Note: state.pointer is normalized -1 to 1. Shader expects 0 to 1.
      const mouseX = (state.pointer.x + 1) / 2;
      const mouseY = (state.pointer.y + 1) / 2;
      
      // Smoothly interpolate mouse movement for fluid liquid feel
      // @ts-ignore
      meshRef.current.material.uniforms.uMouse.value.x += (mouseX - meshRef.current.material.uniforms.uMouse.value.x) * 0.05;
      // @ts-ignore
      meshRef.current.material.uniforms.uMouse.value.y += (mouseY - meshRef.current.material.uniforms.uMouse.value.y) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export default function BackgroundCanvas() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-black">
      <Canvas 
        camera={{ position: [0, 0, 1] }} 
        gl={{ alpha: false, antialias: false, powerPreference: "high-performance" }}
        dpr={[1, 1.5]} // Cap device pixel ratio for performance
      >
        <ShaderPlane />
      </Canvas>
    </div>
  );
}
