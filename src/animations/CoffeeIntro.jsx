import { Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CoffeeScene } from './CoffeeScene';
import { INTRO_PHASES } from './AnimationHelpers';
import { LoadingScreen } from '../components/LoadingScreen';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useWebGLSupport } from '../hooks/useWebGLSupport';
import { useIsMobile } from '../hooks/useIsMobile';

export function CoffeeIntro({ onFinish }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasWebGL = useWebGLSupport();
  const isMobile = useIsMobile(768);

  const [currentPhase, setCurrentPhase] = useState(INTRO_PHASES[0]);
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const handleComplete = useCallback(() => {
    setIsFadingOut(true);
    setTimeout(() => {
      onFinish?.();
    }, 650);
  }, [onFinish]);

  const handlePhaseChange = useCallback((phaseId, pct) => {
    const matched = INTRO_PHASES.find((p) => p.id === phaseId);
    if (matched) setCurrentPhase(matched);
    setProgress(pct);
  }, []);

  // Auto-advance gracefully for reduced-motion or WebGL-unsupported environments
  useEffect(() => {
    if (prefersReducedMotion || !hasWebGL) {
      const timer = setTimeout(() => {
        handleComplete();
      }, 2600);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [prefersReducedMotion, hasWebGL, handleComplete]);

  // Fallback experience when user prefers reduced motion or WebGL is unavailable
  if (prefersReducedMotion || !hasWebGL) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isFadingOut ? 0 : 1 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#17110E] text-[#E9DCC7] px-6 text-center"
      >
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C6A16B]/30 bg-[#302018]/60 text-[#C6A16B] text-xs tracking-[0.22em] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            {!hasWebGL ? 'Cinematic Fallback' : 'Reduced Motion Mode'}
          </div>
          <h1 className="font-display text-5xl sm:text-7xl tracking-[0.22em] text-[#FFFFFF]">
            AARSA
          </h1>
          <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#C6A16B]">
            Every Cup Tells a Story.
          </p>
          <p className="mt-4 text-sm text-[#E9DCC7]/75 leading-relaxed">
            Single-origin beans, slow-roasted craft, and quiet luxury in every pour.
          </p>
          <button
            type="button"
            onClick={handleComplete}
            className="mt-8 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#C6A16B] text-[#17110E] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d8b580] transition cursor-pointer"
          >
            Enter AARSA <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isFadingOut ? 0 : 1 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 bg-[#17110E] overflow-hidden select-none"
        aria-label="AARSA 3D Coffee Experience"
      >
        {/* 3D WebGL Canvas */}
        <Suspense
          fallback={<LoadingScreen message="Brewing 3D Experience..." />}
        >
          <Canvas
            shadows={!isMobile}
            dpr={isMobile ? [1, 1.5] : [1, 2]}
            camera={{ position: [0.2, 3.6, 8.8], fov: isMobile ? 48 : 38, near: 0.1, far: 50 }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              toneMappingExposure: 1.1,
            }}
          >
            <CoffeeScene
              isMobile={isMobile}
              onPhaseChange={handlePhaseChange}
              onComplete={handleComplete}
            />
          </Canvas>
        </Suspense>

        {/* Subtle Luxury Depth Vignette Overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 48%, rgba(23,17,14,0.68) 100%)',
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
            <span className="text-[10px] tracking-[0.24em] uppercase text-[#E9DCC7]/60 block">
              Chapter {currentPhase.id}
            </span>
            <span className="font-editorial italic text-base sm:text-lg text-[#C6A16B]">
              {currentPhase.label}
            </span>
          </div>
        </div>

        {/* Bottom Progress & Skip Intro Control */}
        <div className="absolute bottom-0 left-0 right-0 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 sm:px-10 pb-7 sm:pb-9">
          <div className="w-full sm:w-64">
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#E9DCC7]/60 mb-2">
              <span>Interactive 3D Film</span>
              <span>{progress}%</span>
            </div>
            <div className="h-[2px] w-full bg-[#302018] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C6A16B] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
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
    </AnimatePresence>
  );
}
