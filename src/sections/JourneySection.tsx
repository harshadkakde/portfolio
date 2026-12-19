import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Rocket } from 'lucide-react';
import { JOURNEY_MILESTONES, JourneyMilestone } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function MilestoneIcon({ type }: { type: JourneyMilestone['type'] }) {
  if (type === 'certification') return <Award className="h-4 w-4 text-[#8CCBFF]" />;
  if (type === 'project') return <Rocket className="h-4 w-4 text-[#4D8DFF]" />;
  return <GraduationCap className="h-4 w-4 text-[#8CCBFF]" />;
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>(JOURNEY_MILESTONES[0]?.id ?? '');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current || !railRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();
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
        <span className="font-mono text-xs tracking-[0.25em] text-[#4D8DFF] uppercase">
          06 // EPISODE TIMELINE
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-[#F2F6FC] sm:text-5xl">
          My Engineering Journey
        </h2>
      </div>

      {/* Scroll-Scrubbed 3D Progress Rail */}
      <div className="relative space-y-5 pl-9">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-3.5 w-[2px] bg-[#1D2C46]"
        />
        <div
          ref={railRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-3.5 w-[2px] bg-gradient-to-b from-[#4D8DFF] via-[#8CCBFF] to-[#1D2C46] shadow-[0_0_16px_rgba(77,141,255,0.55)]"
        />

        {JOURNEY_MILESTONES.map((item, idx) => {
          const isFocused = activeId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
              className={`cinema-glass relative block w-full rounded-2xl p-6 text-left transition-all duration-300 ${
                isFocused
                  ? 'border-[#4D8DFF] shadow-[0_0_30px_rgba(77,141,255,0.22)]'
                  : 'border-[#1D2C46] opacity-90 hover:opacity-100'
              }`}
            >
              <span
                className={`absolute top-7 -left-[28px] h-4 w-4 rounded-full border-2 border-[#060B18] transition-transform duration-300 ${
                  isFocused
                    ? 'scale-125 bg-[#8CCBFF] shadow-[0_0_14px_#4D8DFF]'
                    : 'bg-[#4D8DFF]'
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D2C46] bg-[#0B1426] px-3 py-0.5 font-mono text-[11px] text-[#8CCBFF]">
                  <MilestoneIcon type={item.type} />
                  {item.tag}
                </span>
                <span className="font-mono text-xs text-[#9EACC3]">{item.year}</span>
              </div>

              <h3 className="font-display mt-3 text-xl font-bold text-[#F2F6FC] sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#4D8DFF]">
                {item.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9EACC3]">
                {item.description}
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
