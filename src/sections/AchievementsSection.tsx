import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  RotateCcw,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  CertificateCategory,
  CertificateItem,
} from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

const ACCENT_STYLES: Record<
  CertificateItem['accent'],
  {
    border: string;
    glow: string;
    badge: string;
    text: string;
  }
> = {
  violet: {
    border: 'border-violet-400/35 hover:border-violet-400/70',
    glow: 'hover:shadow-[0_24px_70px_-20px_rgba(139,92,246,0.55)]',
    badge: 'border-violet-400/35 bg-violet-500/15 text-violet-200',
    text: 'text-violet-300',
  },
  cyan: {
    border: 'border-sky-400/35 hover:border-sky-400/70',
    glow: 'hover:shadow-[0_24px_70px_-20px_rgba(56,189,248,0.5)]',
    badge: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
    text: 'text-sky-300',
  },
  crimson: {
    border: 'border-rose-400/35 hover:border-rose-400/70',
    glow: 'hover:shadow-[0_24px_70px_-20px_rgba(225,29,72,0.5)]',
    badge: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
    text: 'text-rose-300',
  },
  gold: {
    border: 'border-amber-400/35 hover:border-amber-400/70',
    glow: 'hover:shadow-[0_24px_70px_-20px_rgba(245,158,11,0.45)]',
    badge: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
    text: 'text-amber-300',
  },
};

export function AchievementsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<CertificateCategory>('All Certificates');
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'All Certificates') return CERTIFICATES;
    return CERTIFICATES.filter((cert) => cert.category === selectedCategory);
  }, [selectedCategory]);

  // Close modal with Escape key & lock background scroll when modal is open
  useEffect(() => {
    if (!activeCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCert(null);
      } else if (event.key === '+' || event.key === '=') {
        setZoom((z) => Math.min(2.25, +(z + 0.25).toFixed(2)));
      } else if (event.key === '-') {
        setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCert]);

  const openModal = (cert: CertificateItem) => {
    setZoom(1);
    setActiveCert(cert);
  };

  const scrollRail = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const distance = Math.max(320, railRef.current.clientWidth * 0.72);
    railRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="achievements"
      className="relative overflow-hidden px-4 py-24 sm:px-8 lg:py-32"
    >
      {/* Ambient purple & blue museum lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.16), transparent 48%), radial-gradient(circle at 80% 70%, rgba(56, 189, 248, 0.14), transparent 52%)',
        }}
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.26em] text-violet-300">
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
              07 // Digital Achievement Museum
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              MY ACHIEVEMENTS
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-300 sm:text-lg">
              Proof of Learning. Milestones of Growth.
            </p>
          </div>

          {/* Desktop Horizontal Gallery Controls */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="Scroll certificates left"
              className="cinema-glass flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-violet-400/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="Scroll certificates right"
              className="cinema-glass flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-violet-400/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Interactive Category Filters */}
        <div
          role="tablist"
          aria-label="Certificate categories"
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === 'All Certificates'
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`group relative inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:text-sm ${
                  isSelected
                    ? 'border-violet-400/70 bg-gradient-to-r from-violet-600/35 to-sky-500/25 text-white shadow-[0_0_24px_rgba(139,92,246,0.35)]'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-white/10 text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Horizontal Gallery (Desktop) / Touch Grid (Mobile) */}
        <div
          ref={railRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:snap-x lg:snap-mandatory lg:gap-7 lg:overflow-x-auto lg:pb-6 lg:pt-2 [scrollbar-width:thin] [scrollbar-color:rgba(139,92,246,0.45)_transparent]"
        >
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert, index) => {
              const style = ACCENT_STYLES[cert.accent];
              return (
                <motion.div
                  key={cert.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
                  className="lg:w-[390px] lg:flex-none lg:snap-start xl:w-[410px]"
                >
                  <Tilt3DCard
                    intensity={8}
                    className={`cinema-glass group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${style.border} ${style.glow}`}
                  >
                    {/* Subtle animated museum reflection sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-10 -top-24 h-40 -rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    {/* Original Certificate Preview Frame */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-white/10 bg-[#0b0716]">
                      <iframe
                        src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                        title={`${cert.issuer} - ${cert.title} preview`}
                        loading="lazy"
                        className="pointer-events-none h-full w-full border-0 bg-white object-cover"
                      />
                      {/* Dark cinematic vignette + click overlay */}
                      <button
                        type="button"
                        onClick={() => openModal(cert)}
                        aria-label={`View ${cert.issuer} ${cert.title} certificate`}
                        className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#05030a]/90 via-[#05030a]/20 to-transparent p-4 text-left opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400"
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md ${style.badge}`}
                        >
                          <Award className="h-3 w-3" />
                          {cert.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md transition group-hover:border-violet-400/70 group-hover:bg-violet-600/40">
                          <Eye className="h-3 w-3" />
                          Inspect
                        </span>
                      </button>
                    </div>

                    {/* Certificate Metadata */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`font-mono text-xs font-semibold uppercase tracking-wider ${style.text}`}
                          >
                            {cert.issuer}
                          </p>
                          <span className="font-mono text-[11px] text-slate-400">
                            {cert.date}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-200">
                          {cert.subtitle}
                        </p>
                        <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-400">
                          {cert.details}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <button
                          type="button"
                          onClick={() => openModal(cert)}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:border-violet-400 hover:bg-violet-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Certificate
                        </button>
                        <a
                          href={cert.pdfUrl}
                          download={cert.downloadName}
                          aria-label={`Download ${cert.issuer} certificate`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-sky-400/60 hover:bg-sky-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          <Download className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Large Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="cinema-glass flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-violet-400/40 bg-[#080512] shadow-[0_0_80px_rgba(139,92,246,0.35)]"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                    {activeCert.issuer} • {activeCert.category}
                  </p>
                  <h3
                    id="certificate-modal-title"
                    className="truncate font-display text-base font-bold text-white sm:text-lg"
                  >
                    {activeCert.title} — {activeCert.subtitle}
                  </h3>
                </div>

                {/* Zoom & Close Controls */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))
                    }
                    aria-label="Zoom out certificate"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-violet-400/60 hover:text-white"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3.2rem] text-center font-mono text-xs text-slate-300">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.min(2.25, +(z + 0.25).toFixed(2)))
                    }
                    aria-label="Zoom in certificate"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-violet-400/60 hover:text-white"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                    className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-violet-400/60 hover:text-white sm:flex"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate preview"
                    className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-rose-400/30 bg-rose-500/15 text-rose-200 transition hover:border-rose-400 hover:bg-rose-500/30 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Certificate Viewport (preserves original aspect ratio) */}
              <div className="relative flex-1 overflow-auto bg-[#040208] p-3 sm:p-6">
                <div
                  className="mx-auto aspect-[1.414/1] w-full max-w-4xl origin-top transition-transform duration-200"
                  style={{
                    transform: `scale(${zoom})`,
                    marginBottom: zoom > 1 ? `${(zoom - 1) * 55}%` : undefined,
                  }}
                >
                  <object
                    data={`${activeCert.pdfUrl}#view=FitH`}
                    type="application/pdf"
                    aria-label={`${activeCert.issuer} ${activeCert.title}`}
                    className="h-full w-full rounded-lg border border-white/15 bg-white shadow-2xl"
                  >
                    <iframe
                      src={`${activeCert.pdfUrl}#view=FitH`}
                      title={`${activeCert.issuer} ${activeCert.title}`}
                      className="h-full w-full rounded-lg border border-white/15 bg-white"
                    />
                  </object>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5 sm:px-6">
                <div className="text-xs text-slate-400">
                  <span>Issued: {activeCert.date}</span>
                  {activeCert.credentialId && (
                    <span className="ml-3 font-mono text-slate-300">
                      ID: {activeCert.credentialId}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={activeCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-slate-100 transition hover:border-violet-400/60 hover:bg-white/10"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Full Certificate
                  </a>
                  <a
                    href={activeCert.pdfUrl}
                    download={activeCert.downloadName}
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-400/50 bg-gradient-to-r from-violet-600/80 to-sky-500/80 px-4 py-2 font-mono text-xs font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition hover:brightness-110"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Certificate
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
