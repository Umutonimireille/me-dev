"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function TorusKnotShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current || !wireRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.07;
    meshRef.current.rotation.y = t * 0.1;
    wireRef.current.rotation.x = meshRef.current.rotation.x;
    wireRef.current.rotation.y = meshRef.current.rotation.y;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.32, 128, 16, 2, 3]} />
        <meshStandardMaterial
          color="#6366f1"
          metalness={0.85}
          roughness={0.1}
          emissive="#312e81"
          emissiveIntensity={0.4}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh ref={wireRef} scale={1.04}>
        <torusKnotGeometry args={[1, 0.32, 64, 8, 2, 3]} />
        <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.25} />
      </mesh>
    </Float>
  );
}

function SmallOrbiters() {
  const a = useRef<THREE.Group>(null);
  const b = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (a.current) a.current.rotation.y = t * 0.5;
    if (b.current) b.current.rotation.y = -t * 0.35;
  });

  return (
    <>
      <group ref={a}>
        <mesh position={[2.2, 0, 0]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#22d3ee" metalness={0.9} roughness={0.1} emissive="#0e7490" emissiveIntensity={0.7} />
        </mesh>
      </group>
      <group ref={b} rotation={[Math.PI / 3, 0, 0]}>
        <mesh position={[1.9, 0, 0]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.15} emissive="#7c3aed" emissiveIntensity={0.6} />
        </mesh>
      </group>
    </>
  );
}

interface AboutSceneProps {
  reducedMotion?: boolean;
}

export function AboutScene({ reducedMotion = false }: AboutSceneProps) {
  if (reducedMotion) {
    return (
      <div
        className="w-full h-full rounded-xl"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(99,102,241,0.15) 0%, transparent 70%)",
        }}
      />
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 4, 4]}   intensity={1.5} color="#818cf8" />
      <pointLight position={[-3, -2, -2]} intensity={0.8} color="#22d3ee" />

      <Suspense fallback={null}>
        <TorusKnotShape />
        <SmallOrbiters />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
