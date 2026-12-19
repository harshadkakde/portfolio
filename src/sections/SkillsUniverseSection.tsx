import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code2, Globe, Wrench } from 'lucide-react';
import { SKILL_CONSTELLATION, SkillNode } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

const CATEGORIES: ('All' | SkillNode['category'])[] = [
  'All',
  'Programming',
  'AI & ML',
  'Development',
  'Tools',
];

function CategoryIcon({ category }: { category: SkillNode['category'] }) {
  if (category === 'Programming') return <Code2 className="h-4 w-4 text-[#8b5cf6]" />;
  if (category === 'AI & ML') return <Cpu className="h-4 w-4 text-[#f43f5e]" />;
  if (category === 'Development') return <Globe className="h-4 w-4 text-[#38bdf8]" />;
  return <Wrench className="h-4 w-4 text-[#f59e0b]" />;
}

export function SkillsUniverseSection() {
  const [filter, setFilter] = useState<'All' | SkillNode['category']>('All');

  const visibleSkills =
    filter === 'All'
      ? SKILL_CONSTELLATION
      : SKILL_CONSTELLATION.filter((s) => s.category === filter);

  return (
    <section
      id="skills"
      aria-label="Skills Universe"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-[#8b5cf6] uppercase">
            04 // SKILLS UNIVERSE
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-5xl">
            Tech Constellation
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                  active
                    ? 'border-[#e11d48] bg-gradient-to-r from-[#e11d48] to-[#8b5cf6] text-white shadow-[0_0_18px_rgba(225,29,72,0.4)]'
                    : 'border-white/15 bg-white/5 text-[#c4b5fd] hover:border-[#8b5cf6]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Glowing Constellation Backdrop */}
      <div className="relative">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-25"
        >
          <defs>
            <linearGradient id="constellationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <line x1="10%" y1="20%" x2="50%" y2="45%" stroke="url(#constellationGrad)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="50%" y1="45%" x2="88%" y2="25%" stroke="url(#constellationGrad)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="20%" y1="75%" x2="50%" y2="45%" stroke="url(#constellationGrad)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="50%" y1="45%" x2="82%" y2="80%" stroke="url(#constellationGrad)" strokeWidth="1" strokeDasharray="4 4" />
        </svg>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, idx) => {
            const borderGlow =
              skill.accent === 'crimson'
                ? 'hover:border-[#f43f5e]/60'
                : skill.accent === 'gold'
                  ? 'hover:border-[#f59e0b]/60'
                  : 'hover:border-[#8b5cf6]/60';

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.04, duration: 0.35 }}
              >
                <Tilt3DCard intensity={8}>
                  <div
                    className={`cinema-glass flex h-full flex-col justify-between rounded-2xl p-5 transition-colors ${borderGlow}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#b7add0] uppercase">
                        <CategoryIcon category={skill.category} />
                        {skill.category}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#e11d48] shadow-[0_0_10px_#e11d48]" />
                    </div>

                    <div className="mt-4">
                      <h3 className="font-display text-xl font-bold text-white">
                        {skill.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#a78bfa]">
                        {skill.detail}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
