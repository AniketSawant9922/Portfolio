import { useEffect, useRef, useState } from 'react';
import { sceneConfig } from '../config/sceneConfig';

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function measureSectionRanges() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return sceneConfig.scenes.map((s) => ({
      id: s.id,
      label: s.label,
      start: s.defaultRange[0],
      end: s.defaultRange[1],
      anchorId: s.domIds[0],
    }));
  }

  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );

  const measured = sceneConfig.scenes.map((scene) => {
    const elements = scene.domIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) {
      return {
        id: scene.id,
        label: scene.label,
        start: scene.defaultRange[0],
        end: scene.defaultRange[1],
        anchorId: scene.domIds[0],
      };
    }

    const firstRect = elements[0].getBoundingClientRect();
    const lastRect = elements[elements.length - 1].getBoundingClientRect();
    const topY = firstRect.top + window.scrollY;
    const bottomY = lastRect.bottom + window.scrollY;

    // Offset so a section becomes active cleanly as its top enters upper-mid viewport
    const triggerOffset = window.innerHeight * 0.35;
    const start = clamp01((topY - triggerOffset) / maxScroll);
    const end = clamp01((bottomY - triggerOffset) / maxScroll);

    return {
      id: scene.id,
      label: scene.label,
      start,
      end: Math.max(start + 0.04, end),
      anchorId: scene.domIds[0],
    };
  });

  // Normalize first start to 0 and last end to 1 for seamless continuity
  if (measured.length > 0) {
    measured[0].start = 0;
    for (let i = 1; i < measured.length; i++) {
      measured[i].start = measured[i - 1].end;
    }
    measured[measured.length - 1].end = 1;
  }

  return measured;
}

export function getSceneProgress(ranges, globalProgress) {
  const perScene = {};
  let activeIndex = 0;

  for (let i = 0; i < ranges.length; i++) {
    const r = ranges[i];
    const span = Math.max(0.001, r.end - r.start);
    const local = clamp01((globalProgress - r.start) / span);
    perScene[r.id] = local;

    if (globalProgress >= r.start && (globalProgress <= r.end || i === ranges.length - 1)) {
      activeIndex = i;
    }
  }

  return { perScene, activeIndex };
}

export function useScrollTimeline() {
  const timelineRef = useRef({
    targetProgress: 0,
    smoothProgress: 0,
    ranges: measureSectionRanges(),
    perScene: {},
    activeIndex: 0,
    pointerX: 0,
    pointerY: 0,
    isTabHidden: false,
    invalidateCallback: null,
  });

  const [hudState, setHudState] = useState({
    progressPercent: 0,
    activeIndex: 0,
    activeSceneId: 'hero',
    ranges: timelineRef.current.ranges,
  });

  useEffect(() => {
    const readScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return clamp01(window.scrollY / maxScroll);
    };

    const syncRangesAndTarget = (snap = false) => {
      const state = timelineRef.current;
      state.ranges = measureSectionRanges();
      const target = readScrollProgress();
      state.targetProgress = target;
      if (snap) {
        state.smoothProgress = target;
      }

      const { perScene, activeIndex } = getSceneProgress(state.ranges, target);
      state.perScene = perScene;
      state.activeIndex = activeIndex;

      const percent = Math.round(target * 100);
      const activeSceneId = state.ranges[activeIndex]?.id || 'hero';

      setHudState((prev) => {
        if (
          prev.progressPercent === percent &&
          prev.activeIndex === activeIndex &&
          prev.activeSceneId === activeSceneId &&
          prev.ranges === state.ranges
        ) {
          return prev;
        }
        return {
          progressPercent: percent,
          activeIndex,
          activeSceneId,
          ranges: state.ranges,
        };
      });

      state.invalidateCallback?.();
    };

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const state = timelineRef.current;
        const target = readScrollProgress();
        state.targetProgress = target;

        const { perScene, activeIndex } = getSceneProgress(state.ranges, target);
        state.perScene = perScene;
        state.activeIndex = activeIndex;

        const percent = Math.round(target * 100);
        const activeSceneId = state.ranges[activeIndex]?.id || 'hero';

        setHudState((prev) =>
          prev.progressPercent === percent && prev.activeIndex === activeIndex
            ? prev
            : {
                progressPercent: percent,
                activeIndex,
                activeSceneId,
                ranges: state.ranges,
              }
        );

        state.invalidateCallback?.();
      });
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const state = timelineRef.current;
      state.pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      state.pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      state.invalidateCallback?.();
    };

    const handleVisibility = () => {
      timelineRef.current.isTabHidden = document.hidden;
      if (!document.hidden) {
        timelineRef.current.invalidateCallback?.();
      }
    };

    const handlePopState = () => syncRangesAndTarget(true);

    let resizeRafId = 0;
    const handleResize = () => {
      if (resizeRafId) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        syncRangesAndTarget(false);
      });
    };

    // Sync initial scroll position (supports reload/back-forward scroll restoration)
    syncRangesAndTarget(true);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleResize)
        : null;
    resizeObserver?.observe(document.body);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return { timelineRef, hudState };
}
