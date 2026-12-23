import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
    border: 'border-[#4A2632] hover:border-[#9C5368]',
    glow: 'hover:shadow-[0_24px_70px_-20px_rgba(156,83,104,0.38)]',
    badge: 'border-[#9C5368]/50 bg-[#651D32]/50 text-[#F4EBDD]',
    text: 'text-[#C58A9A]',
  },
  cyan: {
    border: 'border-[#4A2632] hover:border-[#C58A9A]',
    glow: 'hover:shadow-[0_24px_70px_-20px_rgba(197,138,154,0.32)]',
    badge: 'border-[#C58A9A]/45 bg-[#421321] text-[#F4EBDD]',
    text: 'text-[#C58A9A]',
  },
  crimson: {
    border: 'border-[#4A2632] hover:border-[#9C5368]',
    glow: 'hover:shadow-[0_24px_70px_-20px_rgba(101,29,50,0.45)]',
    badge: 'border-[#9C5368]/50 bg-[#651D32]/55 text-[#F4EBDD]',
    text: 'text-[#C58A9A]',
  },
  gold: {
    border: 'border-[#4A2632] hover:border-[#C58A9A]',
    glow: 'hover:shadow-[0_24px_70px_-20px_rgba(156,83,104,0.35)]',
    badge: 'border-[#C58A9A]/45 bg-[#421321] text-[#E6D8C8]',
    text: 'text-[#C58A9A]',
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
      {/* Ambient crimson burgundy museum lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(101, 29, 50, 0.24), transparent 48%), radial-gradient(circle at 80% 70%, rgba(156, 83, 104, 0.14), transparent 52%)',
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16] px-3.5 py-1 font-mono text-xs uppercase tracking-[0.26em] text-[#C58A9A]">
              <Sparkles className="h-3.5 w-3.5 text-[#C58A9A]" />
              07 // Digital Achievement Museum
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4EBDD] sm:text-5xl">
              MY ACHIEVEMENTS
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#E6D8C8] sm:text-lg">
              Proof of Learning. Milestones of Growth.
            </p>
          </div>

          {/* Desktop Horizontal Gallery Controls */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="Scroll certificates left"
              className="cinema-glass flex h-11 w-11 items-center justify-center rounded-full border border-[#4A2632] text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A9A]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="Scroll certificates right"
              className="cinema-glass flex h-11 w-11 items-center justify-center rounded-full border border-[#4A2632] text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A9A]"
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
                className={`group relative inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A9A] sm:text-sm ${
                  isSelected
                    ? 'border-[#9C5368] bg-gradient-to-r from-[#651D32] to-[#9C5368] text-[#F4EBDD] shadow-[0_0_22px_rgba(156,83,104,0.35)]'
                    : 'border-[#4A2632] bg-[#2A0B16] text-[#B8A59D] hover:border-[#9C5368]/70 hover:text-[#F4EBDD]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isSelected
                      ? 'bg-[#19080D]/35 text-[#F4EBDD]'
                      : 'bg-[#421321] text-[#E6D8C8] group-hover:text-[#F4EBDD]'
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
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:snap-x lg:snap-mandatory lg:gap-7 lg:overflow-x-auto lg:pb-6 lg:pt-2 [scrollbar-width:thin] [scrollbar-color:rgba(156,83,104,0.45)_transparent]"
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

                    {/* Luxury Certificate Preview Frame (opens original PDF in modal) */}
                    <button
                      type="button"
                      onClick={() => openModal(cert)}
                      aria-label={`View ${cert.issuer} ${cert.title} certificate`}
                      className="relative flex aspect-[16/11] w-full flex-col justify-between overflow-hidden border-b border-[#4A2632] bg-gradient-to-br from-[#421321] via-[#2A0B16] to-[#19080D] p-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C58A9A]"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#9C5368]/20 blur-2xl"
                      />

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${style.badge}`}
                        >
                          <Award className="h-3 w-3" />
                          {cert.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#4A2632] bg-[#19080D]/80 px-2.5 py-1 font-mono text-[10px] text-[#F4EBDD] transition group-hover:border-[#9C5368] group-hover:bg-[#651D32]/80">
                          <Eye className="h-3 w-3" />
                          Inspect PDF
                        </span>
                      </div>

                      <div className="relative z-10">
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C58A9A]">
                          {cert.issuer}
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-[#F4EBDD] line-clamp-2">
                          {cert.subtitle}
                        </p>
                        {cert.credentialId && (
                          <p className="mt-1 font-mono text-[10px] text-[#B8A59D]">
                            Credential ID: {cert.credentialId}
                          </p>
                        )}
                      </div>
                    </button>

                    {/* Certificate Metadata */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`font-mono text-xs font-semibold uppercase tracking-wider ${style.text}`}
                          >
                            {cert.issuer}
                          </p>
                          <span className="font-mono text-[11px] text-[#B8A59D]">
                            {cert.date}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F4EBDD]">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#E6D8C8]">
                          {cert.subtitle}
                        </p>
                        <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#B8A59D]">
                          {cert.details}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#4A2632] pt-4">
                        <button
                          type="button"
                          onClick={() => openModal(cert)}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#9C5368]/60 bg-[#651D32]/45 px-4 py-2.5 font-mono text-xs font-semibold text-[#F4EBDD] transition hover:border-[#C58A9A] hover:bg-[#651D32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A9A]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Certificate
                        </button>
                        <a
                          href={cert.pdfUrl}
                          download={cert.downloadName}
                          aria-label={`Download ${cert.issuer} certificate`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4A2632] bg-[#2A0B16] text-[#E6D8C8] transition hover:border-[#9C5368] hover:bg-[#421321] hover:text-[#F4EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A9A]"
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
      {typeof document !== 'undefined' &&
        createPortal(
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
              className="cinema-glass flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#4A2632] bg-[#2A0B16] shadow-[0_0_80px_rgba(101,29,50,0.45)]"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#4A2632] px-4 py-3.5 sm:px-6">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#C58A9A]">
                    {activeCert.issuer} • {activeCert.category}
                  </p>
                  <h3
                    id="certificate-modal-title"
                    className="truncate font-display text-base font-bold text-[#F4EBDD] sm:text-lg"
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
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#4A2632] bg-[#421321] text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3.2rem] text-center font-mono text-xs text-[#E6D8C8]">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.min(2.25, +(z + 0.25).toFixed(2)))
                    }
                    aria-label="Zoom in certificate"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#4A2632] bg-[#421321] text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                    className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#4A2632] bg-[#421321] text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD] sm:flex"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate preview"
                    className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-[#4A2632] bg-[#421321] text-[#C58A9A] transition hover:border-[#9C5368] hover:bg-[#651D32] hover:text-[#F4EBDD]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Certificate Viewport (preserves original aspect ratio) */}
              <div className="relative flex-1 overflow-auto bg-[#19080D] p-3 sm:p-6">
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
                    className="h-full w-full rounded-lg border border-[#4A2632] bg-white shadow-2xl"
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-4 rounded-lg border border-[#4A2632] bg-[#2A0B16] p-6 text-center">
                      <Award className="h-10 w-10 text-[#C58A9A]" />
                      <div>
                        <p className="font-display text-base font-bold text-[#F4EBDD]">
                          {activeCert.issuer} — {activeCert.title}
                        </p>
                        <p className="mt-1 text-xs text-[#B8A59D]">
                          Inline PDF preview is limited on some mobile browsers. Tap below to open or download the original certificate.
                        </p>
                      </div>
                      <a
                        href={activeCert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#651D32] to-[#9C5368] px-4 py-2.5 font-mono text-xs font-semibold text-[#F4EBDD]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open Full Certificate
                      </a>
                    </div>
                  </object>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#4A2632] px-4 py-3.5 sm:px-6">
                <div className="text-xs text-[#B8A59D]">
                  <span>Issued: {activeCert.date}</span>
                  {activeCert.credentialId && (
                    <span className="ml-3 font-mono text-[#E6D8C8]">
                      ID: {activeCert.credentialId}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={activeCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#4A2632] bg-[#421321] px-4 py-2 font-mono text-xs text-[#F4EBDD] transition hover:border-[#9C5368]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Full Certificate
                  </a>
                  <a
                    href={activeCert.pdfUrl}
                    download={activeCert.downloadName}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#C58A9A]/40 bg-gradient-to-r from-[#651D32] to-[#9C5368] px-4 py-2 font-mono text-xs font-semibold text-[#F4EBDD] shadow-[0_0_24px_rgba(101,29,50,0.4)] transition hover:brightness-110"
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
        , document.body)}
    </section>
  );
}
