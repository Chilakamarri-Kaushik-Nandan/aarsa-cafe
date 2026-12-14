import { motion } from 'framer-motion';

export function LoadingScreen({
  message = 'Preparing your AARSA experience...',
  progress = null,
  fullScreen = true,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`${
        fullScreen ? 'fixed inset-0 z-50' : 'w-full min-h-[320px]'
      } flex flex-col items-center justify-center bg-[#17110E] text-[#E9DCC7] px-6`}
    >
      <div className="relative flex flex-col items-center">
        {/* Animated golden cup ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 rounded-full border border-[#C6A16B]/25 border-t-[#C6A16B] flex items-center justify-center"
        >
          <div className="w-12 h-12 rounded-full border border-[#C6A16B]/20 flex items-center justify-center bg-[#302018]/60">
            <span className="font-display text-lg tracking-widest text-[#C6A16B]">
              A
            </span>
          </div>
        </motion.div>

        <p className="mt-6 font-display text-2xl sm:text-3xl tracking-[0.28em] text-[#FFFFFF]">
          AARSA
        </p>
        <p className="mt-2 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#C6A16B]/80 text-center">
          {message}
        </p>

        {typeof progress === 'number' && (
          <div className="mt-5 w-48 h-[2px] bg-[#302018] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C6A16B] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
