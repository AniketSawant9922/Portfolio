import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneConfig } from '../../../config/sceneConfig';

export default function ProjectsScene({ timelineRef, preset, weightRef }) {
  const groupRef = useRef(null);
  const panelRefs = useRef([]);

  const panels = useMemo(
    () => [
      { baseX: -2.2, baseY: 0.4, baseZ: -3.4, tiltY: 0.22 },
      { baseX: 0.0, baseY: 0.1, baseZ: -2.2, tiltY: 0.0 },
      { baseX: 2.2, baseY: -0.2, baseZ: -3.2, tiltY: -0.22 },
    ],
    []
  );

  useFrame((state) => {
    const w = weightRef.current.projects ?? 0;
    if (!groupRef.current) return;

    groupRef.current.visible = w > 0.01;
    if (w <= 0.01) return;

    const p = timelineRef.current.perScene.projects ?? 0;
    const t = state.clock.elapsedTime;

    panelRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = panels[idx];
      const focusWindow = Math.max(0, 1 - Math.abs(p * 2.1 - idx * 0.75));
      const zShift = focusWindow * 1.45;

      mesh.position.set(
        cfg.baseX * (1 - focusWindow * 0.16),
        cfg.baseY + Math.sin(t * 0.55 + idx * 1.4) * 0.06,
        cfg.baseZ + zShift
      );
      mesh.rotation.y = cfg.tiltY * (1 - focusWindow * 0.65);
      mesh.rotation.x = -0.06 + focusWindow * 0.05;
      mesh.scale.setScalar((0.9 + focusWindow * 0.14) * (0.7 + 0.3 * w));
    });
  });

  return (
    <group ref={groupRef}>
      {panels.map((_, idx) => (
        <group
          key={idx}
          ref={(el) => {
            panelRefs.current[idx] = el;
          }}
        >
          <mesh>
            <boxGeometry args={[1.85, 2.35, 0.04]} />
            <meshStandardMaterial
              color={sceneConfig.colors.surface}
              emissive={sceneConfig.colors.orangeBright}
              emissiveIntensity={0.14 * (preset.emissiveIntensity || 1)}
              metalness={0.85}
              roughness={0.16}
              transparent
              opacity={0.34}
            />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <planeGeometry args={[1.78, 2.28]} />
            <meshBasicMaterial
              color={sceneConfig.colors.amber}
              wireframe
              transparent
              opacity={0.14}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
