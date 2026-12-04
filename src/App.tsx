import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_ITEMS, PROFILE, SectionId } from './data/portfolioData';
import { useKeyboardNav } from './hooks/useKeyboardNav';
import { useSoundFX } from './hooks/useSoundFX';
import { useBackgroundAudio } from './hooks/useBackgroundAudio';
import { LoadingScreen } from './components/LoadingScreen';
import { SkylineBackground } from './components/SkylineBackground';
import { TopHud } from './components/TopHud';
import { GtaMainMenu } from './components/GtaMainMenu';
import { HomeSection } from './sections/HomeSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { EducationSection } from './sections/EducationSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';

export function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [activeView, setActiveView] = useState<SectionId | 'menu'>('menu');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { soundEnabled, toggleSound, playSound } = useSoundFX();
  const { isPlaying: bgAudioPlaying } = useBackgroundAudio(soundEnabled);

  const handleNavigate = useCallback(
    (target: SectionId | 'menu') => {
      if (target === 'menu') {
        playSound('back');
      } else {
        playSound('select');
        const idx = MENU_ITEMS.findIndex((m) => m.id === target);
        if (idx >= 0) setSelectedIndex(idx);
      }
      setActiveView(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [playSound]
  );

  const handleHoverIndex = useCallback(
    (index: number) => {
      if (index !== selectedIndex) {
        setSelectedIndex(index);
        playSound('hover');
      }
    },
    [playSound, selectedIndex]
  );

  useKeyboardNav({
    itemCount: MENU_ITEMS.length,
    selectedIndex,
    onChangeIndex: (next) => {
      setSelectedIndex(next);
      playSound('hover');
    },
    onSelect: (idx) => {
      const target = MENU_ITEMS[idx];
      if (target) handleNavigate(target.id);
    },
    onEscape: () => {
      if (activeView !== 'menu') {
        handleNavigate('menu');
      }
    },
    disabled: !loadingDone,
  });

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#080b08] text-[#e8ede5]">
      <LoadingScreen onComplete={() => setLoadingDone(true)} />
      <SkylineBackground />

      <TopHud
        activeSection={activeView}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onNavigate={handleNavigate}
      />

      {loadingDone && soundEnabled && !bgAudioPlaying && (
        <div className="pointer-events-none fixed right-4 bottom-4 z-30 border border-[#f3c64f]/60 bg-[#0b100b]/90 px-3 py-1.5 font-mono text-[11px] text-[#f3c64f] shadow-lg backdrop-blur-sm">
          TAP ANYWHERE FOR GTA THEME AUDIO
        </div>
      )}

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeView === 'menu' ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <GtaMainMenu
                selectedIndex={selectedIndex}
                onHoverIndex={handleHoverIndex}
                onSelectSection={handleNavigate}
              />
            </motion.div>
          ) : (
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10"
            >
              {activeView === 'home' && <HomeSection onNavigate={handleNavigate} />}
              {activeView === 'about' && <AboutSection />}
              {activeView === 'skills' && <SkillsSection />}
              {activeView === 'projects' && (
                <ProjectsSection onMissionInspect={() => playSound('mission')} />
              )}
              {activeView === 'education' && <EducationSection />}
              {activeView === 'achievements' && <AchievementsSection />}
              {activeView === 'contact' && <ContactSection />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 mt-10 border-t border-[#222e20] bg-[#070a07]/90 px-4 py-5 text-center font-mono text-xs text-[#7c8e77]">
        <span>
          {PROFILE.name} • {PROFILE.location} • Built with React, TypeScript, Tailwind CSS, GSAP &amp; Framer Motion
        </span>
      </footer>
    </div>
  );
}

export default App;
