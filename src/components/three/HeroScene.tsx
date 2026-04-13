"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Html } from "@react-three/drei";
import * as THREE from "three";

// Main icosahedron core — mouse-reactive
function GeometricCore({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current || !wireRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.08 + mouseY * 0.3;
    meshRef.current.rotation.y = t * 0.12 + mouseX * 0.3;
    wireRef.current.rotation.x = meshRef.current.rotation.x;
    wireRef.current.rotation.y = meshRef.current.rotation.y;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#4f46e5"
          metalness={0.85}
          roughness={0.1}
          emissive="#312e81"
          emissiveIntensity={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh ref={wireRef} scale={1.86}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.4} />
      </mesh>
      {/* Outer glow sphere */}
      <mesh scale={2.4}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#6366f1" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>
    </Float>
  );
}

// Torus that slowly orbits the core at an angle
function OrbitingTorus() {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current || !torusRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.22;
    groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.15;
    torusRef.current.rotation.x = t * 0.4;
  });

  return (
    <group ref={groupRef} rotation={[Math.PI / 4, 0, Math.PI / 5]}>
      <mesh ref={torusRef} position={[3.0, 0, 0]}>
        <torusGeometry args={[0.42, 0.14, 16, 40]} />
        <meshStandardMaterial
          color="#22d3ee"
          metalness={0.9}
          roughness={0.08}
          emissive="#0891b2"
          emissiveIntensity={0.6}
          transparent
          opacity={0.95}
        />
      </mesh>
    </group>
  );
}

// ─── Tech-stack orbit labels ──────────────────────────────────────────────────

const CATEGORY_COLORS: Record<string, string> = {
  backend:  "#22d3ee", // cyan
  frontend: "#818cf8", // indigo
  devops:   "#8b5cf6", // purple
  db:       "#4ade80", // green
  auth:     "#fbbf24", // amber
};

interface TechItem   { label: string; category: string }
interface RingConfig { items: TechItem[]; radius: number; y: number; speed: number; tilt: number }

const TECH_RINGS: RingConfig[] = [
  {
    items: [
      { label: "NestJS",       category: "backend"  },
      { label: "Spring Boot",  category: "backend"  },
      { label: "Node.js",      category: "backend"  },
    ],
    radius: 3.0, y: 0.5, speed: 0.14, tilt: 0.22,
  },
  {
    items: [
      { label: "React.js",   category: "frontend" },
      { label: "TypeScript", category: "frontend" },
      { label: "Next.js",    category: "frontend" },
      { label: "Docker",     category: "devops"   },
    ],
    radius: 3.8, y: -0.5, speed: -0.10, tilt: -0.18,
  },
  {
    items: [
      { label: "PostgreSQL",   category: "db"   },
      { label: "Kubernetes",   category: "devops" },
      { label: "JWT · OAuth2", category: "auth"   },
    ],
    radius: 2.7, y: 1.6, speed: 0.19, tilt: 0.32,
  },
];

function TechOrbitRing({ items, radius, y, speed, tilt }: RingConfig) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current)
      groupRef.current.rotation.y = state.clock.getElapsedTime() * speed;
  });

  return (
    <group ref={groupRef} rotation={[tilt, 0, 0]}>
      {items.map((item, i) => {
        const angle = (i / items.length) * Math.PI * 2;
        const color = CATEGORY_COLORS[item.category] ?? "#818cf8";
        return (
          <Html
            key={item.label}
            position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}
            center
          >
            <span
              style={{
                display:         "inline-block",
                padding:         "3px 10px",
                borderRadius:    "999px",
                fontSize:        "11px",
                fontWeight:      700,
                fontFamily:      "'SF Mono', 'Fira Code', 'Fira Mono', monospace",
                backgroundColor: "rgba(3, 7, 18, 0.82)",
                border:          `1px solid ${color}55`,
                color,
                backdropFilter:  "blur(6px)",
                whiteSpace:      "nowrap",
                pointerEvents:   "none",
                textShadow:      `0 0 8px ${color}99`,
                boxShadow:       `0 0 14px ${color}22`,
                letterSpacing:   "0.05em",
              }}
            >
              {item.label}
            </span>
          </Html>
        );
      })}
    </group>
  );
}

function TechOrbitLabels() {
  return (
    <>
      {TECH_RINGS.map((ring, i) => (
        <TechOrbitRing key={i} {...ring} />
      ))}
    </>
  );
}

// Thin orbital ring around the whole scene
function OrbitalRing() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.getElapsedTime();
    ringRef.current.rotation.z = t * 0.08;
    ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.15) * 0.08;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[3.4, 0.015, 8, 100]} />
      <meshBasicMaterial color="#4f46e5" transparent opacity={0.25} />
    </mesh>
  );
}

// Second orbital ring, perpendicular
function OrbitalRing2() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.getElapsedTime();
    ringRef.current.rotation.y = t * 0.06;
    ringRef.current.rotation.z = Math.PI / 2 + Math.sin(t * 0.12) * 0.1;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[2.8, 0.012, 8, 100]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={0.15} />
    </mesh>
  );
}

// Particle field background
function Particles({ count = 220 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;
      const t = Math.random();
      col[i * 3]     = 0.38 + t * 0.32;
      col[i * 3 + 1] = 0.38 + t * 0.14;
      col[i * 3 + 2] = 0.82 + t * 0.18;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color",    new THREE.BufferAttribute(col, 3));
    return geo;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.getElapsedTime() * 0.013;
    points.current.rotation.x = state.clock.getElapsedTime() * 0.007;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

// Perspective grid floor
function GridPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
      <planeGeometry args={[26, 26, 26, 26]} />
      <meshBasicMaterial color="#1e1b4b" wireframe transparent opacity={0.1} />
    </mesh>
  );
}

interface HeroSceneProps {
  mouseX?: number;
  mouseY?: number;
  reducedMotion?: boolean;
}

export function HeroScene({ mouseX = 0, mouseY = 0, reducedMotion = false }: HeroSceneProps) {
  if (reducedMotion) {
    return (
      <div
        className="w-full h-full"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(99,102,241,0.2) 0%, transparent 70%)",
        }}
      />
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[5, 5, 5]}   intensity={2.0} color="#818cf8" />
      <pointLight position={[-5, -3, -3]} intensity={1.0} color="#22d3ee" />
      <pointLight position={[0, 0, 6]}   intensity={0.6} color="#6366f1" />
      <pointLight position={[3, -2, 3]}  intensity={0.9} color="#8b5cf6" />

      <Suspense fallback={null}>
        <GeometricCore mouseX={mouseX} mouseY={mouseY} />
        <OrbitingTorus />
        <TechOrbitLabels />
        <OrbitalRing />
        <OrbitalRing2 />
        <Particles count={220} />
        <GridPlane />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
