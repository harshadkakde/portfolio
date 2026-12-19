import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { PROFILE, UniverseSection } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface HeroSectionProps {
  onEnterUniverse: (target: UniverseSection) => void;
}

export function HeroSection({ onEnterUniverse }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-label="Cinematic Hero"
      className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pt-24 pb-16 sm:px-8"
    >
      {/* Subtle Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#8b5cf6]/25 via-[#e11d48]/20 to-[#f59e0b]/10 blur-[110px] sm:h-[640px] sm:w-[640px]"
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Cinematic Intro Typography & CTA */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/40 bg-[#140a26]/80 px-4 py-1.5 font-mono text-xs tracking-[0.22em] text-[#ddd6fe] uppercase shadow-[0_0_24px_rgba(139,92,246,0.25)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#f59e0b]" />
            {PROFILE.heroSubtitle}
          </motion.div>

          {/* 3D Floating / Perspective Name */}
          <div style={{ perspective: 1000 }}>
            <motion.h1
              initial={{ opacity: 0, rotateX: 22, y: 26, scale: 0.96 }}
              animate={{
                opacity: 1,
                rotateX: 0,
                y: [0, -6, 0],
                rotateY: [-1.5, 1.5, -1.5],
                scale: 1,
              }}
              transition={{
                opacity: { duration: 0.7 },
                scale: { duration: 0.7 },
                rotateX: { duration: 0.8 },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                rotateY: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="cinema-title-glow font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:text-7xl xl:text-8xl"
            >
              <span className="bg-gradient-to-r from-white via-[#e9d5ff] to-[#fda4af] bg-clip-text text-transparent">
                {PROFILE.upperName}
              </span>
            </motion.h1>
          </div>

          {/* Tagline Reveal */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65 }}
            className="mt-6 bg-gradient-to-r from-[#f59e0b] via-[#f43f5e] to-[#a855f7] bg-clip-text font-display text-2xl font-bold tracking-wide text-transparent sm:text-3xl"
          >
            {PROFILE.heroTagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-3 text-sm text-[#c4b5fd]/85 sm:text-base"
          >
            {PROFILE.role} • {PROFILE.location}
          </motion.p>

          {/* Enter My Universe CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.55 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={() => onEnterUniverse('profiles')}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#f43f5e]/60 bg-gradient-to-r from-[#e11d48] via-[#be123c] to-[#7c3aed] px-8 py-3.5 text-sm font-semibold tracking-wider text-white uppercase shadow-[0_0_32px_rgba(225,29,72,0.45)] transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_45px_rgba(139,92,246,0.65)]"
            >
              <span>Enter My Universe</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </motion.div>
        </div>

        {/* Right: Cinematic 3D Floating Formal Suit Portrait with Purple Neon Rim Lighting */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.75, ease: 'easeOut' }}
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          <Tilt3DCard intensity={10}>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Purple & Crimson Neon Rim Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-[#8b5cf6]/50 via-[#a855f7]/30 to-[#e11d48]/45 opacity-80 blur-2xl"
              />

              <div className="cinema-glass relative overflow-hidden rounded-3xl border border-[#a855f7]/45 p-3 shadow-[0_0_50px_rgba(139,92,246,0.35)]">
                <div className="relative overflow-hidden rounded-2xl bg-[#090512]">
                  <img
                    src={PROFILE.photo}
                    alt="Harshad Kakde formal suit portrait"
                    className="h-[390px] w-full object-cover object-top sm:h-[460px]"
                  />
                  {/* Subtle Dark Futuristic Rim Vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05030a]/90 via-transparent to-[#8b5cf6]/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#c084fc]/35"
                  />

                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.22em] text-[#f59e0b] uppercase">
                        AI / ML ENGINEER IN PROGRESS
                      </span>
                      <span className="font-display text-lg font-bold text-white">
                        {PROFILE.name}
                      </span>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#a855f7] shadow-[0_0_12px_#a855f7]" />
                  </div>
                </div>
              </div>
            </motion.div>
          </Tilt3DCard>
        </motion.div>
      </div>
    </section>
  );
}
