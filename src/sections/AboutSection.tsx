import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, GraduationCap, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

const STORY_LENSES = [
  {
    id: 'engineering',
    label: 'Engineering',
    text: PROFILE.story,
  },
  {
    id: 'ai',
    label: 'AI Focus',
    text: 'Focused on Artificial Intelligence, Machine Learning, and Python-driven root-cause intelligence — building systems that surface patterns rather than surface-level fixes.',
  },
  {
    id: 'mindset',
    label: 'Mindset',
    text: 'Driven by curiosity, structured problem-solving, teamwork, and continuous learning — from Harvard CS50P to real-world AI and 3D web experiences.',
  },
] as const;

export function AboutSection() {
  const [activeLens, setActiveLens] = useState<(typeof STORY_LENSES)[number]['id']>('engineering');
  const [activeStrength, setActiveStrength] = useState<string>(PROFILE.strengths[0]);

  const currentLens = STORY_LENSES.find((l) => l.id === activeLens) ?? STORY_LENSES[0];

  return (
    <section
      id="about"
      aria-label="Cinematic About Me"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* 3D Floating Portrait Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <Tilt3DCard intensity={10}>
            <div className="cinema-glass relative overflow-hidden rounded-3xl border border-[#4A2632] p-4">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={PROFILE.photo}
                  alt="Harshad Kakde portrait"
                  loading="lazy"
                  decoding="async"
                  className="h-80 w-full object-cover object-top sm:h-[410px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#19080D] via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4">
                  <span className="inline-block rounded-full bg-gradient-to-r from-[#651D32] to-[#9C5368] px-3 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-[#F4EBDD] uppercase">
                    B.TECH AIML • 1ST YEAR
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-bold text-[#F4EBDD]">
                    {PROFILE.name}
                  </h3>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs text-[#B8A59D]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C58A9A]" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[#C58A9A]" />
                  Class of 2029
                </span>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>

        {/* Editorial Storytelling & Interactive Lenses */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#C58A9A] uppercase">
              03 // THE ORIGIN STORY
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#F4EBDD] sm:text-5xl">
              Curious Mind.{' '}
              <span className="bg-gradient-to-r from-[#C58A9A] to-[#F4EBDD] bg-clip-text text-transparent">
                Engineering Focus.
              </span>
            </h2>
          </div>

          {/* Interactive Story Lens Switcher */}
          <div className="flex flex-wrap gap-2">
            {STORY_LENSES.map((lens) => {
              const selected = lens.id === activeLens;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setActiveLens(lens.id)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                    selected
                      ? 'border-[#9C5368] bg-[#651D32]/50 text-[#F4EBDD] shadow-[0_0_16px_rgba(156,83,104,0.3)]'
                      : 'border-[#4A2632] bg-[#2A0B16] text-[#B8A59D] hover:border-[#9C5368] hover:text-[#F4EBDD]'
                  }`}
                >
                  {lens.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={currentLens.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="min-h-[84px] text-base leading-relaxed text-[#E6D8C8] sm:text-lg"
            >
              {currentLens.text}
            </motion.p>
          </AnimatePresence>

          {/* Interactive Core Traits */}
          <div className="cinema-glass rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between font-mono text-xs text-[#B8A59D]">
              <span>CORE TRAITS // INTERACTIVE</span>
              <span className="text-[#C58A9A]">{activeStrength}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROFILE.strengths.map((trait) => {
                const isSelected = activeStrength === trait;
                return (
                  <button
                    key={trait}
                    type="button"
                    onClick={() => setActiveStrength(trait)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                      isSelected
                        ? 'border-[#9C5368] bg-[#651D32]/50 text-[#F4EBDD] shadow-[0_0_16px_rgba(156,83,104,0.32)]'
                        : 'border-[#4A2632] bg-[#2A0B16] text-[#B8A59D] hover:border-[#9C5368] hover:text-[#F4EBDD]'
                    }`}
                  >
                    {trait}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#9C5368]/60 bg-[#651D32]/40 px-5 py-2.5 font-mono text-xs font-semibold text-[#F4EBDD] transition hover:bg-[#651D32]"
            >
              <Github className="h-4 w-4" />
              github.com/{PROFILE.githubHandle}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16] px-5 py-2.5 font-mono text-xs font-semibold text-[#E6D8C8] transition hover:border-[#C58A9A] hover:bg-[#421321]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
