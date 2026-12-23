import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NetflixIntroProps {
  onEnter: () => void;
}

/**
 * Fullscreen Netflix-inspired cinematic intro with 3D typography,
 * dramatic light sweeps, and immediate skip accessibility.
 */
export function NetflixIntro({ onEnter }: NetflixIntroProps) {
  const [exiting, setExiting] = useState(false);
  const exitedRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const onEnterRef = useRef(onEnter);

  useEffect(() => {
    onEnterRef.current = onEnter;
  }, [onEnter]);

  const handleEnter = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    setExiting(true);
    timerRef.current = window.setTimeout(() => {
      onEnterRef.current();
    }, 450);
  }, []);

  useEffect(() => {
    const autoAdvance = window.setTimeout(handleEnter, 2200);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(autoAdvance);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleEnter]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#19080D] px-6 py-8 text-center"
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic Portfolio Intro"
        >
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-25%', '25%', '-25%'], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#651D32]/38 via-[#9C5368]/20 to-transparent blur-[120px]"
          />

          <div className="relative z-10 flex w-full max-w-6xl items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#C58A9A] uppercase">
              A HARSHAD KAKDE PRODUCTION
            </span>
            <button
              type="button"
              onClick={handleEnter}
              className="rounded-full border border-[#4A2632] bg-[#2A0B16]/85 px-4 py-1.5 font-mono text-xs text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
            >
              SKIP INTRO →
            </button>
          </div>

          <div style={{ perspective: 1100 }} className="relative z-10 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, rotateX: 30, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="cinema-title-glow font-cinema text-6xl font-normal tracking-[0.06em] text-[#F4EBDD] uppercase sm:text-8xl md:text-9xl">
                <span className="bg-gradient-to-r from-[#F4EBDD] via-[#E6D8C8] to-[#C58A9A] bg-clip-text text-transparent">
                  {PROFILE.upperName}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16, letterSpacing: '0.28em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.18em' }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-6 font-mono text-xs font-semibold text-[#C58A9A] uppercase sm:text-base"
            >
              AI &amp; ML ENGINEERING STUDENT | DEVELOPER
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-10"
            >
              <button
                type="button"
                onClick={handleEnter}
                className="group inline-flex items-center gap-3 rounded-full border border-[#C58A9A]/45 bg-gradient-to-r from-[#651D32] to-[#421321] px-8 py-4 font-mono text-xs font-semibold tracking-[0.22em] text-[#F4EBDD] uppercase shadow-[0_0_36px_rgba(101,29,50,0.55)] transition duration-300 hover:scale-[1.04] hover:border-[#F4EBDD]/60 hover:shadow-[0_0_52px_rgba(156,83,104,0.6)]"
              >
                <Sparkles className="h-4 w-4 text-[#F4EBDD]" />
                <span>CHOOSE PROFILE</span>
              </button>
            </motion.div>
          </div>

          <div className="relative z-10 font-mono text-[11px] text-[#B8A59D]">
            Press Enter or click above to continue
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
