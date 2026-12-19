import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NetflixIntroProps {
  onEnter: () => void;
}

/**
 * Fullscreen Netflix-inspired cinematic intro with 3D typography,
 * dramatic light sweeps, subtle particles, and immediate skip accessibility.
 */
export function NetflixIntro({ onEnter }: NetflixIntroProps) {
  const [exiting, setExiting] = useState(false);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onEnter, 550);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.12, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#030208] px-6 py-8 text-center"
          role="dialog"
          aria-label="Cinematic Portfolio Intro"
        >
          {/* Dramatic Purple & Crimson Light Sweeps */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-25%', '25%', '-25%'], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#7c3aed]/35 via-[#e11d48]/25 to-transparent blur-[120px]"
          />

          {/* Top Skip Control */}
          <div className="relative z-10 flex w-full max-w-6xl items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#a78bfa] uppercase">
              A HARSHAD KAKDE PRODUCTION
            </span>
            <button
              type="button"
              onClick={handleEnter}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-xs text-[#e9d5ff] transition hover:border-[#e11d48] hover:text-white"
            >
              SKIP INTRO →
            </button>
          </div>

          {/* Center 3D Typography Reveal */}
          <div style={{ perspective: 1100 }} className="relative z-10 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, rotateX: 30, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="cinema-title-glow font-display text-5xl font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
                <span className="bg-gradient-to-r from-white via-[#e9d5ff] to-[#f43f5e] bg-clip-text text-transparent">
                  {PROFILE.upperName}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16, letterSpacing: '0.35em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.2em' }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-6 font-mono text-xs font-semibold text-[#f59e0b] uppercase sm:text-base"
            >
              BUILDING INTELLIGENCE. CREATING IMPACT.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="mt-10"
            >
              <button
                type="button"
                onClick={handleEnter}
                className="group inline-flex items-center gap-3 rounded-full border border-[#a855f7]/60 bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#e11d48] px-8 py-4 font-mono text-xs font-bold tracking-[0.22em] text-white uppercase shadow-[0_0_40px_rgba(139,92,246,0.55)] transition duration-300 hover:scale-[1.04] hover:shadow-[0_0_60px_rgba(225,29,72,0.7)]"
              >
                <Sparkles className="h-4 w-4 text-[#fbbf24]" />
                <span>ENTER MY UNIVERSE</span>
              </button>
            </motion.div>
          </div>

          <div className="relative z-10 font-mono text-[11px] text-[#8b7fa8]">
            Press Enter or click above to begin
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
