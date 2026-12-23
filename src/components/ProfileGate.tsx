import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Briefcase,
  Code2,
  Compass,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { VIEWER_PROFILES, ViewerProfile, ViewerProfileId } from '../data/portfolioData';

interface ProfileGateProps {
  onSelectProfile: (profileId: ViewerProfileId) => void;
}

function ProfileAvatar({ id }: { id: ViewerProfileId }) {
  if (id === 'developer') {
    return (
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#9C5368]/50 bg-gradient-to-br from-[#651D32] to-[#2A0B16] shadow-[0_12px_30px_rgba(101,29,50,0.45)] sm:h-24 sm:w-24">
        <Code2 className="h-9 w-9 text-[#F4EBDD] sm:h-11 sm:w-11" />
      </div>
    );
  }
  if (id === 'ai-explorer') {
    return (
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#C58A9A]/50 bg-gradient-to-br from-[#9C5368] to-[#421321] shadow-[0_12px_30px_rgba(156,83,104,0.45)] sm:h-24 sm:w-24">
        <BrainCircuit className="h-9 w-9 text-[#F4EBDD] sm:h-11 sm:w-11" />
      </div>
    );
  }
  if (id === 'recruiter') {
    return (
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E6D8C8]/40 bg-gradient-to-br from-[#421321] to-[#19080D] shadow-[0_12px_30px_rgba(66,19,33,0.5)] sm:h-24 sm:w-24">
        <Briefcase className="h-9 w-9 text-[#F4EBDD] sm:h-11 sm:w-11" />
      </div>
    );
  }
  if (id === 'curious-visitor') {
    return (
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#9C5368]/50 bg-gradient-to-br from-[#421321] via-[#651D32] to-[#2A0B16] shadow-[0_12px_30px_rgba(101,29,50,0.45)] sm:h-24 sm:w-24">
        <Compass className="h-9 w-9 text-[#E6D8C8] sm:h-11 sm:w-11" />
      </div>
    );
  }
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#F4EBDD]/40 bg-gradient-to-br from-[#651D32] via-[#9C5368] to-[#421321] shadow-[0_12px_30px_rgba(156,83,104,0.5)] sm:h-24 sm:w-24">
      <Sparkles className="h-9 w-9 text-[#F4EBDD] sm:h-11 sm:w-11" />
    </div>
  );
}

export function ProfileGate({ onSelectProfile }: ProfileGateProps) {
  const [manageMode, setManageMode] = useState(false);
  const [zoomingId, setZoomingId] = useState<ViewerProfileId | null>(null);

  const handlePick = (profile: ViewerProfile) => {
    setZoomingId(profile.id);
    window.setTimeout(() => {
      onSelectProfile(profile.id);
    }, 280);
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-y-auto bg-[#19080D]/95 px-4 py-10 backdrop-blur-md">
      {/* Subtle Crimson Burgundy Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, rgba(101, 29, 50, 0.32), transparent 60%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto w-full max-w-6xl text-center"
      >
        <p className="font-mono text-[11px] tracking-[0.28em] text-[#C58A9A] uppercase">
          HARSHAD KAKDE • STREAMING UNIVERSE
        </p>
        <h1 className="cinema-title-glow font-display mt-3 text-3xl font-bold text-[#F4EBDD] sm:text-5xl">
          Who&apos;s Exploring Harshad&apos;s Universe?
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#E6D8C8]/85 sm:text-base">
          Choose a viewing profile to personalize the featured rows, highlights, and journey order.
        </p>

        {/* 5 Netflix-Inspired Profile Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {VIEWER_PROFILES.map((profile, idx) => {
            const isZooming = zoomingId === profile.id;
            return (
              <motion.button
                key={profile.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={
                  isZooming
                    ? { opacity: 1, scale: 1.08 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                transition={{ delay: idx * 0.06, duration: 0.3 }}
                onClick={() => handlePick(profile)}
                className="cinema-glass group flex flex-col items-center rounded-2xl border border-[#4A2632] p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C58A9A] hover:shadow-[0_18px_45px_rgba(101,29,50,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A9A]"
              >
                <div className="transition-transform duration-300 group-hover:scale-105">
                  <ProfileAvatar id={profile.id} />
                </div>

                <h2 className="font-display mt-4 text-base font-bold text-[#F4EBDD] group-hover:text-[#C58A9A] sm:text-lg">
                  {profile.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#C58A9A]">
                  {profile.tagline}
                </p>

                {manageMode ? (
                  <p className="mt-3 border-t border-[#4A2632] pt-2.5 text-[11px] leading-relaxed text-[#E6D8C8]/85">
                    {profile.heroFocusNote}
                  </p>
                ) : (
                  <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-[#B8A59D]">
                    {profile.description}
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Manage Profiles Toggle */}
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setManageMode((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#4A2632] bg-[#2A0B16] px-5 py-2 font-mono text-xs tracking-wider text-[#E6D8C8] uppercase transition hover:border-[#9C5368] hover:bg-[#421321]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#C58A9A]" />
            <span>{manageMode ? 'Done Inspecting Profiles' : 'Manage Profiles'}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
