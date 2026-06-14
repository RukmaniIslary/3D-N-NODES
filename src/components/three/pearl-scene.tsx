"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Torus,
  AdaptiveDpr,
} from "@react-three/drei";
import * as THREE from "three";

function useReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Pearl({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!mesh.current || reduced) return;
    mesh.current.rotation.y += delta * 0.18;
    mesh.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
  });

  return (
    <Float
      speed={reduced ? 0 : 1.4}
      rotationIntensity={reduced ? 0 : 0.4}
      floatIntensity={reduced ? 0 : 0.9}
    >
      <mesh ref={mesh} castShadow>
        <icosahedronGeometry args={[1.55, 24]} />
        <MeshDistortMaterial
          color="#ff2d6e"
          emissive="#9a6bff"
          emissiveIntensity={0.35}
          roughness={0.08}
          metalness={0.85}
          clearcoat={1}
          clearcoatRoughness={0.1}
          distort={reduced ? 0.18 : 0.38}
          speed={reduced ? 0 : 1.8}
        />
      </mesh>
    </Float>
  );
}

function Ring({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.z += delta * 0.25;
    group.current.rotation.x += delta * 0.06;
  });

  return (
    <group ref={group} rotation={[Math.PI / 2.6, 0, 0]}>
      <Torus args={[3.1, 0.022, 16, 160]}>
        <meshStandardMaterial
          color="#4d8bff"
          emissive="#4d8bff"
          emissiveIntensity={1.4}
          roughness={0.3}
          metalness={0.6}
        />
      </Torus>
      <Torus args={[3.6, 0.012, 16, 160]} rotation={[0.4, 0.2, 0]}>
        <meshStandardMaterial
          color="#ff5cc8"
          emissive="#ff5cc8"
          emissiveIntensity={1.2}
          roughness={0.3}
          metalness={0.6}
        />
      </Torus>
    </group>
  );
}

function Orbs({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(
    () =>
      [
        { p: [2.6, 1.2, -1] as const, c: "#5defef", s: 0.18 },
        { p: [-2.8, -0.8, 0.5] as const, c: "#9a6bff", s: 0.22 },
        { p: [2.2, -1.6, 1] as const, c: "#ff2d6e", s: 0.14 },
        { p: [-2.2, 1.6, -0.5] as const, c: "#4d8bff", s: 0.16 },
      ],
    []
  );

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y -= delta * 0.12;
  });

  return (
    <group ref={group}>
      {positions.map((o, i) => (
        <Float key={i} speed={reduced ? 0 : 2} floatIntensity={reduced ? 0 : 1.5}>
          <mesh position={o.p}>
            <sphereGeometry args={[o.s, 32, 32]} />
            <meshStandardMaterial
              color={o.c}
              emissive={o.c}
              emissiveIntensity={1.6}
              roughness={0.2}
              metalness={0.4}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function PearlScene() {
  const reduced = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <AdaptiveDpr pixelated />
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 6, 6]} intensity={120} color="#ff5cc8" />
      <pointLight position={[-6, -3, 4]} intensity={90} color="#4d8bff" />
      <pointLight position={[0, 4, -6]} intensity={70} color="#9a6bff" />
      <spotLight position={[0, 8, 4]} angle={0.4} intensity={60} color="#ffffff" />

      <Pearl reduced={reduced} />
      <Ring reduced={reduced} />
      <Orbs reduced={reduced} />

      <Sparkles
        count={70}
        scale={11}
        size={2.4}
        speed={reduced ? 0 : 0.4}
        opacity={0.7}
        color="#ffffff"
      />
    </Canvas>
  );
}
