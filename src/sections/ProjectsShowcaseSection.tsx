import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, Layers } from 'lucide-react';
import { FEATURED_PROJECTS, FeaturedProject } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

function ProjectVisualPreview({ project }: { project: FeaturedProject }) {
  const isCrimson = project.accent === 'crimson';
  return (
    <div
      className={`relative flex h-60 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-6 ${
        isCrimson
          ? 'bg-gradient-to-br from-[#2d0919] via-[#150826] to-[#07040d]'
          : 'bg-gradient-to-br from-[#170c38] via-[#0c071c] to-[#05030a]'
      }`}
    >
      {/* Animated Geometric Preview Backdrop */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className={`pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full border border-dashed ${
          isCrimson ? 'border-[#f43f5e]/35' : 'border-[#8b5cf6]/35'
        }`}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#f59e0b]">
          {project.episode}
        </span>
        <Layers className="h-5 w-5 text-white/60" />
      </div>

      <div className="relative z-10">
        <h3 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#e9d5ff]/85 sm:text-sm">
          {project.subtitle}
        </p>
      </div>
    </div>
  );
}

export function ProjectsShowcaseSection() {
  return (
    <section
      id="projects"
      aria-label="Cinematic Project Showcase"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mb-12"
      >
        <span className="font-mono text-xs tracking-[0.25em] text-[#f43f5e] uppercase">
          05 // NETFLIX ORIGINALS
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-5xl">
          Featured Productions
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[#c4b5fd]/80 sm:text-base">
          Real builds and AI concepts crafted with Python, modern web engineering, and structured problem-solving.
        </p>
      </motion.div>

      <div className="space-y-10">
        {FEATURED_PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: idx * 0.1, duration: 0.55 }}
          >
            <Tilt3DCard intensity={6}>
              <div className="cinema-glass grid grid-cols-1 gap-6 rounded-2xl p-5 sm:p-7 lg:grid-cols-12">
                {/* Large Visual Preview */}
                <div className="lg:col-span-5">
                  <ProjectVisualPreview project={project} />
                </div>

                {/* Production Details */}
                <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                  <div>
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs text-[#f59e0b]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>PROBLEM SOLVED</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#e2daf5]/90 sm:text-base">
                      {project.problemSolved}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs text-[#c4b5fd]/90 sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f43f5e]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#8b5cf6]/35 bg-[#8b5cf6]/10 px-3 py-1 font-mono text-[11px] text-[#ddd6fe]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs font-semibold text-white transition hover:border-[#8b5cf6] hover:bg-[#8b5cf6]/30"
                      >
                        <Github className="h-4 w-4" />
                        GitHub Repository
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e11d48] to-[#8b5cf6] px-4 py-2 font-mono text-xs font-semibold text-white shadow-[0_0_20px_rgba(225,29,72,0.4)] transition hover:scale-[1.03]"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
