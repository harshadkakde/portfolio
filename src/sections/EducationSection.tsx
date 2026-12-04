import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section className="space-y-6">
      <div className="border-b border-[#2a3827] pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#74c958]">
          04 // EDUCATION
        </span>
        <h2 className="gta-title mt-1 text-3xl text-white sm:text-5xl">
          ACADEMIC <span className="text-[#f3c64f]">TIMELINE</span>
        </h2>
      </div>

      <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-0.5 before:bg-gradient-to-b before:from-[#f3c64f] before:via-[#579c43] before:to-[#243222]">
        {EDUCATION.map((edu, idx) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.09 }}
            className="gta-hud-panel relative p-6"
          >
            {/* Timeline Node */}
            <span
              className={`absolute top-7 -left-[23px] h-3.5 w-3.5 border-2 border-black ${
                idx === 0 ? 'bg-[#f3c64f]' : 'bg-[#579c43]'
              }`}
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  idx === 0
                    ? 'bg-[#f3c64f] text-black'
                    : 'border border-[#579c43]/60 bg-[#579c43]/15 text-[#74c958]'
                }`}
              >
                {edu.status}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9cb096]">
                <Calendar className="h-3.5 w-3.5 text-[#f3c64f]" />
                {edu.period}
              </span>
            </div>

            <h3 className="gta-menu-text mt-3 text-2xl text-white">
              {edu.degree}
            </h3>
            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#74c958]">
              <GraduationCap className="h-4 w-4 shrink-0" />
              <span>
                {edu.institution} • {edu.boardOrUniversity}
              </span>
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#263423] pt-3 font-mono text-xs text-[#c2d0bd]">
              <span className="text-[#f3c64f]">{edu.scoreOrDetail}</span>
              <span className="inline-flex items-center gap-1 text-[#8da187]">
                <MapPin className="h-3.5 w-3.5" />
                {edu.location}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
