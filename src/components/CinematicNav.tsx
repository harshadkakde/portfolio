import { useState } from 'react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { PROFILE, UniverseSection } from '../data/portfolioData';

interface CinematicNavProps {
  activeSection: UniverseSection;
  onJump: (section: UniverseSection) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const CHAPTERS: { id: UniverseSection; label: string }[] = [
  { id: 'hero', label: '01 Intro' },
  { id: 'profiles', label: '02 Profiles' },
  { id: 'about', label: '03 About' },
  { id: 'skills', label: '04 Universe' },
  { id: 'projects', label: '05 Originals' },
  { id: 'journey', label: '06 Journey' },
  { id: 'contact', label: '07 Finale' },
];

export function CinematicNav({
  activeSection,
  onJump,
  soundEnabled,
  onToggleSound,
}: CinematicNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 py-3 sm:px-8 sm:py-4">
      <div className="cinema-glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        {/* Brand Monogram */}
        <button
          type="button"
          onClick={() => onJump('hero')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#e11d48] to-[#8b5cf6] font-display text-xs font-extrabold tracking-wider text-white shadow-[0_0_16px_rgba(225,29,72,0.5)]">
            HK
          </span>
          <span className="hidden font-display text-sm font-bold tracking-wider text-white sm:inline">
            {PROFILE.upperName}
          </span>
        </button>

        {/* Floating Chapter Dock (Desktop) */}
        <nav aria-label="Portfolio chapters" className="hidden items-center gap-1 lg:flex">
          {CHAPTERS.map((chapter) => {
            const isActive = activeSection === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onJump(chapter.id)}
                className={`rounded-full px-3 py-1.5 font-mono text-xs transition ${
                  isActive
                    ? 'bg-gradient-to-r from-[#e11d48]/90 to-[#8b5cf6]/90 font-semibold text-white shadow-[0_0_16px_rgba(139,92,246,0.45)]'
                    : 'text-[#b7add0] hover:bg-white/5 hover:text-white'
                }`}
              >
                {chapter.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Sound Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute background audio' : 'Play background audio'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] transition ${
              soundEnabled
                ? 'border-[#8b5cf6]/60 bg-[#8b5cf6]/15 text-[#ddd6fe] hover:border-[#e11d48]'
                : 'border-white/15 bg-white/5 text-[#9ca3af] hover:text-white'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#f43f5e]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'AUDIO ON' : 'AUDIO OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle chapters menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 p-2 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Chapter Drawer */}
      {mobileOpen && (
        <div className="cinema-glass mx-auto mt-2 max-w-7xl rounded-2xl p-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {CHAPTERS.map((chapter) => {
              const isActive = activeSection === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    onJump(chapter.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-xl px-3 py-2 text-left font-mono text-xs transition ${
                    isActive
                      ? 'bg-gradient-to-r from-[#e11d48] to-[#8b5cf6] font-semibold text-white'
                      : 'bg-white/5 text-[#c8bfe0] hover:bg-white/10'
                  }`}
                >
                  {chapter.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
