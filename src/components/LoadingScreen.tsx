import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setProgress(100);
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 250);
      return () => clearTimeout(timer);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * 18) + 12);
      });
    }, 110);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress >= 100) {
      const doneTimer = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 320);
      return () => clearTimeout(doneTimer);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#060906] p-6 sm:p-12"
          aria-label="Loading portfolio"
        >
          <div className="gta-scanlines fixed inset-0 opacity-40" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#2a3827] pb-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[#74c958]">
              SAN ANDREAS // DEV EDITION
            </span>
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete();
              }}
              className="border border-[#579c43]/50 bg-[#101810] px-3 py-1 font-mono text-xs text-[#f3c64f] transition hover:border-[#f3c64f] hover:bg-[#1a261a]"
            >
              SKIP INTRO →
            </button>
          </div>

          {/* Center Emblem */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-4 inline-flex items-center gap-2 border border-[#f3c64f]/40 bg-[#f3c64f]/10 px-4 py-1 font-mono text-xs uppercase tracking-[0.22em] text-[#f3c64f]"
            >
              Grove Street Sector • Bhopal
            </motion.div>

            <h1 className="gta-title text-5xl text-white sm:text-7xl">
              {PROFILE.name}
            </h1>
            <p className="gta-menu-text mt-3 text-xl text-[#74c958] sm:text-2xl">
              {PROFILE.role}
            </p>
            <p className="mt-4 max-w-lg text-sm text-[#a6b5a1]">
              Initializing HUD, Mission Logs, and Player Stats...
            </p>
          </div>

          {/* Bottom Loading Bar */}
          <div className="relative z-10 mx-auto w-full max-w-xl">
            <div className="mb-2 flex items-center justify-between font-mono text-xs text-[#9cb096]">
              <span>LOADING LOS SANTOS DEVELOPER ARCHIVE</span>
              <span className="text-[#f3c64f]">{progress}%</span>
            </div>
            <div className="gta-stat-bar-track h-3 w-full overflow-hidden rounded-xs">
              <motion.div
                className="h-full bg-gradient-to-r from-[#3d752e] via-[#579c43] to-[#f3c64f]"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.15 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
