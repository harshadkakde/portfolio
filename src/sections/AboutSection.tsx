import { motion } from 'framer-motion';
import { MapPin, Mail, GraduationCap, CheckCircle2, Github, Linkedin } from 'lucide-react';
import { PROFILE, SKILL_STATS } from '../data/portfolioData';

export function AboutSection() {
  const strengths = SKILL_STATS.filter((s) => s.category === 'Core Strengths');

  return (
    <section className="space-y-6">
      <div className="border-b border-[#2a3827] pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#74c958]">
          01 // PLAYER PROFILE
        </span>
        <h2 className="gta-title mt-1 text-3xl text-white sm:text-5xl">
          ABOUT <span className="text-[#f3c64f]">HARSHAD KAKDE</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Photo & Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="gta-hud-panel flex flex-col items-center p-6 text-center lg:col-span-4"
        >
          <div className="overflow-hidden border-2 border-[#f3c64f] bg-[#141c14] shadow-[0_0_24px_rgba(87,156,67,0.25)]">
            <img
              src={PROFILE.passportPhoto}
              alt="Harshad Kakde portrait"
              className="h-64 w-52 object-cover object-top"
            />
          </div>

          <h3 className="gta-title mt-4 text-2xl text-white">{PROFILE.name}</h3>
          <p className="font-mono text-xs uppercase tracking-wider text-[#74c958]">
            {PROFILE.role}
          </p>

          <div className="mt-5 w-full space-y-2.5 border-t border-[#263423] pt-4 text-left font-mono text-xs text-[#b8c6b4]">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#f3c64f]" />
              <span>{PROFILE.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 shrink-0 text-[#74c958]" />
              <span>{PROFILE.currentYear}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#74c958]" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="truncate hover:text-[#f3c64f]"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="mt-5 flex w-full gap-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 border border-[#579c43] bg-[#579c43]/15 py-2 font-mono text-xs font-semibold text-[#74c958] transition hover:bg-[#579c43] hover:text-black"
            >
              <Github className="h-3.5 w-3.5" />
              GITHUB
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 border border-[#f3c64f]/70 bg-[#f3c64f]/10 py-2 font-mono text-xs font-semibold text-[#f3c64f] transition hover:bg-[#f3c64f] hover:text-black"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LINKEDIN
            </a>
          </div>
        </motion.div>

        {/* Bio, Objective, Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="space-y-6 lg:col-span-8"
        >
          <div className="gta-hud-panel p-6">
            <h3 className="gta-menu-text mb-3 text-xl text-[#f3c64f]">
              CAREER OBJECTIVE
            </h3>
            <p className="text-base leading-relaxed text-[#d4dfd0]">
              {PROFILE.objective}
            </p>
          </div>

          <div className="gta-hud-panel p-6">
            <h3 className="gta-menu-text mb-4 text-xl text-[#74c958]">
              CORE PLAYER STRENGTHS
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {strengths.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between border border-[#283825] bg-[#0b100b] px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#74c958]" />
                    <span className="font-medium text-white">{item.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#f3c64f]">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="gta-hud-panel p-6">
            <h3 className="gta-menu-text mb-3 text-xl text-[#f3c64f]">
              FOCUS SECTORS
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {['Artificial Intelligence (AI)', 'Machine Learning', 'Web Development', 'Cloud Computing'].map(
                (area) => (
                  <span
                    key={area}
                    className="border border-[#579c43]/60 bg-[#579c43]/15 px-3.5 py-1.5 font-mono text-xs text-[#9be882]"
                  >
                    {area}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
