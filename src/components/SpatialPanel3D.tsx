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
 * Uses GSAP ScrollTrigger to rotate & zoom each panel into focus on scroll
 * while keeping text crisp and readable.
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

    const initialRotateY =
      tiltDirection === 'left' ? -5 : tiltDirection === 'right' ? 5 : 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        {
          rotateX: 7,
          rotateY: initialRotateY,
          scale: 0.94,
          opacity: 0.45,
          y: 36,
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
            start: 'top 88%',
            end: 'top 25%',
            scrub: 0.7,
          },
        }
      );
    }, outerRef);

    return () => ctx.revert();
  }, [tiltDirection]);

  return (
    <div ref={outerRef} style={{ perspective: 1400 }} className="relative">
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
