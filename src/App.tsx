import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import {
  UniverseSection,
  VIEWER_PROFILES,
  ViewerProfileId,
} from './data/portfolioData';
import { CursorSpotlight } from './components/CursorSpotlight';
import { ErrorBoundary } from './components/ErrorBoundary';
import { NetflixIntro } from './components/NetflixIntro';
import { ProfileGate } from './components/ProfileGate';
import { CinematicNav } from './components/CinematicNav';
import { SpatialPanel3D } from './components/SpatialPanel3D';
import { HeroSection } from './sections/HeroSection';
import { StreamingRowsSection } from './sections/StreamingRowsSection';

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
  hero: 'radial-gradient(circle at 50% 25%, rgba(101, 29, 50, 0.28), transparent 60%)',
  profiles: 'radial-gradient(circle at 50% 45%, rgba(156, 83, 104, 0.18), transparent 60%)',
  about: 'radial-gradient(circle at 25% 50%, rgba(101, 29, 50, 0.24), transparent 60%)',
  skills: 'radial-gradient(circle at 75% 45%, rgba(197, 138, 154, 0.16), transparent 60%)',
  projects: 'radial-gradient(circle at 40% 50%, rgba(101, 29, 50, 0.26), transparent 60%)',
  journey: 'radial-gradient(circle at 60% 50%, rgba(156, 83, 104, 0.18), transparent 60%)',
  achievements: 'radial-gradient(circle at 50% 45%, rgba(101, 29, 50, 0.24), transparent 60%)',
  contact: 'radial-gradient(circle at 50% 70%, rgba(66, 19, 33, 0.45), transparent 65%)',
};

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [selectedProfileId, setSelectedProfileId] = useState<ViewerProfileId | null>(null);
  const [activeSection, setActiveSection] = useState<UniverseSection>('hero');
  const [isNotFound, setIsNotFound] = useState(
    () => typeof window !== 'undefined' && window.location.pathname !== '/'
  );

  const activeProfile = useMemo(
    () =>
      VIEWER_PROFILES.find((p) => p.id === selectedProfileId) ?? VIEWER_PROFILES[4],
    [selectedProfileId]
  );

  const handleJump = useCallback((sectionId: UniverseSection) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectProfile = useCallback((profileId: ViewerProfileId) => {
    setSelectedProfileId(profileId);
    setActiveSection('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!introDone || !selectedProfileId) return;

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
  }, [introDone, selectedProfileId]);

  const renderSectionById = (
    key: 'about' | 'projects' | 'skills' | 'achievements' | 'journey',
    index: number
  ) => {
    const tilt = index % 2 === 0 ? 'left' : 'right';
    switch (key) {
      case 'about':
        return (
          <SpatialPanel3D key={key} tiltDirection={tilt}>
            <AboutSection />
          </SpatialPanel3D>
        );
      case 'skills':
        return (
          <SpatialPanel3D key={key} tiltDirection={tilt}>
            <SkillsUniverseSection />
          </SpatialPanel3D>
        );
      case 'projects':
        return (
          <SpatialPanel3D key={key} tiltDirection={tilt}>
            <ProjectsShowcaseSection />
          </SpatialPanel3D>
        );
      case 'journey':
        return (
          <SpatialPanel3D key={key} tiltDirection={tilt}>
            <JourneySection />
          </SpatialPanel3D>
        );
      case 'achievements':
        return (
          <SpatialPanel3D key={key} tiltDirection={tilt}>
            <AchievementsSection />
          </SpatialPanel3D>
        );
    }
  };

  if (isNotFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#19080D] px-6 text-center text-[#F4EBDD]">
        <span className="font-mono text-xs tracking-[0.28em] text-[#C58A9A] uppercase">
          404 // SCENE NOT FOUND
        </span>
        <h1 className="font-cinema mt-3 text-6xl tracking-[0.06em] sm:text-8xl">
          OFF THE SCRIPT
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#E6D8C8]">
          The requested route does not exist in Harshad Kakde&apos;s portfolio universe.
        </p>
        <button
          type="button"
          onClick={() => {
            window.history.replaceState({}, '', '/');
            setIsNotFound(false);
          }}
          className="mt-8 rounded-full border border-[#C58A9A]/45 bg-gradient-to-r from-[#651D32] to-[#9C5368] px-7 py-3 font-mono text-xs font-semibold tracking-wider text-[#F4EBDD] uppercase transition hover:brightness-110"
        >
          Return to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#19080D] text-[#F4EBDD]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#651D32] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#F4EBDD]"
      >
        Skip to main content
      </a>

      {!introDone && <NetflixIntro onEnter={() => setIntroDone(true)} />}

      {introDone && !selectedProfileId && (
        <ProfileGate onSelectProfile={handleSelectProfile} />
      )}

      {/* Lazy-loaded Three.js 3D Particle & Neural Core Universe */}
      <ErrorBoundary silent fallback={null}>
        <Suspense fallback={null}>
          <UniverseCanvas
            activeSection={activeSection}
            introDone={introDone && Boolean(selectedProfileId)}
          />
        </Suspense>
      </ErrorBoundary>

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
        activeProfile={selectedProfileId ? activeProfile : undefined}
        onOpenProfileGate={() => setSelectedProfileId(null)}
      />

      {/* Personalized Streaming Dashboard & 3D Spatial Panels */}
      <main id="main-content" className="relative z-20">
        <HeroSection
          onEnterUniverse={handleJump}
          activeProfile={selectedProfileId ? activeProfile : undefined}
        />

        <SpatialPanel3D tiltDirection="center">
          <StreamingRowsSection
            activeProfile={activeProfile}
            onJump={handleJump}
            onSwitchProfile={() => setSelectedProfileId(null)}
          />
        </SpatialPanel3D>

        <ErrorBoundary>
          <Suspense fallback={<div className="h-48" />}>
            {activeProfile.sectionOrder.map((sec, idx) =>
              renderSectionById(sec, idx)
            )}

            <SpatialPanel3D tiltDirection="center">
              <ContactFinaleSection />
            </SpatialPanel3D>
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
