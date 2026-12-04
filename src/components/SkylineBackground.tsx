import { useEffect, useState } from 'react';

/**
 * Original GTA San Andreas-inspired sunset, palm silhouettes, and Grove Street
 * atmospheric backdrop. Built with pure SVG/CSS—no copyrighted assets.
 */
export function SkylineBackground() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      setOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Sunset / Grove Street Atmospheric Glow */}
      <div
        className="absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full opacity-25 blur-3xl transition-transform duration-300"
        style={{
          background: 'radial-gradient(circle, #f3c64f 0%, #e47d2a 45%, transparent 72%)',
          transform: `translate3d(${offset.x * -0.6}px, ${offset.y * -0.6}px, 0)`,
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[-10%] h-[480px] w-[480px] rounded-full opacity-20 blur-3xl transition-transform duration-300"
        style={{
          background: 'radial-gradient(circle, #579c43 0%, #2f5923 50%, transparent 75%)',
          transform: `translate3d(${offset.x * 0.5}px, ${offset.y * 0.5}px, 0)`,
        }}
      />

      {/* Original West Coast Palm & Skyline Silhouette */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-44 w-full opacity-35 sm:h-60"
        style={{
          transform: `translate3d(${offset.x * 0.3}px, 0, 0)`,
        }}
      >
        <path
          fill="#0d140d"
          d="M0,256L60,256L60,210L110,210L110,245L170,245L170,175L230,175L230,240L300,240L300,195L360,195L360,250L450,250L450,160L520,160L520,235L610,235L610,205L680,205L680,255L770,255L770,185L845,185L845,245L940,245L940,170L1010,170L1010,240L1100,240L1100,200L1175,200L1175,250L1260,250L1260,180L1340,180L1340,250L1440,250L1440,320L0,320Z"
        />
        {/* Stylized Palm Tree Silhouettes */}
        <g fill="#121d12">
          <path d="M135,250 Q142,190 152,140 L158,140 Q149,190 143,250 Z" />
          <path d="M153,142 Q120,125 98,145 Q128,142 153,142 Z" />
          <path d="M155,142 Q185,122 208,142 Q180,140 155,142 Z" />
          <path d="M154,140 Q142,108 164,102 Q160,122 154,140 Z" />

          <path d="M1290,250 Q1296,195 1304,150 L1310,150 Q1302,195 1297,250 Z" />
          <path d="M1305,152 Q1272,136 1252,155 Q1280,151 1305,152 Z" />
          <path d="M1307,152 Q1336,134 1358,154 Q1330,150 1307,152 Z" />
        </g>
      </svg>

      {/* Subtle Scanlines */}
      <div className="gta-scanlines absolute inset-0 opacity-35" />
    </div>
  );
}
