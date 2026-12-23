import { useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  STREAMING_ROWS,
  StreamingCardItem,
  StreamingRow,
  UniverseSection,
  ViewerProfile,
} from '../data/portfolioData';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';

interface StreamingRowsSectionProps {
  activeProfile: ViewerProfile;
  onJump: (section: UniverseSection) => void;
  onSwitchProfile: () => void;
}

function HorizontalRow({
  row,
  onCardAction,
}: {
  row: StreamingRow;
  onCardAction: (item: StreamingCardItem) => void;
}) {
  const railRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (dir: 'left' | 'right') => {
    if (!railRef.current) return;
    const step = Math.max(280, railRef.current.clientWidth * 0.72);
    railRef.current.scrollBy({
      left: dir === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#F4EBDD] sm:text-2xl">
            {row.title}
          </h3>
          <p className="mt-0.5 text-xs text-[#B8A59D] sm:text-sm">{row.subtitle}</p>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label={`Scroll ${row.title} left`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4A2632] bg-[#2A0B16] text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label={`Scroll ${row.title} right`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4A2632] bg-[#2A0B16] text-[#E6D8C8] transition hover:border-[#9C5368] hover:text-[#F4EBDD]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pt-1 pb-4 [scrollbar-width:thin] [scrollbar-color:rgba(156,83,104,0.45)_transparent]"
      >
        {row.items.map((item) => (
          <div
            key={item.id}
            className="cinema-glass group relative flex w-[270px] flex-none snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#4A2632] bg-gradient-to-br from-[#421321]/75 via-[#2A0B16]/90 to-[#19080D] p-5 transition-all duration-300 hover:z-10 hover:scale-[1.03] hover:border-[#C58A9A] hover:shadow-[0_18px_45px_rgba(101,29,50,0.45)] sm:w-[310px]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#C58A9A] uppercase">
                  {item.category}
                </span>
                {item.status && (
                  <span className="rounded-full border border-[#9C5368]/50 bg-[#651D32]/50 px-2 py-0.5 font-mono text-[9px] text-[#F4EBDD] uppercase">
                    {item.status}
                  </span>
                )}
              </div>

              <h4 className="font-display mt-2.5 text-lg font-bold text-[#F4EBDD] transition-colors group-hover:text-[#C58A9A]">
                {item.title}
              </h4>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#E6D8C8]/85">
                {item.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#4A2632] bg-[#19080D]/80 px-2 py-0.5 font-mono text-[10px] text-[#B8A59D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#4A2632] pt-3">
              <button
                type="button"
                onClick={() => onCardAction(item)}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#651D32] to-[#9C5368] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#F4EBDD] transition hover:brightness-110"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>{item.projectId ? 'Explore Title' : 'Open'}</span>
              </button>

              <div className="flex items-center gap-1.5">
                {item.githubUrl && (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${item.title} GitHub`}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#4A2632] bg-[#19080D] text-[#E6D8C8] transition hover:border-[#9C5368]"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>
                )}
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${item.title} Live Demo`}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#4A2632] bg-[#19080D] text-[#E6D8C8] transition hover:border-[#9C5368]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StreamingRowsSection({
  activeProfile,
  onJump,
  onSwitchProfile,
}: StreamingRowsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  const orderedRows = useMemo(() => {
    const rowMap = new Map(STREAMING_ROWS.map((r) => [r.id, r]));
    return activeProfile.rowOrder
      .map((id) => rowMap.get(id))
      .filter((r): r is StreamingRow => Boolean(r));
  }, [activeProfile]);

  const handleCardAction = (item: StreamingCardItem) => {
    if (item.projectId) {
      const found = FEATURED_PROJECTS.find((p) => p.id === item.projectId) ?? null;
      if (found) {
        setSelectedProject(found);
        return;
      }
    }
    if (item.certificateId) {
      onJump('achievements');
      return;
    }
    if (item.targetSection) {
      onJump(item.targetSection);
    }
  };

  return (
    <section
      id="profiles"
      aria-label="Personalized Streaming Dashboard"
      className="relative mx-auto max-w-7xl overflow-hidden px-4 py-16 sm:px-8"
    >
      {/* Active Profile Personalization Banner */}
      <div className="cinema-glass mb-10 flex flex-col justify-between gap-4 rounded-2xl border border-[#4A2632] p-5 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#C58A9A] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{activeProfile.heroBadge}</span>
          </div>
          <h2 className="font-display mt-1 text-xl font-bold text-[#F4EBDD] sm:text-2xl">
            Browsing as {activeProfile.name}
          </h2>
          <p className="mt-1 text-xs text-[#E6D8C8]/85 sm:text-sm">
            {activeProfile.heroFocusNote}
          </p>
        </div>

        <button
          type="button"
          onClick={onSwitchProfile}
          className="shrink-0 self-start rounded-full border border-[#4A2632] bg-[#2A0B16] px-4 py-2 font-mono text-xs text-[#F4EBDD] transition hover:border-[#C58A9A] hover:bg-[#421321] sm:self-center"
        >
          Switch Profile
        </button>
      </div>

      {/* Horizontal Streaming Rows */}
      <div className="space-y-10">
        {orderedRows.map((row) => (
          <HorizontalRow key={row.id} row={row} onCardAction={handleCardAction} />
        ))}
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
