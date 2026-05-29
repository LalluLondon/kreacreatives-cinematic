"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Environment, Float, Sparkles } from "@react-three/drei";

const fragmentShader = `
uniform float uTime;
varying vec2 vUv;

// Simplex 2D noise
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
    dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = vUv;
  float noise = snoise(uv * 1.5 + uTime * 0.05);
  
  // Cinematic dark gradient with subtle cyan hints
  vec3 color1 = vec3(0.02, 0.02, 0.02); // Deep Space Black
  vec3 color2 = vec3(0.0, 0.05, 0.1);  // Subtle dark blue
  vec3 color3 = vec3(0.0, 0.1, 0.15);  // Subtle cyan edge
  
  vec3 finalColor = mix(color1, color2, noise * 0.5 + 0.5);
  finalColor = mix(finalColor, color3, smoothstep(0.4, 1.0, noise) * 0.3);
  
  // Add subtle grain
  float grain = fract(sin(dot(uv, vec2(12.9898,78.233))) * 43758.5453) * 0.03;
  
  gl_FragColor = vec4(finalColor - grain, 1.0);
}
`;

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

function ShaderBackground() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime;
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
      />
    </mesh>
  );
}

// Scene wrapper to fill viewport
function Scene() {
  // Use orthogonal camera for 2D background shader, but standard for 3D elements
  return (
    <>
      <OrthographicCamera makeDefault position={[0, 0, 1]} zoom={1} />
      <ShaderBackground />
      <ambientLight intensity={0.5} />
      
      {/* Floating subtle particles for depth */}
      <group position={[0, 0, -2]}>
        <Sparkles count={50} scale={10} size={1} speed={0.2} opacity={0.1} color="#00F0FF" />
      </group>
    </>
  );
}

import { OrthographicCamera } from "@react-three/drei";

export default function Background() {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-black pointer-events-none">
      <Canvas dpr={[1, 2]}>
        <Scene />
      </Canvas>
      {/* CSS overlay for extra grain/vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.8)_100%)]" />
    </div>
  );
}
