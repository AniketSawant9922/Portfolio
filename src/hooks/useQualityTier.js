import { useEffect, useState } from 'react';
import { sceneConfig } from '../config/sceneConfig';

function checkWebGLSupport() {
  if (typeof window === 'undefined') return { supported: false, software: false };
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (!gl) return { supported: false, software: false };

    let renderer = '';
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
    }
    const isSoftware = /swiftshader|llvmpipe|software/i.test(renderer);

    // Clean up probe context immediately
    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) loseExt.loseContext();

    return { supported: true, software: isSoftware };
  } catch {
    return { supported: false, software: false };
  }
}

function detectTier() {
  if (typeof window === 'undefined') {
    return { tier: 'off', reducedMotion: true, isTouchDevice: false };
  }

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const isTouchDevice =
    isCoarsePointer || 'ontouchstart' in window || (navigator.maxTouchPoints ?? 0) > 0;

  if (reducedMotion) {
    return { tier: 'off', reducedMotion: true, isTouchDevice };
  }

  const webgl = checkWebGLSupport();
  if (!webgl.supported) {
    return { tier: 'off', reducedMotion: false, isTouchDevice };
  }

  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = navigator.deviceMemory ?? 4;

  if (width < 768 || isCoarsePointer || cores <= 2 || memory <= 2) {
    return { tier: 'low', reducedMotion: false, isTouchDevice };
  }

  if (webgl.software || width < 1100 || cores <= 4 || memory <= 4) {
    return { tier: 'medium', reducedMotion: false, isTouchDevice };
  }

  return { tier: 'high', reducedMotion: false, isTouchDevice };
}

export function useQualityTier() {
  const [state, setState] = useState(() => detectTier());

  useEffect(() => {
    const update = () => setState(detectTier());
    const mqMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const mqPointer = window.matchMedia?.('(pointer: coarse)');

    mqMotion?.addEventListener('change', update);
    mqPointer?.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });

    return () => {
      mqMotion?.removeEventListener('change', update);
      mqPointer?.removeEventListener('change', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return {
    tier: state.tier,
    preset: sceneConfig.qualityPresets[state.tier] || sceneConfig.qualityPresets.off,
    reducedMotion: state.reducedMotion,
    isTouchDevice: state.isTouchDevice,
  };
}
