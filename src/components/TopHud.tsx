import { useEffect, useState } from 'react';
import { Volume2, VolumeX, Menu, X, Star, ArrowLeft } from 'lucide-react';
import { MENU_ITEMS, PROFILE, SectionId } from '../data/portfolioData';

interface TopHudProps {
  activeSection: SectionId | 'menu';
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (section: SectionId | 'menu') => void;
}

export function TopHud({
  activeSection,
  soundEnabled,
  onToggleSound,
  onNavigate,
}: TopHudProps) {
  const [timeStr, setTimeStr] = useState('12:00');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setTimeStr(`${hh}:${mm}`);
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  const currentLabel =
    activeSection === 'menu'
      ? 'MAIN MENU'
      : MENU_ITEMS.find((item) => item.id === activeSection)?.label ?? 'PORTFOLIO';

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#2a3827] bg-[#080b08]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Left: Brand & Back to Menu */}
        <div className="flex items-center gap-3">
          {activeSection !== 'menu' && (
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-1.5 border border-[#579c43]/60 bg-[#131d13] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#74c958] transition hover:border-[#f3c64f] hover:text-[#f3c64f]"
              title="Return to Main Menu (ESC)"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">ESC // MENU</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="text-left focus:outline-none"
          >
            <span className="gta-title block text-lg leading-none text-white sm:text-xl">
              {PROFILE.shortName} <span className="text-[#579c43]">KAKDE</span>
            </span>
            <span className="block font-mono text-[10px] tracking-[0.18em] text-[#9cb096]">
              {currentLabel}
            </span>
          </button>
        </div>

        {/* Center/Right: Desktop Quick Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {MENU_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`gta-menu-text px-3 py-1.5 text-sm transition ${
                  isActive
                    ? 'border-b-2 border-[#f3c64f] bg-[#579c43]/20 text-[#f3c64f]'
                    : 'text-[#c3d1be] hover:bg-[#579c43]/10 hover:text-[#74c958]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: GTA HUD Stats, Clock, Sound & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Wanted / Skill Stars */}
          <div
            className="flex items-center gap-0.5 border border-[#2a3827] bg-[#0e140e] px-1.5 py-1 sm:px-2"
            title="B.Tech AIML Level"
          >
            {[0, 1, 2, 3, 4].map((starIdx) => (
              <Star
                key={starIdx}
                className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                  starIdx < 4
                    ? 'fill-[#f3c64f] text-[#f3c64f]'
                    : 'text-[#394935]'
                }`}
              />
            ))}
          </div>

          {/* Clock */}
          <div className="hidden font-mono text-sm font-bold tracking-wider text-[#f3c64f] sm:block">
            {timeStr}
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute menu sound effects' : 'Enable menu sound effects'}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-xs transition ${
              soundEnabled
                ? 'border-[#579c43] bg-[#579c43]/15 text-[#74c958] hover:bg-[#579c43]/25'
                : 'border-[#3b4738] bg-[#111611] text-[#849280] hover:text-white'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden md:inline">{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center border border-[#579c43]/60 bg-[#101810] p-1.5 text-[#74c958] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#2a3827] bg-[#090d09] px-4 py-3 lg:hidden">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                onNavigate('menu');
                setMobileOpen(false);
              }}
              className={`gta-menu-text flex items-center justify-between border px-3 py-2 text-left text-sm ${
                activeSection === 'menu'
                  ? 'border-[#f3c64f] bg-[#f3c64f]/10 text-[#f3c64f]'
                  : 'border-[#222e20] bg-[#0f150f] text-[#d0dcd0]'
              }`}
            >
              <span>MAIN MENU</span>
              <span className="font-mono text-[10px] text-[#74c958]">ESC</span>
            </button>
            {MENU_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileOpen(false);
                  }}
                  className={`gta-menu-text flex items-center justify-between border px-3 py-2 text-left text-sm ${
                    isActive
                      ? 'border-[#f3c64f] bg-[#579c43]/20 text-[#f3c64f]'
                      : 'border-[#222e20] bg-[#0f150f] text-[#d0dcd0]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-[#74c958]">{item.hudCode}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
