import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, FileText, Github, Terminal } from 'lucide-react';
import { PROFILE, UniverseSection, ViewerProfile } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface HeroSectionProps {
  onEnterUniverse: (target: UniverseSection) => void;
  activeProfile?: ViewerProfile;
}

const FLOATING_TOKENS = [
  { label: 'python.py', x: '6%', y: '18%', delay: 0 },
  { label: 'neural_core.cpp', x: '78%', y: '14%', delay: 0.8 },
  { label: 'AI / ML', x: '10%', y: '78%', delay: 1.4 },
  { label: 'git push', x: '84%', y: '80%', delay: 0.5 },
];

export function HeroSection({ onEnterUniverse, activeProfile }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-label="Cinematic 3D Hero"
      className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pt-24 pb-16 sm:px-8"
    >
      {/* Floating Code Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_TOKENS.map((tok) => (
          <motion.span
            key={tok.label}
            animate={{ y: [-8, 10, -8], opacity: [0.22, 0.55, 0.22] }}
            transition={{
              duration: 6 + tok.delay,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: tok.delay,
            }}
            style={{ left: tok.x, top: tok.y }}
            className="absolute hidden rounded-full border border-[#4A2632] bg-[#2A0B16]/85 px-3 py-1 font-mono text-[11px] text-[#E6D8C8] backdrop-blur-sm md:inline-block"
          >
            {tok.label}
          </motion.span>
        ))}
      </div>

      {/* Subtle Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#651D32]/32 via-[#9C5368]/14 to-[#421321]/25 blur-[120px] sm:h-[660px] sm:w-[660px]"
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Giant 3D Name + Headline + CTAs */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16]/90 px-4 py-1.5 font-mono text-xs tracking-[0.2em] text-[#E6D8C8] uppercase shadow-[0_0_24px_rgba(101,29,50,0.3)]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#C58A9A]" />
            {activeProfile ? `${activeProfile.heroBadge} • ` : ''}
            AI &amp; ML Engineering Student | Developer
          </motion.div>

          {/* Giant 3D Animated Name */}
          <div style={{ perspective: 1100 }}>
            <motion.h1
              initial={{ opacity: 0, rotateX: 24, y: 24, scale: 0.96 }}
              animate={{
                opacity: 1,
                rotateX: 0,
                y: [0, -5, 0],
                rotateY: [-1.4, 1.4, -1.4],
                scale: 1,
              }}
              transition={{
                opacity: { duration: 0.65 },
                scale: { duration: 0.65 },
                rotateX: { duration: 0.75 },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                rotateY: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="cinema-title-glow font-cinema text-5xl leading-[0.94] font-normal tracking-[0.05em] text-[#F4EBDD] uppercase sm:text-7xl xl:text-8xl"
            >
              <span className="bg-gradient-to-r from-[#F4EBDD] via-[#E6D8C8] to-[#C58A9A] bg-clip-text text-transparent">
                {PROFILE.upperName}
              </span>
            </motion.h1>
          </div>

          {/* Required Hero Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65 }}
            className="mt-6 font-display text-2xl leading-tight font-bold tracking-wide text-[#F4EBDD] uppercase sm:text-4xl"
          >
            I DON&apos;T JUST WRITE CODE.{' '}
            <span className="bg-gradient-to-r from-[#C58A9A] to-[#F4EBDD] bg-clip-text text-transparent">
              I BUILD INTELLIGENCE.
            </span>
          </motion.h2>

          {/* Required Hero Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E6D8C8]/90 sm:text-base lg:mx-0"
          >
            {activeProfile?.heroFocusNote ??
              'Exploring Artificial Intelligence, Machine Learning, and the Future of Technology.'}
          </motion.p>

          {/* Interactive Streaming CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.55 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <button
              type="button"
              onClick={() => onEnterUniverse('profiles')}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#C58A9A]/40 bg-gradient-to-r from-[#651D32] to-[#9C5368] px-6 py-3 font-mono text-xs font-semibold tracking-wider text-[#F4EBDD] uppercase shadow-[0_0_28px_rgba(101,29,50,0.45)] transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(156,83,104,0.55)] sm:w-auto"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onEnterUniverse('projects')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16]/90 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#F4EBDD] uppercase backdrop-blur-md transition duration-300 hover:border-[#9C5368] hover:bg-[#421321] sm:w-auto"
            >
              <span>Featured Projects</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16]/90 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#E6D8C8] uppercase transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
            >
              <Github className="h-4 w-4 text-[#C58A9A]" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>

            <button
              type="button"
              onClick={() => onEnterUniverse('about')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16]/90 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#E6D8C8] uppercase transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
            >
              <FileText className="h-4 w-4 text-[#C58A9A]" />
              <span>Resume</span>
            </button>
          </motion.div>
        </div>

        {/* Right: Floating Holographic Interface + 3D Formal Suit Portrait */}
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
              {/* Crimson Burgundy Rim Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-[#651D32]/50 via-[#421321]/40 to-[#9C5368]/35 opacity-85 blur-2xl"
              />

              <div className="cinema-glass relative overflow-hidden rounded-3xl border border-[#4A2632] p-3 shadow-[0_0_55px_rgba(101,29,50,0.35)]">
                {/* Holographic HUD Header */}
                <div className="mb-2 flex items-center justify-between px-2 font-mono text-[10px] tracking-[0.2em] text-[#B8A59D]">
                  <span>HOLO-ID // BHOPAL.IN</span>
                  <span className="text-[#C58A9A]">ONLINE</span>
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-[#19080D]">
                  <img
                    src={PROFILE.photo}
                    alt="Harshad Kakde formal suit portrait"
                    loading="eager"
                    decoding="async"
                    className="h-[320px] w-full object-cover object-top sm:h-[400px] lg:h-[440px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19080D]/90 via-transparent to-[#651D32]/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#C58A9A]/25"
                  />

                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.22em] text-[#C58A9A] uppercase">
                        AI / ML ENGINEER IN PROGRESS
                      </span>
                      <span className="font-display text-lg font-bold text-[#F4EBDD]">
                        {PROFILE.name}
                      </span>
                    </div>
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#C58A9A] shadow-[0_0_12px_#C58A9A]" />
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
