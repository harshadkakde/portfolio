import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { UniverseSection } from './data/portfolioData';
import { CursorSpotlight } from './components/CursorSpotlight';
import { NetflixIntro } from './components/NetflixIntro';
import { CinematicNav } from './components/CinematicNav';
import { SpatialPanel3D } from './components/SpatialPanel3D';
import { HeroSection } from './sections/HeroSection';
import { ProfilesSection } from './sections/ProfilesSection';

const UniverseCanvas = lazy(() =>
  import('./components/UniverseCanvas').then((m) => ({ default: m.UniverseCanvas }))
);
const AboutSection = lazy(() =>
  import('./sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SkillsUniverseSection = lazy(() =>
  import('./sections/SkillsUniverseSection').then((m) => ({
    default: m.SkillsUniverseSection,
  }))
);
const ProjectsShowcaseSection = lazy(() =>
  import('./sections/ProjectsShowcaseSection').then((m) => ({
    default: m.ProjectsShowcaseSection,
  }))
);
const JourneySection = lazy(() =>
  import('./sections/JourneySection').then((m) => ({ default: m.JourneySection }))
);
const AchievementsSection = lazy(() =>
  import('./sections/AchievementsSection').then((m) => ({
    default: m.AchievementsSection,
  }))
);
const ContactFinaleSection = lazy(() =>
  import('./sections/ContactFinaleSection').then((m) => ({
    default: m.ContactFinaleSection,
  }))
);

const SECTION_IDS: UniverseSection[] = [
  'hero',
  'profiles',
  'about',
  'skills',
  'projects',
  'journey',
  'achievements',
  'contact',
];

const SCENE_ATMOSPHERE: Record<UniverseSection, string> = {
  hero: 'radial-gradient(circle at 50% 25%, rgba(77, 141, 255, 0.16), transparent 60%)',
  profiles: 'radial-gradient(circle at 50% 45%, rgba(140, 203, 255, 0.12), transparent 60%)',
  about: 'radial-gradient(circle at 25% 50%, rgba(77, 141, 255, 0.14), transparent 60%)',
  skills: 'radial-gradient(circle at 75% 45%, rgba(140, 203, 255, 0.14), transparent 60%)',
  projects: 'radial-gradient(circle at 40% 50%, rgba(77, 141, 255, 0.15), transparent 60%)',
  journey: 'radial-gradient(circle at 60% 50%, rgba(140, 203, 255, 0.12), transparent 60%)',
  achievements: 'radial-gradient(circle at 50% 45%, rgba(77, 141, 255, 0.16), transparent 60%)',
  contact: 'radial-gradient(circle at 50% 70%, rgba(16, 30, 53, 0.45), transparent 65%)',
};

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState<UniverseSection>('hero');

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

    const observeAll = () => {
      for (const id of SECTION_IDS) {
        const node = document.getElementById(id);
        if (node) observer.observe(node);
      }
    };

    observeAll();
    const timer = window.setTimeout(observeAll, 600);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [introDone]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060B18] text-[#F2F6FC]">
      {!introDone && <NetflixIntro onEnter={() => setIntroDone(true)} />}

      {/* Lazy-loaded Three.js 3D Particle & Neural Core Universe */}
      <Suspense fallback={null}>
        <UniverseCanvas activeSection={activeSection} introDone={introDone} />
      </Suspense>

      <CursorSpotlight />

      {/* Evolving Scene Atmosphere Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{ background: SCENE_ATMOSPHERE[activeSection] }}
      />

      {/* Subtle Cinematic Film Grain */}
      <div aria-hidden="true" className="film-grain fixed inset-0 z-10" />

      {/* Floating Chapter Navigation */}
      <CinematicNav
        activeSection={activeSection}
        onJump={handleJump}
      />

      {/* Entire Website as Floating 3D Spatial Panels */}
      <main className="relative z-20">
        <HeroSection onEnterUniverse={handleJump} />

        <SpatialPanel3D tiltDirection="center">
          <ProfilesSection onSelectProfile={handleJump} />
        </SpatialPanel3D>

        <Suspense fallback={<div className="h-48" />}>
          <SpatialPanel3D tiltDirection="left">
            <AboutSection />
          </SpatialPanel3D>

          <SpatialPanel3D tiltDirection="right">
            <SkillsUniverseSection />
          </SpatialPanel3D>

          <SpatialPanel3D tiltDirection="left">
            <ProjectsShowcaseSection />
          </SpatialPanel3D>

          <SpatialPanel3D tiltDirection="right">
            <JourneySection />
          </SpatialPanel3D>

          <SpatialPanel3D tiltDirection="left">
            <AchievementsSection />
          </SpatialPanel3D>

          <SpatialPanel3D tiltDirection="center">
            <ContactFinaleSection />
          </SpatialPanel3D>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
