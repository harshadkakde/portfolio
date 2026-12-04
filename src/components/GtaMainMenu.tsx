import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';
import { MENU_ITEMS, PROFILE, SectionId } from '../data/portfolioData';

interface GtaMainMenuProps {
  selectedIndex: number;
  onHoverIndex: (index: number) => void;
  onSelectSection: (section: SectionId) => void;
}

export function GtaMainMenu({
  selectedIndex,
  onHoverIndex,
  onSelectSection,
}: GtaMainMenuProps) {
  return (
    <section
      aria-label="GTA San Andreas Main Menu"
      className="relative z-10 mx-auto flex min-h-[calc(100vh-68px)] max-w-7xl flex-col justify-center px-4 py-5 sm:px-6 lg:py-12"
    >
      {/* MOBILE-ONLY GTA PLAYER DOSSIER BANNER (Above the fold on smartphones) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="gta-hud-panel mb-5 flex items-center gap-3.5 border-l-4 border-l-[#f3c64f] p-3.5 lg:hidden"
      >
        <div className="shrink-0 overflow-hidden border-2 border-[#f3c64f] bg-[#161e16] shadow-[0_0_16px_rgba(87,156,67,0.3)]">
          <img
            src={PROFILE.passportPhoto}
            alt="Harshad Kakde passport-style profile photograph"
            className="h-20 w-16 object-cover object-top"
          />
        </div>
        <div className="min-w-0 flex-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#74c958]">
            {PROFILE.territory}
          </span>
          <h1 className="gta-title truncate text-2xl leading-tight text-white">
            {PROFILE.name}
          </h1>
          <p className="gta-menu-text text-xs text-[#f3c64f]">
            {PROFILE.role}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-[#579c43] bg-[#579c43]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#74c958]"
            >
              <Github className="h-3 w-3" />
              GITHUB
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-[#f3c64f]/70 bg-[#f3c64f]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#f3c64f]"
            >
              <Linkedin className="h-3 w-3" />
              LINKEDIN
            </a>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* LEFT SIDE: Iconic GTA San Andreas Menu */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 hidden lg:block"
          >
            <div className="mb-2 inline-flex items-center gap-2 border border-[#579c43]/60 bg-[#579c43]/15 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-[#74c958]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#74c958]" />
              {PROFILE.territory}
            </div>
            <h1 className="gta-title text-4xl leading-none text-white sm:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="gta-menu-text mt-2 text-lg text-[#f3c64f] sm:text-2xl">
              {PROFILE.role}
            </p>
          </motion.div>

          {/* Menu List */}
          <nav aria-label="Main Game Menu" className="space-y-1.5">
            {MENU_ITEMS.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => onHoverIndex(idx)}
                  onFocus={() => onHoverIndex(idx)}
                  onClick={() => onSelectSection(item.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.28 }}
                  className={`group flex w-full items-center justify-between border-l-4 px-4 py-3 text-left transition-all ${
                    isSelected
                      ? 'border-[#f3c64f] bg-gradient-to-r from-[#579c43]/35 via-[#579c43]/15 to-transparent pl-6 text-[#f3c64f]'
                      : 'border-transparent bg-[#0d130d]/60 text-[#d4dfd0] hover:border-[#579c43] hover:bg-[#131b13] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ChevronRight
                      className={`h-5 w-5 transition-transform ${
                        isSelected
                          ? 'translate-x-0.5 text-[#f3c64f] opacity-100'
                          : 'opacity-0 group-hover:opacity-60'
                      }`}
                    />
                    <div>
                      <span className="gta-menu-text block text-xl sm:text-2xl">
                        {item.label}
                      </span>
                      <span className="block font-mono text-[11px] text-[#9cb096]">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[10px] sm:text-xs ${
                      isSelected ? 'text-[#f3c64f]' : 'text-[#5b6d56]'
                    }`}
                  >
                    {item.hudCode}
                  </span>
                </motion.button>
              );
            })}
          </nav>

          {/* Keyboard Hint Bar (Desktop) */}
          <div className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#263423] pt-4 font-mono text-xs text-[#9cb096] lg:flex">
            <span>
              <kbd className="border border-[#3d5238] bg-[#111711] px-1.5 py-0.5 text-[#f3c64f]">
                ↑
              </kbd>{' '}
              <kbd className="border border-[#3d5238] bg-[#111711] px-1.5 py-0.5 text-[#f3c64f]">
                ↓
              </kbd>{' '}
              NAVIGATE
            </span>
            <span>
              <kbd className="border border-[#3d5238] bg-[#111711] px-1.5 py-0.5 text-[#74c958]">
                ENTER
              </kbd>{' '}
              SELECT
            </span>
            <span>
              <kbd className="border border-[#3d5238] bg-[#111711] px-1.5 py-0.5 text-[#e47d2a]">
                ESC
              </kbd>{' '}
              RETURN
            </span>
          </div>
        </div>

        {/* RIGHT SIDE: Passport Profile Photograph & Player Info Card (Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden lg:col-span-6 lg:block"
        >
          <div className="gta-hud-panel relative overflow-hidden p-5 sm:p-7">
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#f3c64f]" />
            <div className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#f3c64f]" />
            <div className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#579c43]" />
            <div className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-[#579c43]" />

            <div className="mb-4 flex items-center justify-between border-b border-[#263423] pb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#74c958]">
                PLAYER DOSSIER // ID CARD
              </span>
              <span className="inline-flex items-center gap-1 bg-[#579c43]/20 px-2.5 py-0.5 font-mono text-[11px] text-[#f3c64f]">
                <ShieldCheck className="h-3.5 w-3.5" />
                VERIFIED
              </span>
            </div>

            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              {/* Passport-style Photo Frame */}
              <div className="relative shrink-0">
                <div className="overflow-hidden border-2 border-[#f3c64f] bg-[#161e16] shadow-[0_0_25px_rgba(87,156,67,0.28)]">
                  <img
                    src={PROFILE.passportPhoto}
                    alt="Harshad Kakde passport-style profile photograph"
                    className="h-52 w-44 object-cover object-top"
                  />
                </div>
                <div className="mt-2 bg-[#579c43] py-0.5 text-center font-mono text-[10px] font-bold tracking-[0.18em] text-black">
                  B.TECH AIML // 2029
                </div>
              </div>

              {/* Player Info Details */}
              <div className="flex-1 space-y-3 text-center sm:text-left">
                <div>
                  <h2 className="gta-title text-2xl text-white sm:text-3xl">
                    {PROFILE.name}
                  </h2>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#74c958]">
                    {PROFILE.headline}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#c6d3c1]">
                  {PROFILE.objective}
                </p>

                <div className="space-y-1.5 pt-1 font-mono text-xs text-[#a8b8a3]">
                  <div className="flex items-center justify-center gap-2 sm:justify-start">
                    <MapPin className="h-3.5 w-3.5 text-[#f3c64f]" />
                    <span>{PROFILE.location}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 sm:justify-start">
                    <Mail className="h-3.5 w-3.5 text-[#74c958]" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-[#e8ede5] underline decoration-[#579c43]/60 underline-offset-2 hover:text-[#f3c64f]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                {/* Quick Action Links */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 sm:justify-start">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#579c43] bg-[#579c43]/15 px-3 py-1.5 font-mono text-xs font-semibold text-[#74c958] transition hover:bg-[#579c43] hover:text-black"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GITHUB
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#f3c64f]/70 bg-[#f3c64f]/10 px-3 py-1.5 font-mono text-xs font-semibold text-[#f3c64f] transition hover:bg-[#f3c64f] hover:text-black"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LINKEDIN
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectSection('projects')}
                    className="inline-flex items-center gap-1.5 border border-[#e47d2a] bg-[#e47d2a]/15 px-3 py-1.5 font-mono text-xs font-semibold text-[#f3c64f] transition hover:bg-[#e47d2a] hover:text-black"
                  >
                    VIEW MISSIONS →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
