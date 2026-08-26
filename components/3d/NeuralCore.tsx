"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ─── Minimalist Geometric Wireframe Core (Warm Coffee / Amber Theme) ─────────
function ElegantGeometricCore() {
  const outerIcosaRef = useRef<THREE.Mesh>(null);
  const innerOctaRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  // Smooth rotation & subtle breathing
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (outerIcosaRef.current) {
      outerIcosaRef.current.rotation.x = t * 0.12;
      outerIcosaRef.current.rotation.y = t * 0.18;
      const s = 1 + Math.sin(t * 1.2) * 0.025;
      outerIcosaRef.current.scale.set(s, s, s);
    }

    if (innerOctaRef.current) {
      innerOctaRef.current.rotation.x = -t * 0.22;
      innerOctaRef.current.rotation.z = t * 0.26;
      const s = 1 + Math.cos(t * 1.5) * 0.04;
      innerOctaRef.current.scale.set(s, s, s);
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.06;
    }
  });

  // Warm glowing ember particles
  const particleGeo = useMemo(() => {
    const count = 130;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.6 + Math.random() * 0.8;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  return (
    <group>
      {/* Outer elegant wireframe icosahedron in Warm Amber */}
      <mesh ref={outerIcosaRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#f59e0b"
          wireframe
          transparent
          opacity={0.4}
          roughness={0.15}
          metalness={0.9}
          emissive="#d97706"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Inner glowing core octahedron in Honey Gold */}
      <mesh ref={innerOctaRef}>
        <octahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial
          color="#fbbf24"
          wireframe
          transparent
          opacity={0.8}
          roughness={0.05}
          metalness={0.95}
          emissive="#f59e0b"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Warm ember particles */}
      <points ref={pointsRef} geometry={particleGeo}>
        <pointsMaterial
          size={0.035}
          color="#fde68a"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// ─── Interactive Mouse Camera Pitch ──────────────────────────────────────────
function CameraFollow() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.05;
    camera.position.y += (pointer.y * 0.6 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

// ─── Main Component: Clean 3D Geometric Display with Telemetry Overlay ────────
export function NeuralCore() {
  return (
    <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] flex items-center justify-center select-none">
      {/* Three.js Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={0.35} />
          <pointLight position={[5, 5, 5]} color="#fbbf24" intensity={2.5} />
          <pointLight position={[-5, -5, -2]} color="#d97706" intensity={1.5} />
          <CameraFollow />
          <ElegantGeometricCore />
        </Canvas>
      </div>

      {/* Elegant Espresso Glass Telemetry Overlay Cards */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 sm:p-6 z-10">
        {/* Top-Right HUD Badge */}
        <div className="flex justify-end">
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl backdrop-blur-md"
            style={{
              background: "rgba(22, 17, 14, 0.9)",
              border: "1px solid rgba(245, 158, 11, 0.25)",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.7), 0 0 16px rgba(245, 158, 11, 0.08)"
            }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#f59e0b", boxShadow: "0 0 10px #f59e0b" }} />
            <div className="flex flex-col">
              <span className="font-mono text-[9px] tracking-wider text-white font-bold">SYSTEM ACTIVE</span>
              <span className="font-mono text-[8px] text-[#fde68a]">YOLOv8 • 40 FPS • RT-RTSP</span>
            </div>
          </div>
        </div>

        {/* Bottom-Left Telemetry Matrix */}
        <div className="flex justify-start">
          <div className="flex items-center gap-4 px-4 py-2 rounded-xl backdrop-blur-md"
            style={{
              background: "rgba(22, 17, 14, 0.9)",
              border: "1px solid rgba(245, 158, 11, 0.15)",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.7)"
            }}
          >
            <div>
              <div className="font-mono text-[8px] tracking-wider text-[#a8a29e] uppercase">Core Architecture</div>
              <div className="font-mono text-xs font-bold text-[#fbbf24]">Vision Mesh Core</div>
            </div>
            <div className="h-6 w-px bg-amber-500/20" />
            <div>
              <div className="font-mono text-[8px] tracking-wider text-[#a8a29e] uppercase">Inference Runtime</div>
              <div className="font-mono text-xs font-bold text-white">TensorRT / PyTorch</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
