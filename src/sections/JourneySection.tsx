import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Rocket } from 'lucide-react';
import { JOURNEY_MILESTONES, JourneyMilestone } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function MilestoneIcon({ type }: { type: JourneyMilestone['type'] }) {
  if (type === 'certification') return <Award className="h-4 w-4 text-[#f59e0b]" />;
  if (type === 'project') return <Rocket className="h-4 w-4 text-[#f43f5e]" />;
  return <GraduationCap className="h-4 w-4 text-[#8b5cf6]" />;
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>(JOURNEY_MILESTONES[0]?.id ?? '');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (railRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.journey-card', {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-label="Engineering Journey Timeline"
      className="relative mx-auto max-w-5xl px-4 py-20 sm:px-8"
    >
      <div className="mb-12 text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-[#a855f7] uppercase">
          06 // EPISODE TIMELINE
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-5xl">
          My Engineering Journey
        </h2>
      </div>

      {/* Scroll-Scrubbed 3D Progress Rail */}
      <div className="relative space-y-5 pl-9">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-3.5 w-[2px] bg-white/10"
        />
        <div
          ref={railRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-3.5 w-[2px] bg-gradient-to-b from-[#e11d48] via-[#8b5cf6] to-[#f59e0b] shadow-[0_0_16px_rgba(139,92,246,0.75)]"
        />

        {JOURNEY_MILESTONES.map((item) => {
          const isFocused = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
              className={`journey-card cinema-glass relative block w-full rounded-2xl p-6 text-left transition-all duration-300 ${
                isFocused
                  ? 'border-[#f43f5e]/60 shadow-[0_0_32px_rgba(139,92,246,0.28)]'
                  : 'border-white/10 opacity-85 hover:opacity-100'
              }`}
            >
              <span
                className={`absolute top-7 -left-[28px] h-4 w-4 rounded-full border-2 border-[#05030a] transition-transform duration-300 ${
                  isFocused
                    ? 'scale-125 bg-[#f43f5e] shadow-[0_0_16px_#f43f5e]'
                    : 'bg-[#8b5cf6]'
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-0.5 font-mono text-[11px] text-[#fcd34d]">
                  <MilestoneIcon type={item.type} />
                  {item.tag}
                </span>
                <span className="font-mono text-xs text-[#a78bfa]">{item.year}</span>
              </div>

              <h3 className="font-display mt-3 text-xl font-bold text-white sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#f43f5e]">
                {item.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#d4cde8]/90">
                {item.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
