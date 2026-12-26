import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneConfig } from '../../../config/sceneConfig';

const DUMMY = new THREE.Object3D();
const TEMP_COLOR = new THREE.Color();

export default function SkillsScene({ timelineRef, preset, weightRef }) {
  const groupRef = useRef(null);
  const tunnelRef = useRef(null);
  const gridRef = useRef(null);
  const tunnelMatRef = useRef(null);
  const gridMatRef = useRef(null);

  const streakCount = preset.streakCount || 20;
  const gridSide = preset.skillGridSide || 5;
  const cubeTotal = gridSide * gridSide;

  const streaks = useMemo(() => {
    const arr = [];
    for (let i = 0; i < streakCount; i++) {
      const angle = (i / streakCount) * Math.PI * 2 + (i % 3) * 0.25;
      const radius = 1.7 + (i % 4) * 0.65;
      arr.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        zBase: -14 + (i / streakCount) * 18,
        length: 1.5 + (i % 3) * 0.7,
      });
    }
    return arr;
  }, [streakCount]);

  const gridCoords = useMemo(() => {
    const arr = [];
    const half = (gridSide - 1) / 2;
    for (let r = 0; r < gridSide; r++) {
      for (let c = 0; c < gridSide; c++) {
        arr.push({
          x: (c - half) * 0.66,
          y: (r - half) * 0.66,
          dist: Math.hypot(c - half, r - half),
          idx: r * gridSide + c,
        });
      }
    }
    return arr;
  }, [gridSide]);

  useEffect(() => {
    if (!gridRef.current) return;
    for (let i = 0; i < cubeTotal; i++) {
      TEMP_COLOR.set(
        i % 3 === 0 ? sceneConfig.colors.orange : sceneConfig.colors.surface
      );
      gridRef.current.setColorAt(i, TEMP_COLOR);
    }
    if (gridRef.current.instanceColor) {
      gridRef.current.instanceColor.needsUpdate = true;
    }
    if (gridMatRef.current) {
      gridMatRef.current.needsUpdate = true;
    }
  }, [cubeTotal]);

  useFrame((state) => {
    const w = weightRef.current.skills ?? 0;
    if (!groupRef.current) return;

    groupRef.current.visible = w > 0.01;
    if (w <= 0.01) return;

    const p = timelineRef.current.perScene.skills ?? 0;
    const t = state.clock.elapsedTime;

    // Subtle tunnel transition -> clean isometric dark-glass cube grid
    const tunnelAlpha = p < 0.38 ? Math.sin((p / 0.38) * Math.PI) : 0;
    if (tunnelRef.current && tunnelMatRef.current) {
      tunnelRef.current.visible = tunnelAlpha > 0.02;
      tunnelMatRef.current.opacity = tunnelAlpha * 0.45 * w;

      if (tunnelRef.current.visible) {
        for (let i = 0; i < streakCount; i++) {
          const s = streaks[i];
          const z = ((s.zBase + p * 22 + t * 1.2) % 18) - 12;
          DUMMY.position.set(s.x, s.y, z);
          DUMMY.rotation.set(0, 0, 0);
          DUMMY.scale.set(0.028, 0.028, s.length + p * 1.3);
          DUMMY.updateMatrix();
          tunnelRef.current.setMatrixAt(i, DUMMY.matrix);
        }
        tunnelRef.current.instanceMatrix.needsUpdate = true;
      }
    }

    const gridReveal = THREE.MathUtils.clamp((p - 0.16) / 0.34, 0, 1);
    if (gridRef.current && gridMatRef.current) {
      gridRef.current.visible = gridReveal > 0.02;
      gridMatRef.current.opacity = gridReveal * 0.52 * w;

      const flatBlend = THREE.MathUtils.clamp((p - 0.45) / 0.45, 0, 1);
      gridRef.current.rotation.x = THREE.MathUtils.lerp(-0.62, -0.18, flatBlend);
      gridRef.current.rotation.y = THREE.MathUtils.lerp(0.5, 0.12, flatBlend);
      gridRef.current.position.z = THREE.MathUtils.lerp(-3.8, -2.0, gridReveal);

      if (gridRef.current.visible) {
        for (let i = 0; i < cubeTotal; i++) {
          const cell = gridCoords[i];
          const wave = Math.sin(t * 1.3 - cell.dist * 1.0 + p * 5);
          const lit = wave > 0.45;
          const zLift = lit ? 0.18 : 0;

          DUMMY.position.set(cell.x, cell.y, zLift);
          DUMMY.rotation.set(0, 0, 0);
          DUMMY.scale.set(0.46, 0.46, lit ? 0.36 : 0.2);
          DUMMY.updateMatrix();
          gridRef.current.setMatrixAt(i, DUMMY.matrix);

          TEMP_COLOR.set(
            lit
              ? sceneConfig.colors.orangeBright
              : i % 3 === 0
                ? sceneConfig.colors.orange
                : sceneConfig.colors.surface
          );
          gridRef.current.setColorAt(i, TEMP_COLOR);
        }
        gridRef.current.instanceMatrix.needsUpdate = true;
        if (gridRef.current.instanceColor) {
          gridRef.current.instanceColor.needsUpdate = true;
        }
      }
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh key={`t-${streakCount}`} ref={tunnelRef} args={[null, null, streakCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial
          ref={tunnelMatRef}
          color={sceneConfig.colors.orangeBright}
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>

      <instancedMesh key={`g-${cubeTotal}`} ref={gridRef} args={[null, null, cubeTotal]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          ref={gridMatRef}
          color="#ffffff"
          emissive={sceneConfig.colors.orange}
          emissiveIntensity={0.32 * (preset.emissiveIntensity || 1)}
          metalness={0.82}
          roughness={0.2}
          transparent
          opacity={0.52}
        />
      </instancedMesh>
    </group>
  );
}
