import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneConfig } from '../../../config/sceneConfig';

export default function AboutScene({ timelineRef, preset, weightRef }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const wireRef = useRef(null);
  const shardsRef = useRef([]);
  const arc1Ref = useRef(null);
  const coreMatRef = useRef(null);
  const wireMatRef = useRef(null);

  const shardOffsets = useMemo(
    () => [
      new THREE.Vector3(1.15, 0.85, 0.35),
      new THREE.Vector3(-1.25, 0.72, -0.3),
      new THREE.Vector3(0.95, -0.9, -0.35),
      new THREE.Vector3(-1.05, -0.82, 0.45),
    ],
    []
  );

  useFrame((state, delta) => {
    const w = weightRef.current.about ?? 0;
    if (!groupRef.current) return;

    groupRef.current.visible = w > 0.01;
    if (w <= 0.01) return;

    const p = timelineRef.current.perScene.about ?? 0;
    const t = state.clock.elapsedTime;

    const swell = Math.sin(Math.min(1, p * 1.15) * Math.PI);
    const baseScale = THREE.MathUtils.lerp(0.7, 1.85, swell) * (0.6 + 0.4 * w);

    groupRef.current.position.set(0.3, 0, THREE.MathUtils.lerp(-1.8, 0.2, p));

    if (coreRef.current && wireRef.current) {
      const splitShrink = p > 0.55 ? THREE.MathUtils.lerp(1, 0.4, (p - 0.55) / 0.45) : 1;
      coreRef.current.scale.setScalar(baseScale * splitShrink);
      wireRef.current.scale.setScalar(baseScale * 1.06 * splitShrink);

      coreRef.current.rotation.y += delta * 0.18;
      coreRef.current.rotation.x = 0.35 + p * 0.95;
      wireRef.current.rotation.copy(coreRef.current.rotation);
    }

    if (coreMatRef.current) {
      coreMatRef.current.opacity = 0.36 * w * (p > 0.7 ? 1 - (p - 0.7) / 0.3 : 1);
      coreMatRef.current.emissiveIntensity = (0.3 + swell * 0.35) * preset.emissiveIntensity;
    }
    if (wireMatRef.current) {
      wireMatRef.current.opacity = 0.32 * w;
    }

    const splitAmount = Math.max(0, (p - 0.32) / 0.68);
    shardsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const offset = shardOffsets[idx];
      mesh.position.set(
        offset.x * splitAmount * 2.2,
        offset.y * splitAmount * 1.9 + Math.sin(t + idx) * 0.06,
        offset.z * splitAmount * 1.8
      );
      mesh.rotation.x = t * 0.22 + idx;
      mesh.rotation.y = t * 0.28 + p * 1.6;
      mesh.scale.setScalar((0.36 + splitAmount * 0.38) * w);
    });

    if (arc1Ref.current) {
      arc1Ref.current.rotation.z = -0.35 + p * 1.2;
      arc1Ref.current.rotation.y = 0.55 + p * 0.7;
      arc1Ref.current.scale.setScalar(0.85 + p * 0.75);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          ref={coreMatRef}
          color={sceneConfig.colors.surface}
          emissive={sceneConfig.colors.orange}
          emissiveIntensity={0.45}
          metalness={0.85}
          roughness={0.16}
          transparent
          opacity={0.36}
          flatShading
        />
      </mesh>

      <mesh ref={wireRef}>
        <octahedronGeometry args={[1.08, 0]} />
        <meshBasicMaterial
          ref={wireMatRef}
          color={sceneConfig.colors.orangeBright}
          wireframe
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {shardOffsets.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            shardsRef.current[idx] = el;
          }}
        >
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color={sceneConfig.colors.surface}
            emissive={sceneConfig.colors.orangeBright}
            emissiveIntensity={0.45}
            metalness={0.82}
            roughness={0.2}
            flatShading
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}

      <mesh ref={arc1Ref}>
        <torusGeometry args={[2.35, 0.013, 10, 80, Math.PI * 1.1]} />
        <meshBasicMaterial
          color={sceneConfig.colors.amber}
          transparent
          opacity={0.24}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
