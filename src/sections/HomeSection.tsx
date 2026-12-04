import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Code2, Cpu, GraduationCap, Award } from 'lucide-react';
import { PROFILE, SectionId } from '../data/portfolioData';

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function HomeSection({ onNavigate }: HomeSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.home-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="space-y-8">
      <div className="gta-hud-panel home-stagger relative overflow-hidden p-6 sm:p-10">
        <div className="mb-3 inline-flex items-center gap-2 border border-[#f3c64f]/50 bg-[#f3c64f]/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.22em] text-[#f3c64f]">
          MISSION BRIEFING // START GAME
        </div>

        <h1 className="gta-title text-4xl text-white sm:text-6xl">
          WELCOME TO <span className="text-[#74c958]">GROVE STREET</span>
        </h1>
        <p className="gta-menu-text mt-2 text-xl text-[#f3c64f] sm:text-2xl">
          {PROFILE.name} — {PROFILE.headline}
        </p>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#cfdacc]">
          {PROFILE.objective}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 border-2 border-[#f3c64f] bg-[#579c43] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#f3c64f]"
          >
            LAUNCH MISSIONS
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 border border-[#579c43] bg-[#111911] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#74c958] transition hover:border-[#f3c64f] hover:text-[#f3c64f]"
          >
            OPEN PLAYER PROFILE
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 border border-[#32432f] bg-[#0c110c] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#d4dfd0] transition hover:border-[#74c958] hover:text-white"
          >
            ESTABLISH COMMS
          </button>
        </div>
      </div>

      {/* Quick Sector Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            id: 'skills' as SectionId,
            icon: Code2,
            title: 'LANGUAGES',
            value: 'C • C++ • Python',
            desc: 'Core programming & CS50P foundation',
          },
          {
            id: 'projects' as SectionId,
            icon: Cpu,
            title: 'ACTIVE MISSION',
            value: 'Grievance IQ',
            desc: 'AI root-cause & repeat complaint intelligence',
          },
          {
            id: 'education' as SectionId,
            icon: GraduationCap,
            title: 'DEGREE TRACK',
            value: 'B.Tech AIML',
            desc: 'RGPV • Bansal Institute, Bhopal',
          },
          {
            id: 'achievements' as SectionId,
            icon: Award,
            title: 'CREDENTIALS',
            value: '5 Certifications',
            desc: 'Harvard CS50P & Saylor Academy',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="gta-hud-panel home-stagger group p-5 text-left transition hover:border-[#f3c64f]"
            >
              <div className="mb-3 flex items-center justify-between">
                <Icon className="h-5 w-5 text-[#74c958] transition group-hover:text-[#f3c64f]" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#889a82]">
                  {card.title}
                </span>
              </div>
              <div className="gta-menu-text text-xl text-white group-hover:text-[#f3c64f]">
                {card.value}
              </div>
              <p className="mt-1 text-xs text-[#9fb09a]">{card.desc}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
