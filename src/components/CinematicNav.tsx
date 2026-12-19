import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE, UniverseSection } from '../data/portfolioData';

interface CinematicNavProps {
  activeSection: UniverseSection;
  onJump: (section: UniverseSection) => void;
}

const CHAPTERS: { id: UniverseSection; label: string }[] = [
  { id: 'hero', label: '01 Intro' },
  { id: 'profiles', label: '02 Profiles' },
  { id: 'about', label: '03 About' },
  { id: 'skills', label: '04 Universe' },
  { id: 'projects', label: '05 Originals' },
  { id: 'journey', label: '06 Journey' },
  { id: 'achievements', label: '07 Achievements' },
  { id: 'contact', label: '08 Finale' },
];

export function CinematicNav({ activeSection, onJump }: CinematicNavProps) {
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
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#4D8DFF] to-[#8CCBFF] font-display text-xs font-bold tracking-wider text-[#060B18] shadow-[0_0_18px_rgba(77,141,255,0.45)]">
            HK
          </span>
          <span className="hidden font-display text-sm font-bold tracking-wider text-[#F2F6FC] sm:inline">
            {PROFILE.upperName}
          </span>
        </button>

        {/* Floating Chapter Dock (Tablet & Desktop) */}
        <nav
          aria-label="Portfolio chapters"
          className="hidden max-w-[78vw] items-center gap-1 overflow-x-auto [scrollbar-width:none] md:flex"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = activeSection === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onJump(chapter.id)}
                className={`shrink-0 rounded-full px-2.5 py-1.5 font-mono text-[11px] transition xl:px-3 xl:text-xs ${
                  isActive
                    ? 'bg-gradient-to-r from-[#4D8DFF] to-[#2563EB] font-semibold text-[#F2F6FC] shadow-[0_0_18px_rgba(77,141,255,0.4)]'
                    : 'text-[#9EACC3] hover:bg-[#101E35] hover:text-[#F2F6FC]'
                }`}
              >
                {chapter.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Mobile Menu (Android / Phones) */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle chapters menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-full border border-[#1D2C46] bg-[#0B1426] p-2 text-[#F2F6FC]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Chapter Drawer */}
      {mobileOpen && (
        <div className="cinema-glass mx-auto mt-2 max-w-7xl rounded-2xl p-3 md:hidden">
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
                  className={`rounded-xl px-3 py-2.5 text-left font-mono text-xs transition ${
                    isActive
                      ? 'bg-gradient-to-r from-[#4D8DFF] to-[#2563EB] font-semibold text-[#F2F6FC]'
                      : 'bg-[#0B1426] text-[#9EACC3] hover:bg-[#101E35] hover:text-[#F2F6FC]'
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
