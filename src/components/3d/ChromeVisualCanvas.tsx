import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const SPHERES_DATA: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-2.2, 1.2, -0.5], scale: 0.35 },
  { position: [2.4, -1.1, 0.8], scale: 0.28 },
  { position: [-1.8, -1.5, -1.2], scale: 0.4 },
  { position: [1.9, 1.6, -0.8], scale: 0.22 },
  { position: [-0.5, -2.1, 0.5], scale: 0.3 },
  { position: [0.8, 2.2, -1.5], scale: 0.25 },
];

function ChromeKnot({ roughness = 0.15, metalness = 0.95, color = "#FFFFFF" }: { roughness?: number; metalness?: number; color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef} scale={1.8}>
        <torusKnotGeometry args={[1, 0.35, 128, 32]} />
        <MeshDistortMaterial
          color={color}
          roughness={roughness}
          metalness={metalness}
          distort={0.25}
          speed={2}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}

function FloatingChromeSpheres() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {SPHERES_DATA.map((s, idx) => (
        <mesh key={idx} position={s.position} scale={s.scale}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#ACFFAC"
            metalness={0.9}
            roughness={0.1}
            emissive="#ACFFAC"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export const ChromeVisualCanvas: React.FC<{
  roughness?: number;
  metalness?: number;
  color?: string;
  heightClass?: string;
}> = ({ roughness = 0.15, metalness = 0.95, color = "#F5F5F7", heightClass = "h-[450px]" }) => {
  return (
    <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-b from-[#111316] to-[#08090A] border border-[#22262B]`}>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#ACFFAC]/10 via-transparent to-transparent z-10" />

      <Canvas gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 6.5]} fov={50} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ACFFAC" />
        <directionalLight position={[-10, -10, -10]} intensity={1.2} color="#FFFFFF" />
        <pointLight position={[0, 5, 5]} intensity={2} color="#ACFFAC" />

        <ChromeKnot roughness={roughness} metalness={metalness} color={color} />
        <FloatingChromeSpheres />
      </Canvas>

      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-3 py-1 bg-[#08090A]/80 border border-[#22262B] text-[10px] font-mono text-[#ACFFAC] tracking-widest uppercase">
        <span className="w-2 h-2 rounded-full bg-[#ACFFAC] animate-ping" />
        Three.js Realtime Chrome Engine
      </div>
    </div>
  );
};
