import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Sparkles, ArrowUpRight } from 'lucide-react';
import { NETFLIX_PROFILES, ProfileCardItem, UniverseSection } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface ProfilesSectionProps {
  onSelectProfile: (target: UniverseSection) => void;
}

function ProfileArtwork({ id }: { id: ProfileCardItem['id'] }) {
  if (id === 'aiml') {
    return (
      <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#2e0b22] via-[#1c0a2e] to-[#090412]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute h-28 w-28 rounded-full border border-dashed border-[#f43f5e]/45"
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e11d48] to-[#8b5cf6] shadow-[0_0_30px_rgba(225,29,72,0.5)]"
        >
          <BrainCircuit className="h-8 w-8 text-white" />
        </motion.div>
      </div>
    );
  }

  if (id === 'software') {
    return (
      <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#140e36] via-[#100926] to-[#070412]">
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] shadow-[0_0_30px_rgba(139,92,246,0.5)]"
        >
          <Code2 className="h-8 w-8 text-white" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#2a1507] via-[#220a1f] to-[#090412]">
      <motion.div
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f59e0b] to-[#e11d48] shadow-[0_0_30px_rgba(245,158,11,0.45)]"
      >
        <Sparkles className="h-8 w-8 text-white" />
      </motion.div>
    </div>
  );
}

export function ProfilesSection({ onSelectProfile }: ProfilesSectionProps) {
  const [zoomingId, setZoomingId] = useState<string | null>(null);

  const handleCardClick = (item: ProfileCardItem) => {
    setZoomingId(item.id);
    setTimeout(() => {
      onSelectProfile(item.targetSection);
      setZoomingId(null);
    }, 280);
  };

  return (
    <section
      id="profiles"
      aria-label="Netflix-Inspired Profile Selection"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mb-12 text-center"
      >
        <span className="font-mono text-xs tracking-[0.25em] text-[#f43f5e] uppercase">
          02 // NETFLIX-INSPIRED PROFILES
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-5xl">
          Choose Your Experience
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#c4b5fd]/80 sm:text-base">
          Select a profile to zoom directly into that dimension of my developer universe.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {NETFLIX_PROFILES.map((item, idx) => {
          const isZooming = zoomingId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              animate={isZooming ? { scale: 1.07, opacity: 0.8 } : { scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.08, duration: 0.35 }}
            >
              <Tilt3DCard intensity={12}>
                <div className="group relative h-full rounded-2xl p-[1px] transition-all duration-300 hover:bg-gradient-to-br hover:from-[#e11d48] hover:via-[#8b5cf6] hover:to-[#f59e0b]">
                  <button
                    type="button"
                    onClick={() => handleCardClick(item)}
                    className="cinema-glass flex h-full w-full flex-col justify-between rounded-2xl p-5 text-left transition-all duration-300"
                  >
                    <div>
                      <ProfileArtwork id={item.id} />

                      <div className="mt-5 flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-[#f59e0b]">
                          {item.badge}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#a855f7] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </div>

                      <h3 className="font-display mt-2 text-xl font-bold text-white group-hover:text-[#f43f5e] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#c4b5fd]">
                        {item.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#d4cde8]/85">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-3 font-mono text-xs text-[#f43f5e]">
                      <span>ENTER PROFILE</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </button>
                </div>
              </Tilt3DCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
