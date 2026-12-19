import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SpatialPanel3DProps {
  children: ReactNode;
  tiltDirection?: 'left' | 'right' | 'center';
}

/**
 * Wraps a portfolio section as a floating futuristic 3D panel in dark space.
 * Smoothly rotates into focus on entry and recedes slightly on exit.
 */
export function SpatialPanel3D({
  children,
  tiltDirection = 'center',
}: SpatialPanel3DProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !outerRef.current || !panelRef.current) return;

    const isMobile = window.innerWidth < 768;
    const initialRotateY = isMobile
      ? 0
      : tiltDirection === 'left'
        ? -6
        : tiltDirection === 'right'
          ? 6
          : 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        {
          rotateX: isMobile ? 3 : 8,
          rotateY: initialRotateY,
          scale: isMobile ? 0.96 : 0.92,
          opacity: 0.45,
          y: isMobile ? 24 : 44,
        },
        {
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'top 90%',
            end: 'top 25%',
            scrub: 0.65,
          },
        }
      );
    }, outerRef);

    return () => ctx.revert();
  }, [tiltDirection]);

  return (
    <div ref={outerRef} style={{ perspective: 1500 }} className="relative">
      <div
        ref={panelRef}
        style={{ transformStyle: 'preserve-3d' }}
        className="will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
