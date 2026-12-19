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
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const initialRotateY = isMobile
      ? 0
      : isTablet
        ? tiltDirection === 'left'
          ? -3.5
          : tiltDirection === 'right'
            ? 3.5
            : 0
        : tiltDirection === 'left'
          ? -6
          : tiltDirection === 'right'
            ? 6
            : 0;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outerRef.current,
          start: 'top 92%',
          end: 'bottom 8%',
          scrub: 0.7,
        },
      });

      tl.fromTo(
        panelRef.current,
        {
          rotateX: isMobile ? 5 : 9,
          rotateY: initialRotateY,
          scale: isMobile ? 0.94 : 0.91,
          opacity: 0.45,
          y: isMobile ? 28 : 48,
        },
        {
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: 'power2.out',
        }
      )
        .to(panelRef.current, {
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: 'none',
        })
        .to(panelRef.current, {
          rotateX: isMobile ? -2 : -6,
          rotateY: -initialRotateY * 0.6,
          scale: isMobile ? 0.97 : 0.94,
          opacity: 0.55,
          y: isMobile ? -12 : -26,
          duration: 0.3,
          ease: 'power2.in',
        });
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
