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
      <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-[#1D2C46] bg-gradient-to-br from-[#101E35] via-[#0B1426] to-[#060B18]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute h-28 w-28 rounded-full border border-dashed border-[#4D8DFF]/50"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4D8DFF] to-[#2563EB] shadow-[0_0_28px_rgba(77,141,255,0.4)]"
        >
          <BrainCircuit className="h-8 w-8 text-[#F2F6FC]" />
        </motion.div>
      </div>
    );
  }

  if (id === 'software') {
    return (
      <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-[#1D2C46] bg-gradient-to-br from-[#101E35] via-[#0B1426] to-[#060B18]">
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8CCBFF] to-[#4D8DFF] shadow-[0_0_28px_rgba(140,203,255,0.35)]"
        >
          <Code2 className="h-8 w-8 text-[#060B18]" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-[#1D2C46] bg-gradient-to-br from-[#101E35] via-[#0B1426] to-[#060B18]">
      <motion.div
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#8CCBFF] shadow-[0_0_28px_rgba(77,141,255,0.38)]"
      >
        <Sparkles className="h-8 w-8 text-[#F2F6FC]" />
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
        <span className="font-mono text-xs tracking-[0.25em] text-[#4D8DFF] uppercase">
          02 // NETFLIX-INSPIRED PROFILES
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-[#F2F6FC] sm:text-5xl">
          Choose Your Experience
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#9EACC3] sm:text-base">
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
                <div className="group relative h-full rounded-2xl p-[1px] transition-all duration-300 hover:bg-gradient-to-br hover:from-[#4D8DFF] hover:to-[#8CCBFF]">
                  <button
                    type="button"
                    onClick={() => handleCardClick(item)}
                    className="cinema-glass flex h-full w-full flex-col justify-between rounded-2xl p-5 text-left transition-all duration-300"
                  >
                    <div>
                      <ProfileArtwork id={item.id} />

                      <div className="mt-5 flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-[#8CCBFF]">
                          {item.badge}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#4D8DFF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2F6FC]" />
                      </div>

                      <h3 className="font-display mt-2 text-xl font-bold text-[#F2F6FC] group-hover:text-[#8CCBFF] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#8CCBFF]/90">
                        {item.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#9EACC3]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-[#1D2C46] pt-3 font-mono text-xs text-[#4D8DFF] group-hover:text-[#8CCBFF]">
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
