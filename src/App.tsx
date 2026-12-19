import { useCallback, useEffect, useState } from 'react';
import { UniverseSection } from './data/portfolioData';
import { useBackgroundAudio } from './hooks/useBackgroundAudio';
import { UniverseCanvas } from './components/UniverseCanvas';
import { CinematicNav } from './components/CinematicNav';
import { HeroSection } from './sections/HeroSection';
import { ProfilesSection } from './sections/ProfilesSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsUniverseSection } from './sections/SkillsUniverseSection';
import { ProjectsShowcaseSection } from './sections/ProjectsShowcaseSection';
import { JourneySection } from './sections/JourneySection';
import { ContactFinaleSection } from './sections/ContactFinaleSection';

const SECTION_IDS: UniverseSection[] = [
  'hero',
  'profiles',
  'about',
  'skills',
  'projects',
  'journey',
  'contact',
];

export function App() {
  const [activeSection, setActiveSection] = useState<UniverseSection>('hero');
  const [soundEnabled, setSoundEnabled] = useState(true);
  useBackgroundAudio(soundEnabled);

  const handleJump = useCallback((sectionId: UniverseSection) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as UniverseSection);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    for (const id of SECTION_IDS) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05030a] text-[#f3effa]">
      {/* Real-time Three.js 3D Particle & Neural Core Universe */}
      <UniverseCanvas />

      {/* Subtle Cinematic Film Grain */}
      <div aria-hidden="true" className="film-grain fixed inset-0 z-10" />

      {/* Floating Chapter Navigation */}
      <CinematicNav
        activeSection={activeSection}
        onJump={handleJump}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
      />

      {/* Immersive Scroll Storytelling */}
      <main className="relative z-20">
        <HeroSection onEnterUniverse={handleJump} />
        <ProfilesSection onSelectProfile={handleJump} />
        <AboutSection />
        <SkillsUniverseSection />
        <ProjectsShowcaseSection />
        <JourneySection />
        <ContactFinaleSection />
      </main>
    </div>
  );
}

export default App;
