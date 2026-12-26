import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneConfig } from '../../../config/sceneConfig';

export default function ContactScene({ timelineRef, preset, weightRef }) {
  const groupRef = useRef(null);
  const pointsRef = useRef(null);
  const haloRef = useRef(null);
  const outerHaloRef = useRef(null);
  const pointsMatRef = useRef(null);

  const particleCount = preset.globeParticles || 420;

  const sphereGeo = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const radius = 2.4;

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / Math.max(1, particleCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      positions[i * 3] = Math.cos(theta) * rAtY * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * rAtY * radius;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [particleCount]);

  useEffect(() => () => sphereGeo.dispose(), [sphereGeo]);

  useFrame((state, delta) => {
    const w = weightRef.current.contact ?? 0;
    if (!groupRef.current) return;

    groupRef.current.visible = w > 0.01;
    if (w <= 0.01) return;

    const p = timelineRef.current.perScene.contact ?? 0;
    const t = state.clock.elapsedTime;

    const scale = THREE.MathUtils.lerp(0.8, 1.08, Math.min(1, p * 1.4)) * (0.72 + 0.28 * w);
    groupRef.current.position.set(0, -0.05, THREE.MathUtils.lerp(-2.4, -0.8, p));
    groupRef.current.scale.setScalar(scale);

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.1;
      pointsRef.current.rotation.x = Math.sin(t * 0.16) * 0.1;
    }
    if (pointsMatRef.current) {
      pointsMatRef.current.opacity = 0.44 * w;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.12;
    }
    if (outerHaloRef.current) {
      outerHaloRef.current.rotation.z = -t * 0.09;
      outerHaloRef.current.rotation.y = Math.sin(t * 0.2) * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={sphereGeo}>
        <pointsMaterial
          ref={pointsMatRef}
          color={sceneConfig.colors.orangeBright}
          size={0.032}
          sizeAttenuation
          transparent
          opacity={0.44}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <mesh ref={haloRef}>
        <torusGeometry args={[2.56, 0.018, 12, 96]} />
        <meshBasicMaterial
          color={sceneConfig.colors.amber}
          transparent
          opacity={0.34}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={outerHaloRef}>
        <torusGeometry args={[2.86, 0.01, 10, 96]} />
        <meshBasicMaterial
          color={sceneConfig.colors.orange}
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
