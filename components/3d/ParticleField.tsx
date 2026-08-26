"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count = 500 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const { positions, speeds, phases } = useMemo(() => {
    const pos: number[] = [];
    const spd: number[] = [];
    const phs: number[] = [];
    for (let i = 0; i < count; i++) {
      pos.push(
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 30
      );
      spd.push(0.02 + Math.random() * 0.05);
      phs.push(Math.random() * Math.PI * 2);
    }
    return { positions: pos, speeds: spd, phases: phs };
  }, [count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      dummy.position.set(
        positions[i * 3] + Math.sin(t * speeds[i] + phases[i]) * 0.3,
        positions[i * 3 + 1] + Math.cos(t * speeds[i] * 0.7 + phases[i]) * 0.2,
        positions[i * 3 + 2]
      );
      const s = 0.025 + Math.sin(t + phases[i]) * 0.01;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshBasicMaterial color="#adff2f" transparent opacity={0.18} />
    </instancedMesh>
  );
}

export function ParticleField() {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 20], fov: 60 }}
        dpr={[1, 1]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Particles count={400} />
      </Canvas>
    </div>
  );
}
