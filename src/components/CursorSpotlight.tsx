import { useEffect, useState } from 'react';

/**
 * Subtle global cursor spotlight + top cinematic scroll-progress laser.
 */
export function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, window.scrollY / max)));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      {/* Top Cinematic Scroll Laser */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-white/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#8b5cf6] via-[#e11d48] to-[#f59e0b] shadow-[0_0_12px_#e11d48]"
          style={{ transform: `scaleX(${scrollRatio})` }}
        />
      </div>

      {/* Subtle Cursor Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden transition-opacity duration-300 md:block"
        style={{
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(139, 92, 246, 0.09), transparent 65%)`,
        }}
      />
    </>
  );
}
