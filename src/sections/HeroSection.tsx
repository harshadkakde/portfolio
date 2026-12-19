import { motion } from 'framer-motion';
import { ArrowRight, Mail, Terminal } from 'lucide-react';
import { PROFILE, UniverseSection } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface HeroSectionProps {
  onEnterUniverse: (target: UniverseSection) => void;
}

const FLOATING_TOKENS = [
  { label: 'python.py', x: '6%', y: '18%', delay: 0 },
  { label: 'neural_core.cpp', x: '78%', y: '14%', delay: 0.8 },
  { label: 'AI / ML', x: '10%', y: '78%', delay: 1.4 },
  { label: 'git push', x: '84%', y: '80%', delay: 0.5 },
];

export function HeroSection({ onEnterUniverse }: HeroSectionProps) {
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
            className="absolute hidden rounded-full border border-[#1D2C46] bg-[#0B1426]/85 px-3 py-1 font-mono text-[11px] text-[#8CCBFF] backdrop-blur-sm md:inline-block"
          >
            {tok.label}
          </motion.span>
        ))}
      </div>

      {/* Subtle Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#4D8DFF]/20 via-[#8CCBFF]/12 to-[#101E35]/20 blur-[120px] sm:h-[660px] sm:w-[660px]"
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Giant 3D Name + Headline + CTAs */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1D2C46] bg-[#0B1426]/90 px-4 py-1.5 font-mono text-xs tracking-[0.2em] text-[#8CCBFF] uppercase shadow-[0_0_24px_rgba(77,141,255,0.2)]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#4D8DFF]" />
            {PROFILE.role}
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
              className="cinema-title-glow font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#F2F6FC] uppercase sm:text-6xl xl:text-8xl"
            >
              <span className="bg-gradient-to-r from-[#F2F6FC] via-[#8CCBFF] to-[#4D8DFF] bg-clip-text text-transparent">
                {PROFILE.upperName}
              </span>
            </motion.h1>
          </div>

          {/* Required Hero Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65 }}
            className="mt-6 font-display text-2xl leading-tight font-bold tracking-wide text-[#F2F6FC] uppercase sm:text-4xl"
          >
            I DON&apos;T JUST WRITE CODE.{' '}
            <span className="bg-gradient-to-r from-[#4D8DFF] to-[#8CCBFF] bg-clip-text text-transparent">
              I BUILD INTELLIGENCE.
            </span>
          </motion.h2>

          {/* Required Hero Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9EACC3] sm:text-base lg:mx-0"
          >
            Exploring Artificial Intelligence, Machine Learning, and the Future of Technology.
          </motion.p>

          {/* Interactive CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.55 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={() => onEnterUniverse('projects')}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#8CCBFF]/40 bg-gradient-to-r from-[#4D8DFF] to-[#2563EB] px-7 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#F2F6FC] uppercase shadow-[0_0_28px_rgba(77,141,255,0.4)] transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(140,203,255,0.55)] sm:w-auto"
            >
              <span>EXPLORE MY PROJECTS</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onEnterUniverse('contact')}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#1D2C46] bg-[#0B1426]/90 px-7 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#F2F6FC] uppercase backdrop-blur-md transition duration-300 hover:border-[#4D8DFF] hover:bg-[#101E35] sm:w-auto"
            >
              <Mail className="h-4 w-4 text-[#8CCBFF]" />
              <span>CONNECT WITH ME</span>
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
              {/* Midnight Blue Rim Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-[#4D8DFF]/40 via-[#101E35]/40 to-[#8CCBFF]/30 opacity-85 blur-2xl"
              />

              <div className="cinema-glass relative overflow-hidden rounded-3xl border border-[#1D2C46] p-3 shadow-[0_0_55px_rgba(77,141,255,0.22)]">
                {/* Holographic HUD Header */}
                <div className="mb-2 flex items-center justify-between px-2 font-mono text-[10px] tracking-[0.2em] text-[#9EACC3]">
                  <span>HOLO-ID // BHOPAL.IN</span>
                  <span className="text-[#8CCBFF]">ONLINE</span>
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-[#060B18]">
                  <img
                    src={PROFILE.photo}
                    alt="Harshad Kakde formal suit portrait"
                    loading="eager"
                    decoding="async"
                    className="h-[320px] w-full object-cover object-top sm:h-[400px] lg:h-[440px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18]/90 via-transparent to-[#4D8DFF]/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#8CCBFF]/25"
                  />

                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.22em] text-[#8CCBFF] uppercase">
                        AI / ML ENGINEER IN PROGRESS
                      </span>
                      <span className="font-display text-lg font-bold text-[#F2F6FC]">
                        {PROFILE.name}
                      </span>
                    </div>
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#4D8DFF] shadow-[0_0_12px_#4D8DFF]" />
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
