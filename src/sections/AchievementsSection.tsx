import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export function AchievementsSection() {
  return (
    <section className="space-y-6">
      <div className="border-b border-[#2a3827] pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#74c958]">
          05 // ACHIEVEMENTS
        </span>
        <h2 className="gta-title mt-1 text-3xl text-white sm:text-5xl">
          CERTIFICATIONS &amp; <span className="text-[#f3c64f]">BADGES</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="gta-hud-panel flex flex-col justify-between p-5 transition hover:border-[#f3c64f]"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 border border-[#579c43]/60 bg-[#579c43]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#74c958]">
                  <ShieldCheck className="h-3 w-3" />
                  {cert.badge}
                </span>
                <span className="font-mono text-[10px] uppercase text-[#f3c64f]">
                  {cert.category}
                </span>
              </div>

              <h3 className="gta-menu-text text-xl leading-snug text-white">
                {cert.title}
              </h3>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-[#263423] pt-3 font-mono text-xs text-[#a8b8a3]">
              <Award className="h-4 w-4 text-[#f3c64f]" />
              <span>Issued by {cert.issuer}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
