import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneConfig } from '../../config/sceneConfig';
import { getSceneProgress } from '../../hooks/useScrollTimeline';
import HeroScene from './scenes/HeroScene';
import AboutScene from './scenes/AboutScene';
import ProjectsScene from './scenes/ProjectsScene';
import SkillsScene from './scenes/SkillsScene';
import ExperienceScene from './scenes/ExperienceScene';
import ContactScene from './scenes/ContactScene';

const SCENE_COMPONENTS = [
  { id: 'hero', Component: HeroScene },
  { id: 'about', Component: AboutScene },
  { id: 'projects', Component: ProjectsScene },
  { id: 'skills', Component: SkillsScene },
  { id: 'experience', Component: ExperienceScene },
  { id: 'contact', Component: ContactScene },
];

function disposeMaterial(mat) {
  if (!mat) return;
  if (Array.isArray(mat)) {
    mat.forEach(disposeMaterial);
    return;
  }
  ['map', 'emissiveMap', 'roughnessMap', 'metalnessMap', 'normalMap'].forEach((key) => {
    mat[key]?.dispose?.();
  });
  mat.dispose?.();
}

function AmbientDust({ preset }) {
  const pointsRef = useRef(null);
  const count = preset.ambientParticles || 30;

  const geo = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      positions[i * 3] = (s1 - Math.floor(s1) - 0.5) * 14;
      positions[i * 3 + 1] = (s2 - Math.floor(s2) - 0.5) * 9;
      positions[i * 3 + 2] = (s3 - Math.floor(s3) - 0.5) * 8 - 3;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, [count]);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.014;
    }
  });

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        color={sceneConfig.colors.orangeBright}
        size={0.022}
        transparent
        opacity={0.18}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function SceneDirector({ timelineRef, preset, isTouchDevice }) {
  const { invalidate, camera, scene, gl } = useThree();
  const weightRef = useRef({
    hero: 1,
    about: 0,
    projects: 0,
    skills: 0,
    experience: 0,
    contact: 0,
  });

  useEffect(() => {
    timelineRef.current.invalidateCallback = invalidate;
    invalidate();
    return () => {
      timelineRef.current.invalidateCallback = null;
      // Ensure all Three.js geometries & materials are disposed on unmount
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose?.();
        if (obj.material) disposeMaterial(obj.material);
      });
      gl.dispose?.();
    };
  }, [invalidate, timelineRef, scene, gl]);

  useFrame((_, delta) => {
    const tl = timelineRef.current;
    if (tl.isTabHidden) return;

    const clampedDelta = Math.min(delta, 0.05);
    tl.smoothProgress = THREE.MathUtils.damp(
      tl.smoothProgress,
      tl.targetProgress,
      6.0,
      clampedDelta
    );

    const { perScene, activeIndex } = getSceneProgress(
      tl.ranges,
      tl.smoothProgress
    );
    tl.perScene = perScene;
    tl.activeIndex = activeIndex;

    // Fade 3D strength further behind text-dense sections (About, Experience)
    SCENE_COMPONENTS.forEach((s, idx) => {
      const textFade = s.id === 'about' || s.id === 'experience' ? 0.65 : 1.0;
      const targetWeight = idx === activeIndex ? textFade : 0;
      const current = weightRef.current[s.id] ?? 0;
      weightRef.current[s.id] = THREE.MathUtils.damp(current, targetWeight, 5.5, clampedDelta);
    });

    const allowParallax = preset.allowParallax && !isTouchDevice;
    const targetCamX = allowParallax ? tl.pointerX * 0.28 : 0;
    const targetCamY = allowParallax ? -tl.pointerY * 0.18 : 0;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 4.2, clampedDelta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 4.2, clampedDelta);
    camera.lookAt(0, 0, 0);

    const stillDamping = Math.abs(tl.targetProgress - tl.smoothProgress) > 0.0004;
    const pointerSettling =
      allowParallax &&
      (Math.abs(camera.position.x - targetCamX) > 0.002 ||
        Math.abs(camera.position.y - targetCamY) > 0.002);
    const activeId = SCENE_COMPONENTS[activeIndex]?.id;
    const activeAmbient =
      preset.allowParallax && (activeId === 'hero' || activeId === 'contact');

    if (stillDamping || pointerSettling || activeAmbient) {
      invalidate();
    }
  });

  return (
    <>
      <fog attach="fog" args={[sceneConfig.colors.background, 4.5, 15]} />
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 4, 5]} intensity={1.4} color={sceneConfig.colors.amber} />
      <pointLight position={[-4, -3, 3]} intensity={1.1} color={sceneConfig.colors.orangeBright} />

      <AmbientDust preset={preset} />

      {/* Keep all lightweight procedural scenes mounted so fast scrolling never hits shader recompilation; hidden via group.visible */}
      {SCENE_COMPONENTS.map(({ id, Component }) => (
        <Component
          key={id}
          timelineRef={timelineRef}
          preset={preset}
          weightRef={weightRef}
        />
      ))}
    </>
  );
}

export default function SceneCanvas({ timelineRef, preset, isTouchDevice }) {
  const [contextLost, setContextLost] = useState(false);
  const [ready, setReady] = useState(false);
  const cleanupListenersRef = useRef(null);

  useEffect(() => {
    return () => {
      cleanupListenersRef.current?.();
    };
  }, []);

  if (preset.enabled === false) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none transition-opacity duration-500"
      style={{ opacity: contextLost ? 0 : ready ? (preset.canvasOpacity ?? 0.5) : 0 }}
    >
      <Canvas
        frameloop="demand"
        dpr={preset.dpr}
        camera={{ position: [0, 0, 6], fov: 46, near: 0.1, far: 30 }}
        gl={{
          antialias: preset.dpr !== 1,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          cleanupListenersRef.current?.();

          const handleLost = (e) => {
            e.preventDefault();
            setContextLost(true);
          };
          const handleRestored = () => {
            setContextLost(false);
            timelineRef.current.invalidateCallback?.();
          };

          gl.domElement.addEventListener('webglcontextlost', handleLost, false);
          gl.domElement.addEventListener('webglcontextrestored', handleRestored, false);

          cleanupListenersRef.current = () => {
            gl.domElement.removeEventListener('webglcontextlost', handleLost, false);
            gl.domElement.removeEventListener('webglcontextrestored', handleRestored, false);
          };

          setReady(true);
        }}
      >
        <SceneDirector
          timelineRef={timelineRef}
          preset={preset}
          isTouchDevice={isTouchDevice}
        />
      </Canvas>
    </div>
  );
}
