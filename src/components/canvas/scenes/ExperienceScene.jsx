import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneConfig } from '../../../config/sceneConfig';

export default function ExperienceScene({ timelineRef, preset, weightRef }) {
  const groupRef = useRef(null);
  const nodeRefs = useRef([]);

  const { tubeGeo, waypoints } = useMemo(() => {
    const pts = [
      new THREE.Vector3(-2.6, 1.0, -6),
      new THREE.Vector3(-0.9, 0.35, -3),
      new THREE.Vector3(1.1, -0.2, 0),
      new THREE.Vector3(-0.7, -0.45, 3),
      new THREE.Vector3(1.4, -0.8, 6),
    ];
    const curve = new THREE.CatmullRomCurve3(pts);
    return {
      tubeGeo: new THREE.TubeGeometry(curve, 56, 0.02, 8, false),
      waypoints: pts.slice(1, 5),
    };
  }, []);

  useEffect(() => () => tubeGeo.dispose(), [tubeGeo]);

  useFrame((state) => {
    const w = weightRef.current.experience ?? 0;
    if (!groupRef.current) return;

    groupRef.current.visible = w > 0.01;
    if (w <= 0.01) return;

    const p = timelineRef.current.perScene.experience ?? 0;
    const t = state.clock.elapsedTime;

    groupRef.current.position.z = THREE.MathUtils.lerp(-2.5, 4.8, p);
    groupRef.current.position.x = Math.sin(p * Math.PI) * -0.7;
    groupRef.current.position.y = THREE.MathUtils.lerp(-0.35, 0.45, p);

    nodeRefs.current.forEach((node, idx) => {
      if (!node) return;
      node.rotation.y = t * 0.35 + idx;
      node.rotation.x = t * 0.2;
      const activeScale = 0.88 + 0.16 * Math.sin(t * 1.1 + idx);
      node.scale.setScalar(activeScale * w);
    });
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial
          color={sceneConfig.colors.orangeBright}
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {waypoints.map((pt, idx) => (
        <group
          key={idx}
          position={[pt.x, pt.y, pt.z]}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
        >
          <mesh>
            <octahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial
              color={sceneConfig.colors.surface}
              emissive={sceneConfig.colors.amber}
              emissiveIntensity={0.45 * (preset.emissiveIntensity || 1)}
              metalness={0.82}
              roughness={0.18}
              transparent
              opacity={0.55}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.48, 0.01, 8, 36]} />
            <meshBasicMaterial
              color={sceneConfig.colors.orange}
              transparent
              opacity={0.32}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
