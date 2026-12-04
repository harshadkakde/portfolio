import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Target, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface ProjectsSectionProps {
  onMissionInspect?: () => void;
}

export function ProjectsSection({ onMissionInspect }: ProjectsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0]?.id ?? null);

  return (
    <section className="space-y-6">
      <div className="border-b border-[#2a3827] pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#74c958]">
          03 // MISSIONS
        </span>
        <h2 className="gta-title mt-1 text-3xl text-white sm:text-5xl">
          FEATURED <span className="text-[#f3c64f]">MISSIONS</span>
        </h2>
      </div>

      <div className="space-y-5">
        {PROJECTS.map((project, idx) => {
          const isExpanded = expandedId === project.id;
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="gta-hud-panel overflow-hidden border-l-4 border-l-[#f3c64f] p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="bg-[#f3c64f] px-2.5 py-0.5 font-mono text-[11px] font-bold text-black">
                      {project.codeName}
                    </span>
                    <span className="border border-[#579c43]/60 bg-[#579c43]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#74c958]">
                      {project.status}
                    </span>
                    <span className="border border-[#334430] bg-[#101610] px-2.5 py-0.5 font-mono text-[11px] text-[#b4c3af]">
                      {project.difficulty}
                    </span>
                  </div>
                  <h3 className="gta-menu-text text-2xl text-white sm:text-3xl">
                    {project.title}
                  </h3>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#579c43] bg-[#579c43]/20 px-3.5 py-2 font-mono text-xs font-semibold text-[#74c958] transition hover:bg-[#579c43] hover:text-black"
                  >
                    <Github className="h-4 w-4" />
                    GITHUB
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setExpandedId(isExpanded ? null : project.id);
                      onMissionInspect?.();
                    }}
                    className="inline-flex items-center gap-1.5 border border-[#f3c64f]/60 bg-[#141b14] px-3.5 py-2 font-mono text-xs font-semibold text-[#f3c64f] transition hover:bg-[#f3c64f] hover:text-black"
                  >
                    {isExpanded ? (
                      <>
                        HIDE BRIEF <ChevronUp className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        MISSION BRIEF <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#cfdacc] sm:text-base">
                {project.summary}
              </p>

              {/* Tech Stack Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#2f422b] bg-[#0c120c] px-2.5 py-1 font-mono text-xs text-[#9be882]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Expandable Mission Objectives */}
              {isExpanded && (
                <div className="mt-5 border-t border-[#263423] pt-4">
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#f3c64f]">
                    <Target className="h-4 w-4" />
                    MISSION OBJECTIVES
                  </h4>
                  <ul className="space-y-2">
                    {project.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2.5 text-sm text-[#c4d2bf]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#74c958]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.article>
          );
        })}

        {/* Upcoming Missions GitHub Callout (no invented projects) */}
        <div className="gta-hud-panel flex flex-col items-start justify-between gap-4 border-dashed p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#f3c64f]" />
            <div>
              <h3 className="gta-menu-text text-xl text-white">
                MORE MISSIONS IN DEVELOPMENT
              </h3>
              <p className="mt-1 text-sm text-[#a6b5a1]">
                Follow my GitHub profile for upcoming AI/ML, Python, and Web Development builds as I progress through B.Tech AIML.
              </p>
            </div>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 border border-[#f3c64f] bg-[#f3c64f]/15 px-4 py-2 font-mono text-xs font-bold text-[#f3c64f] transition hover:bg-[#f3c64f] hover:text-black"
          >
            <Github className="h-4 w-4" />
            @{PROFILE.githubHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
