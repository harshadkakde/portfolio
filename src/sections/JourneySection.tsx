import { useEffect, useRef } from 'react';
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

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.journey-card', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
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

      {/* Glowing 3D-feel Vertical Timeline */}
      <div className="relative space-y-6 pl-8 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-0.5 before:bg-gradient-to-b before:from-[#e11d48] before:via-[#8b5cf6] before:to-[#f59e0b] before:shadow-[0_0_16px_rgba(139,92,246,0.6)]">
        {JOURNEY_MILESTONES.map((item) => (
          <div
            key={item.id}
            className="journey-card cinema-glass relative rounded-2xl p-6 transition hover:border-[#8b5cf6]/50"
          >
            {/* Glowing Node */}
            <span className="absolute top-7 -left-[26px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#05030a] bg-gradient-to-r from-[#e11d48] to-[#8b5cf6] shadow-[0_0_14px_#e11d48]" />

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
          </div>
        ))}
      </div>
    </section>
  );
}
