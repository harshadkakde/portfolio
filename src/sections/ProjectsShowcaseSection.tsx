import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, Cpu, ArrowRight } from 'lucide-react';
import { FEATURED_PROJECTS, FeaturedProject } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

const PIPELINES: Record<string, string[]> = {
  'grievance-iq': [
    'Complaint Stream',
    'Root Cause AI Engine',
    'Cluster Detection',
    'Repeat Prevention',
  ],
  'bist-campus-connect': [
    'Campus Portal UI',
    'Notices & Updates',
    'Student Workflows',
    'Vercel Edge Delivery',
  ],
  'cinematic-portfolio': [
    'Three.js Universe',
    'GSAP 3D Choreography',
    'Interactive Profiles',
    'Vercel Production',
  ],
};

function HolographicStage({ project }: { project: FeaturedProject }) {
  const steps = PIPELINES[project.id] ?? project.technologies.slice(0, 4);

  return (
    <Tilt3DCard intensity={6}>
      <div className="cinema-glass relative overflow-hidden rounded-3xl border border-[#4A2632] p-6 sm:p-10">
        {/* Dynamic Theater Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#651D32]/30 blur-[95px]"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Production Briefing */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#9C5368]/50 bg-[#651D32]/35 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#F4EBDD]">
                {project.episode}
              </span>
              <span className="font-mono text-xs text-[#B8A59D]">
                {project.subtitle}
              </span>
            </div>

            <h3 className="cinema-title-glow font-cinema text-4xl font-normal tracking-[0.04em] text-[#F4EBDD] sm:text-6xl">
              {project.title}
            </h3>

            <div className="border-l-2 border-[#9C5368] pl-4">
              <span className="mb-1 flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-[#C58A9A] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                PROBLEM SOLVED
              </span>
              <p className="text-sm leading-relaxed text-[#E6D8C8] sm:text-base">
                {project.problemSolved}
              </p>
            </div>

            <ul className="space-y-2">
              {project.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2.5 text-xs text-[#B8A59D] sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C58A9A]" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#4A2632] bg-[#2A0B16] px-3 py-1 font-mono text-[11px] text-[#E6D8C8]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16] px-5 py-2.5 font-mono text-xs font-semibold text-[#F4EBDD] transition hover:border-[#9C5368] hover:bg-[#421321]"
              >
                <Github className="h-4 w-4 text-[#C58A9A]" />
                GitHub Repository
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#651D32] to-[#9C5368] px-5 py-2.5 font-mono text-xs font-semibold text-[#F4EBDD] shadow-[0_0_24px_rgba(101,29,50,0.45)] transition hover:scale-[1.03]"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </div>

          {/* Right: Animated Holographic Architecture Flow */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#4A2632] bg-[#19080D]/85 p-5">
              <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-[#B8A59D]">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-[#C58A9A]" />
                  SYSTEM ARCHITECTURE
                </span>
                <span className="text-[#C58A9A]">3D PREVIEW</span>
              </div>

              <div className="space-y-3">
                {steps.map((step, idx) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="flex items-center justify-between rounded-xl border border-[#4A2632] bg-[#2A0B16] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#651D32] to-[#9C5368] font-mono text-[10px] font-bold text-[#F4EBDD]">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-xs text-[#F4EBDD]">{step}</span>
                    </div>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#C58A9A]/70" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Tilt3DCard>
  );
}

export function ProjectsShowcaseSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeProject = FEATURED_PROJECTS[selectedIdx] ?? FEATURED_PROJECTS[0];

  return (
    <section
      id="projects"
      aria-label="3D Project Gallery"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-[#C58A9A] uppercase">
            05 // 3D PROJECT GALLERY
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-[#F4EBDD] sm:text-5xl">
            Featured Productions
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs text-[#B8A59D]">
          Select a production below to inspect its architecture, problem solved, and links.
        </p>
      </div>

      {/* Netflix-Inspired 3D Poster Row */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {FEATURED_PROJECTS.map((proj, idx) => {
          const active = idx === selectedIdx;
          return (
            <Tilt3DCard key={proj.id} intensity={8}>
              <button
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`cinema-glass group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br from-[#421321] via-[#2A0B16] to-[#19080D] p-5 text-left transition-all duration-300 ${
                  active
                    ? 'scale-[1.02] border-[#9C5368] shadow-[0_0_30px_rgba(156,83,104,0.32)]'
                    : 'border-[#4A2632] opacity-85 hover:border-[#9C5368]/70 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#C58A9A] uppercase">
                      EPISODE 0{idx + 1}
                    </span>
                    {proj.liveUrl && (
                      <span className="rounded-full border border-[#9C5368]/50 bg-[#651D32]/40 px-2 py-0.5 font-mono text-[9px] text-[#F4EBDD] uppercase">
                        LIVE
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-[#F4EBDD] transition-colors group-hover:text-[#C58A9A]">
                    {proj.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#E6D8C8]/85">
                    {proj.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {proj.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#4A2632] bg-[#19080D]/75 px-2 py-0.5 font-mono text-[10px] text-[#E6D8C8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            </Tilt3DCard>
          );
        })}
      </div>

      {/* Widescreen Holographic Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.35 }}
        >
          <HolographicStage project={activeProject} />
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
