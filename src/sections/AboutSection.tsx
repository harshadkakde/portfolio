import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

export function AboutSection() {
  const [activeStrength, setActiveStrength] = useState<string>(PROFILE.strengths[0]);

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
          <Tilt3DCard intensity={9}>
            <div className="cinema-glass relative overflow-hidden rounded-2xl p-5">
              <div className="relative overflow-hidden rounded-xl border border-[#8b5cf6]/35">
                <img
                  src={PROFILE.photo}
                  alt="Harshad Kakde portrait"
                  className="h-80 w-full object-cover object-top sm:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05030a] via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4">
                  <span className="inline-block rounded-full bg-[#e11d48] px-3 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-white uppercase">
                    B.TECH AIML • 1ST YEAR
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-bold text-white">
                    {PROFILE.name}
                  </h3>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#c4b5fd]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#f43f5e]" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[#f59e0b]" />
                  Class of 2029
                </span>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>

        {/* Story & Interactive Indicators */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 lg:col-span-7"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#a855f7] uppercase">
              03 // THE ORIGIN STORY
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-5xl">
              Curious Mind.{' '}
              <span className="bg-gradient-to-r from-[#f43f5e] to-[#f59e0b] bg-clip-text text-transparent">
                Engineering Focus.
              </span>
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[#ded6f3]/90 sm:text-lg">
            {PROFILE.story}
          </p>

          {/* Interactive Skill / Strength Indicators */}
          <div className="cinema-glass rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between font-mono text-xs text-[#a78bfa]">
              <span>CORE TRAITS // INTERACTIVE</span>
              <span className="text-[#f59e0b]">{activeStrength}</span>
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
                        ? 'border-[#f43f5e] bg-[#e11d48]/20 text-white shadow-[0_0_16px_rgba(225,29,72,0.35)]'
                        : 'border-white/15 bg-white/5 text-[#c4b5fd] hover:border-[#8b5cf6]'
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
              className="inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/50 bg-[#8b5cf6]/15 px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-[#8b5cf6]"
            >
              <Github className="h-4 w-4" />
              github.com/{PROFILE.githubHandle}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#f59e0b]/50 bg-[#f59e0b]/10 px-5 py-2.5 font-mono text-xs font-semibold text-[#fcd34d] transition hover:bg-[#f59e0b] hover:text-black"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn Profile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
