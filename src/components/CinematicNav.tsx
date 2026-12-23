import { useState } from 'react';
import { Menu, UserCheck, X } from 'lucide-react';
import { PROFILE, UniverseSection, ViewerProfile } from '../data/portfolioData';

interface CinematicNavProps {
  activeSection: UniverseSection;
  onJump: (section: UniverseSection) => void;
  activeProfile?: ViewerProfile;
  onOpenProfileGate?: () => void;
}

const CHAPTERS: { id: UniverseSection; label: string }[] = [
  { id: 'hero', label: '01 Home' },
  { id: 'profiles', label: '02 Browse' },
  { id: 'about', label: '03 About' },
  { id: 'skills', label: '04 Skills' },
  { id: 'projects', label: '05 Projects' },
  { id: 'journey', label: '06 Journey' },
  { id: 'achievements', label: '07 Achievements' },
  { id: 'contact', label: '08 Contact' },
];

export function CinematicNav({
  activeSection,
  onJump,
  activeProfile,
  onOpenProfileGate,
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
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#9C5368] to-[#651D32] font-display text-xs font-bold tracking-wider text-[#F4EBDD] shadow-[0_0_18px_rgba(156,83,104,0.45)]">
            HK
          </span>
          <span className="hidden font-display text-sm font-bold tracking-wider text-[#F4EBDD] sm:inline">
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
                    ? 'bg-gradient-to-r from-[#651D32] to-[#9C5368] font-semibold text-[#F4EBDD] shadow-[0_0_18px_rgba(156,83,104,0.4)]'
                    : 'text-[#B8A59D] hover:bg-[#421321] hover:text-[#F4EBDD]'
                }`}
              >
                {chapter.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Profile Switcher + Mobile Menu */}
        <div className="flex items-center gap-2">
          {activeProfile && onOpenProfileGate && (
            <button
              type="button"
              onClick={onOpenProfileGate}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#4A2632] bg-[#2A0B16] px-3 py-1.5 font-mono text-[11px] text-[#F4EBDD] transition hover:border-[#C58A9A] hover:bg-[#421321]"
            >
              <UserCheck className="h-3.5 w-3.5 text-[#C58A9A]" />
              <span className="hidden sm:inline">{activeProfile.name}</span>
              <span className="sm:hidden">Profile</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle chapters menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-full border border-[#4A2632] bg-[#2A0B16] p-2 text-[#F4EBDD] md:hidden"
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
                      ? 'bg-gradient-to-r from-[#651D32] to-[#9C5368] font-semibold text-[#F4EBDD]'
                      : 'bg-[#2A0B16] text-[#B8A59D] hover:bg-[#421321] hover:text-[#F4EBDD]'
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
