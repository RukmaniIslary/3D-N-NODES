"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function reducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Gem({ color, accent }: { color: string; accent: string }) {
  const mesh = useRef<THREE.Mesh>(null);
  const reduced = reducedMotion();

  useFrame((_, delta) => {
    if (!mesh.current || reduced) return;
    mesh.current.rotation.y += delta * 0.3;
  });

  return (
    <Float speed={reduced ? 0 : 1.2} rotationIntensity={reduced ? 0 : 0.5} floatIntensity={reduced ? 0 : 0.7}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1.1, 0.36, 220, 32]} />
        <MeshDistortMaterial
          color={color}
          emissive={accent}
          emissiveIntensity={0.4}
          roughness={0.1}
          metalness={0.9}
          clearcoat={1}
          clearcoatRoughness={0.12}
          distort={reduced ? 0.1 : 0.28}
          speed={reduced ? 0 : 1.5}
        />
      </mesh>
    </Float>
  );
}

export default function ProductViewerScene({
  color = "#ff2d6e",
  accent = "#9a6bff",
}: {
  color?: string;
  accent?: string;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={90} color="#ffffff" />
      <pointLight position={[-5, -2, 3]} intensity={70} color={accent} />
      <pointLight position={[0, 3, -5]} intensity={60} color={color} />

      <Gem color={color} accent={accent} />

      <Sparkles count={40} scale={7} size={2} speed={0.3} opacity={0.6} color="#ffffff" />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={!reducedMotion()}
        autoRotateSpeed={0.8}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(Math.PI * 2) / 3}
      />
    </Canvas>
  );
}
