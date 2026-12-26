import React, { Component, Suspense, lazy } from 'react';
import { MotionConfig } from 'motion/react';
import ScrollProgress from './components/motion/ScrollProgress';
import Navbar from './components/Navbar';
import ScrollHud from './components/ScrollHud';
import FloatingResumeButton from './components/FloatingResumeButton';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import EducationAndCertifications from './components/EducationAndCertifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useQualityTier } from './hooks/useQualityTier';
import { useScrollTimeline } from './hooks/useScrollTimeline';

const SceneCanvas = lazy(() => import('./components/canvas/SceneCanvas'));

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function App() {
  const { tier, preset, isTouchDevice } = useQualityTier();
  const { timelineRef, hudState } = useScrollTimeline();
  const webglEnabled = tier !== 'off' && preset.enabled !== false;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen min-h-[100svh] bg-[#0B0D12] text-slate-100 flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#F59E0B] focus:text-[#0B0D12] focus:text-xs focus:font-extrabold focus:uppercase focus:tracking-wider focus:shadow-xl"
        >
          Skip to main content
        </a>

        {/* Static CSS Fallback Gradient (active in 'off' tier & subtle ambient under WebGL) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 22%, rgba(245, 158, 11, 0.1), transparent 45%), radial-gradient(circle at 20% 78%, rgba(249, 115, 22, 0.07), transparent 45%)',
          }}
        />

        {/* Lazy-loaded Fixed 3D WebGL Scrollytelling Canvas */}
        {webglEnabled && (
          <CanvasErrorBoundary>
            <Suspense fallback={null}>
              <SceneCanvas
                timelineRef={timelineRef}
                preset={preset}
                isTouchDevice={isTouchDevice}
              />
            </Suspense>
          </CanvasErrorBoundary>
        )}

        <ScrollProgress />
        <Navbar />
        <ScrollHud hudState={hudState} />
        <FloatingResumeButton />

        <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 overflow-x-clip focus:outline-none">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <EducationAndCertifications />
          <Contact />
        </main>

        <div className="relative z-10 overflow-x-clip">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
