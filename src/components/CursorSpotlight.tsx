import { useEffect, useRef } from 'react';

/**
 * Zero-re-render global cursor spotlight + top cinematic scroll-progress laser.
 * Updates DOM styles directly inside requestAnimationFrame.
 */
export function CursorSpotlight() {
  const laserRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    let rafId = 0;
    let pendingX = -500;
    let pendingY = -500;
    let needsSpotUpdate = false;

    const onMove = (e: MouseEvent) => {
      if (isCoarsePointer) return;
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!needsSpotUpdate) {
        needsSpotUpdate = true;
        rafId = requestAnimationFrame(() => {
          if (spotRef.current) {
            spotRef.current.style.background = `radial-gradient(520px circle at ${pendingX}px ${pendingY}px, rgba(156, 83, 104, 0.1), transparent 65%)`;
          }
          needsSpotUpdate = false;
        });
      }
    };

    const onScroll = () => {
      if (!laserRef.current) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      laserRef.current.style.transform = `scaleX(${ratio})`;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-white/5"
      >
        <div
          ref={laserRef}
          className="h-full origin-left bg-gradient-to-r from-[#651D32] via-[#9C5368] to-[#F4EBDD] shadow-[0_0_12px_rgba(197,138,154,0.55)]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden md:block"
      />
    </>
  );
}
