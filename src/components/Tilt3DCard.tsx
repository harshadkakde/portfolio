import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Interactive 3D perspective tilt card powered by Framer Motion springs.
 * Supports desktop mouse hover as well as touch/pointer interaction on Android & tablets.
 */
export function Tilt3DCard({
  children,
  className = '',
  intensity = 10,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tiltEnabled, setTiltEnabled] = useState(true);
  const [effectiveIntensity, setEffectiveIntensity] = useState(intensity);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced) {
      setTiltEnabled(false);
    } else if (coarse) {
      setEffectiveIntensity(Math.max(4, Math.round(intensity * 0.65)));
    } else {
      setEffectiveIntensity(intensity);
    }
  }, [intensity]);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [effectiveIntensity, -effectiveIntensity]),
    {
      stiffness: 220,
      damping: 22,
    }
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-effectiveIntensity, effectiveIntensity]),
    {
      stiffness: 220,
      damping: 22,
    }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.min(0.5, Math.max(-0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const y = Math.min(0.5, Math.max(-0.5, (e.clientY - rect.top) / rect.height - 0.5));
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerReset = () => {
    if (!tiltEnabled) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerReset}
        onPointerCancel={handlePointerReset}
        style={
          tiltEnabled
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className={`h-full transition-shadow duration-300 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
