import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Cpu, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { FeaturedProject } from '../data/portfolioData';

interface ProjectDetailsModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

const ARCHITECTURES: Record<string, string[]> = {
  'grievance-iq': [
    'Complaint Stream Ingestion',
    'Root Cause AI Engine',
    'Repeat Cluster Detection',
    'Preventive Action Reporting',
  ],
  'bist-campus-connect': [
    'Campus Portal UI',
    'Academic Notices & Updates',
    'Student Workflow Hub',
    'Vercel Edge Delivery',
  ],
  'cinematic-portfolio': [
    'Three.js 3D Universe',
    'Profile Personalization',
    'GSAP Spatial Choreography',
    'Vercel Production Build',
  ],
};

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#19080D]/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="cinema-glass flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#4A2632] bg-[#2A0B16] shadow-[0_0_80px_rgba(101,29,50,0.55)]"
          >
            {/* Top Banner */}
            <div className="relative border-b border-[#4A2632] bg-gradient-to-br from-[#421321] via-[#2A0B16] to-[#19080D] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#19080D]/80 px-4 py-1.5 font-mono text-xs text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Browse
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4A2632] bg-[#19080D]/80 text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <span className="mt-5 inline-block rounded-full border border-[#9C5368]/50 bg-[#651D32]/50 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#F4EBDD] uppercase">
                {project.episode}
              </span>
              <h2
                id="project-detail-title"
                className="cinema-title-glow font-display mt-3 text-3xl font-bold text-[#F4EBDD] sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 text-sm text-[#C58A9A] sm:text-base">
                {project.subtitle}
              </p>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto p-6 sm:p-8">
              <div className="border-l-2 border-[#9C5368] pl-4">
                <span className="mb-1 flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-[#C58A9A] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Problem Statement &amp; Solution
                </span>
                <p className="text-sm leading-relaxed text-[#E6D8C8] sm:text-base">
                  {project.problemSolved}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs tracking-wider text-[#C58A9A] uppercase">
                    Key Features &amp; Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#E6D8C8]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C58A9A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#4A2632] bg-[#19080D]/80 p-4">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#C58A9A]">
                    <Cpu className="h-4 w-4" />
                    <span>Architecture Flow</span>
                  </div>
                  <div className="space-y-2">
                    {(ARCHITECTURES[project.id] ?? project.technologies).map((step, i) => (
                      <div
                        key={step}
                        className="flex items-center gap-3 rounded-xl border border-[#4A2632] bg-[#2A0B16] px-3 py-2 text-xs text-[#F4EBDD]"
                      >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#651D32] font-mono text-[10px] font-bold">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs tracking-wider text-[#C58A9A] uppercase">
                  Technologies Used
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#4A2632] bg-[#421321]/70 px-3 py-1 font-mono text-xs text-[#F4EBDD]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#4A2632] bg-[#19080D]/60 px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16] px-4 py-2 font-mono text-xs text-[#E6D8C8] transition hover:border-[#9C5368]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16] px-5 py-2 font-mono text-xs font-semibold text-[#F4EBDD] transition hover:border-[#9C5368] hover:bg-[#421321]"
                >
                  <Github className="h-4 w-4 text-[#C58A9A]" />
                  GitHub Repository
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#651D32] to-[#9C5368] px-5 py-2 font-mono text-xs font-semibold text-[#F4EBDD] transition hover:brightness-110"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
