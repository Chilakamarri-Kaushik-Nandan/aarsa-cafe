import { Suspense, useCallback, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CoffeeScene } from './CoffeeScene';
import {
  INTRO_DURATION,
  INTRO_PHASES,
  getPhaseForTime,
} from './AnimationHelpers';
import { LoadingScreen } from '../components/LoadingScreen';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useWebGLSupport } from '../hooks/useWebGLSupport';

export function CoffeeIntro({ onFinish }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasWebGL = useWebGLSupport();

  // Capture mobile mode once on mount so mobile URL-bar resizes never tear down the 3D scene
  const [isMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [contextLost, setContextLost] = useState(false);
  const [forcePlayReducedMotion, setForcePlayReducedMotion] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const hasCompletedRef = useRef(false);
  const chapterIdRef = useRef(null);
  const chapterLabelRef = useRef(null);
  const progressPctRef = useRef(null);
  const progressBarRef = useRef(null);

  const handleComplete = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    setIsFadingOut(true);
    setTimeout(() => {
      onFinish?.();
    }, 600);
  }, [onFinish]);

  // Mutates HUD DOM refs directly at 60fps with ZERO React re-renders of <Canvas>
  const handleProgressTick = useCallback((elapsedSeconds) => {
    const pct = Math.min(
      100,
      Math.max(0, Math.round((elapsedSeconds / INTRO_DURATION) * 100))
    );
    const phase = getPhaseForTime(elapsedSeconds);

    if (chapterIdRef.current) {
      chapterIdRef.current.textContent = `Chapter ${phase.id}`;
    }
    if (chapterLabelRef.current) {
      chapterLabelRef.current.textContent = phase.label;
    }
    if (progressPctRef.current) {
      progressPctRef.current.textContent = `${pct}%`;
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${pct}%`;
    }
  }, []);

  // Fallback experience when user prefers reduced motion or WebGL is unavailable/lost.
  // Never auto-skips unexpectedly — user enters smoothly when ready.
  if ((prefersReducedMotion && !forcePlayReducedMotion) || !hasWebGL || contextLost) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isFadingOut ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 w-full h-dvh z-50 flex flex-col items-center justify-center bg-[#17110E] text-[#E9DCC7] px-6 text-center"
      >
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C6A16B]/30 bg-[#302018]/60 text-[#C6A16B] text-xs tracking-[0.22em] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            {!hasWebGL || contextLost
              ? 'Cinematic Fallback'
              : 'Reduced Motion Mode'}
          </div>
          <h1 className="font-display text-5xl sm:text-7xl tracking-[0.22em] text-[#FFFFFF]">
            AARSA
          </h1>
          <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#C6A16B]">
            Every Cup Tells a Story.
          </p>
          <p className="mt-4 text-sm text-[#E9DCC7]/75 leading-relaxed">
            Single-origin beans, slow-roasted craft, and quiet luxury in every
            pour.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {prefersReducedMotion && hasWebGL && !contextLost && (
              <button
                type="button"
                onClick={() => setForcePlayReducedMotion(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C6A16B]/45 bg-[#302018]/70 text-[#E9DCC7] text-xs font-semibold uppercase tracking-[0.18em] hover:border-[#C6A16B] transition cursor-pointer"
              >
                Play 3D Intro
              </button>
            )}
            <button
              type="button"
              onClick={handleComplete}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#C6A16B] text-[#17110E] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d8b580] transition cursor-pointer"
            >
              Enter AARSA <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isFadingOut ? 0 : 1 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 w-full h-dvh z-50 bg-[#17110E] overflow-hidden select-none"
      aria-label="AARSA 3D Coffee Experience"
    >
      {/* 3D WebGL Canvas */}
      <Suspense fallback={<LoadingScreen message="Brewing 3D Experience..." />}>
        <Canvas
          style={{ width: '100%', height: '100%', display: 'block' }}
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{
            position: [0.2, 3.4, 8.4],
            fov: isMobile ? 44 : 38,
            near: 0.1,
            far: 50,
          }}
          gl={{
            antialias: true,
            powerPreference: 'default',
            toneMappingExposure: 1.12,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
          }}
        >
          <CoffeeScene
            isMobile={isMobile}
            onProgressTick={handleProgressTick}
            onComplete={handleComplete}
          />
        </Canvas>
      </Suspense>

      {/* Subtle Luxury Depth Vignette Overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 52%, rgba(23,17,14,0.65) 100%)',
        }}
      />

      {/* Top Brand Crest & Phase Indicator */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 flex items-center justify-between px-6 sm:px-10 pt-6 sm:pt-8">
        <div>
          <span className="font-display text-xl sm:text-2xl tracking-[0.28em] text-[#FFFFFF]">
            AARSA
          </span>
          <p className="text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#C6A16B]/85 mt-1">
            Every Cup Tells a Story
          </p>
        </div>

        <div className="text-right">
          <span
            ref={chapterIdRef}
            className="text-[10px] tracking-[0.24em] uppercase text-[#E9DCC7]/60 block"
          >
            Chapter {INTRO_PHASES[0].id}
          </span>
          <span
            ref={chapterLabelRef}
            className="font-editorial italic text-base sm:text-lg text-[#C6A16B]"
          >
            {INTRO_PHASES[0].label}
          </span>
        </div>
      </div>

      {/* Bottom Progress & Skip Intro Control */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 sm:px-10 pb-7 sm:pb-9">
        <div className="w-full sm:w-64">
          <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#E9DCC7]/60 mb-2">
            <span>Interactive 3D Film</span>
            <span ref={progressPctRef}>0%</span>
          </div>
          <div className="h-[2px] w-full bg-[#302018] rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full bg-[#C6A16B]"
              style={{ width: '0%' }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleComplete}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C6A16B]/45 bg-[#17110E]/75 backdrop-blur-md text-[#E9DCC7] hover:text-[#FFFFFF] hover:border-[#C6A16B] hover:bg-[#302018]/80 text-xs uppercase tracking-[0.18em] transition cursor-pointer"
        >
          Skip Intro <ArrowRight className="w-3.5 h-3.5 text-[#C6A16B]" />
        </button>
      </div>
    </motion.div>
  );
}
