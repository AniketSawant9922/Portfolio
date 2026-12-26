import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneConfig } from '../../../config/sceneConfig';

const DUMMY = new THREE.Object3D();

export default function HeroScene({ timelineRef, preset, weightRef }) {
  const groupRef = useRef(null);
  const instancedRef = useRef(null);
  const ringRef = useRef(null);
  const innerRingRef = useRef(null);
  const matRef = useRef(null);

  const count = preset.cubeClusterCount || 10;

  const cubeData = useMemo(() => {
    const items = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const t = i / Math.max(1, count - 1);
      const y = 1 - t * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const r = 0.85 + (i % 3) * 0.25;
      items.push({
        basePos: new THREE.Vector3(
          Math.cos(theta) * radiusAtY * r,
          y * r * 0.8,
          Math.sin(theta) * radiusAtY * r
        ),
        scale: 0.34 + (i % 3) * 0.09,
        speed: 0.28 + (i % 4) * 0.08,
        phase: i * 0.7,
      });
    }
    return items;
  }, [count]);

  useFrame((state, delta) => {
    const w = weightRef.current.hero ?? 0;
    if (!groupRef.current) return;

    groupRef.current.visible = w > 0.01;
    if (w <= 0.01) return;

    const p = timelineRef.current.perScene.hero ?? 0;
    const t = state.clock.elapsedTime;

    const targetZ = THREE.MathUtils.lerp(-2.2, 3.0, Math.pow(p, 1.35));
    const targetX = THREE.MathUtils.lerp(1.5, 0.3, p);
    const scaleBoost = THREE.MathUtils.lerp(1.0, 1.4, p) * (0.78 + 0.22 * w);

    groupRef.current.position.set(targetX, THREE.MathUtils.lerp(0.05, 0, p), targetZ);
    groupRef.current.scale.setScalar(scaleBoost);
    groupRef.current.rotation.y += delta * 0.14;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.1 + p * 0.3;

    if (instancedRef.current) {
      for (let i = 0; i < count; i++) {
        const item = cubeData[i];
        const explode = 1 + p * 1.25;
        DUMMY.position.set(
          item.basePos.x * explode,
          item.basePos.y * explode + Math.sin(t * item.speed + item.phase) * 0.04,
          item.basePos.z * explode
        );
        DUMMY.rotation.set(
          t * 0.22 * item.speed + item.phase,
          t * 0.3 * item.speed,
          item.phase * 0.5
        );
        DUMMY.scale.setScalar(item.scale);
        DUMMY.updateMatrix();
        instancedRef.current.setMatrixAt(i, DUMMY.matrix);
      }
      instancedRef.current.instanceMatrix.needsUpdate = true;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.14 + p * 1.0;
      ringRef.current.rotation.x = 0.65 + p * 0.35;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.2;
      innerRingRef.current.rotation.y = 0.4 + p * 0.7;
    }
    if (matRef.current) {
      matRef.current.opacity = 0.58 * w;
      matRef.current.emissiveIntensity = (0.35 + p * 0.35) * preset.emissiveIntensity;
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh key={count} ref={instancedRef} args={[null, null, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          ref={matRef}
          color={sceneConfig.colors.surface}
          emissive={sceneConfig.colors.orangeBright}
          emissiveIntensity={0.42}
          metalness={0.85}
          roughness={0.16}
          transparent
          opacity={0.58}
        />
      </instancedMesh>

      <mesh ref={ringRef}>
        <torusGeometry args={[1.75, 0.015, 12, 72]} />
        <meshBasicMaterial
          color={sceneConfig.colors.amber}
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.28, 0.01, 10, 64]} />
        <meshBasicMaterial
          color={sceneConfig.colors.orange}
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
