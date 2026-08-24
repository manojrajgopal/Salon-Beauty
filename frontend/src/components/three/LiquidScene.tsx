"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";

function CentralForm() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.12;
    ref.current.rotation.z = Math.sin(t * 0.15) * 0.1;
  });
  return (
    <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh ref={ref} scale={1.6}>
        <icosahedronGeometry args={[1, 24]} />
        <MeshDistortMaterial
          color="#c9a678"
          roughness={0.18}
          metalness={0.55}
          distort={0.32}
          speed={1.4}
          emissive="#5a3f22"
          emissiveIntensity={0.12}
        />
      </mesh>
    </Float>
  );
}

function Orbs() {
  const orbs = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        pos: [
          Math.cos((i / 7) * Math.PI * 2) * 3.2,
          Math.sin((i / 7) * Math.PI * 2) * 1.8,
          -1 - (i % 3),
        ] as [number, number, number],
        scale: 0.12 + (i % 3) * 0.06,
        speed: 0.8 + (i % 4) * 0.3,
      })),
    []
  );
  return (
    <>
      {orbs.map((o, i) => (
        <Float key={i} speed={o.speed} rotationIntensity={0.4} floatIntensity={1.4}>
          <mesh position={o.pos} scale={o.scale}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial
              color="#efe7da"
              roughness={0.1}
              metalness={0.3}
              emissive="#b08d57"
              emissiveIntensity={0.15}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Rig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function LiquidScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.4} color="#fff4e0" />
        <pointLight position={[-4, -2, 2]} intensity={2} color="#d6b0a8" />
        <pointLight position={[3, -3, -2]} intensity={1.5} color="#b08d57" />
        <CentralForm />
        <Orbs />
        <Rig />
      </Suspense>
    </Canvas>
  );
}
