import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SKILL_STATS, SkillStat } from '../data/portfolioData';

const CATEGORIES: SkillStat['category'][] = [
  'Programming Languages',
  'Tools & AI Software',
  'Areas of Interest',
  'Core Strengths',
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-bar-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          stagger: 0.05,
          ease: 'power2.out',
          transformOrigin: 'left center',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="space-y-6">
      <div className="border-b border-[#2a3827] pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#74c958]">
          02 // SKILL STATS
        </span>
        <h2 className="gta-title mt-1 text-3xl text-white sm:text-5xl">
          PLAYER <span className="text-[#f3c64f]">ATTRIBUTES</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CATEGORIES.map((category) => {
          const items = SKILL_STATS.filter((s) => s.category === category);
          return (
            <div key={category} className="gta-hud-panel p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#263423] pb-2">
                <h3 className="gta-menu-text text-xl text-[#f3c64f]">
                  {category}
                </h3>
                <span className="font-mono text-xs text-[#74c958]">
                  {items.length} STATS
                </span>
              </div>

              <div className="space-y-4">
                {items.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-medium text-white">{skill.name}</span>
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="text-[#8ea387]">{skill.tag}</span>
                        <span className="text-[#f3c64f]">{skill.level}%</span>
                      </div>
                    </div>
                    <div className="gta-stat-bar-track h-3 w-full overflow-hidden">
                      <div
                        className="skill-bar-fill h-full bg-gradient-to-r from-[#2f5923] via-[#579c43] to-[#f3c64f]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
