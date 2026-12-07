import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum rotation angle in degrees (keep subtle: 2.5 - 5 deg for architectural elegance) */
  maxTilt?: number;
  /** Subtle champagne-gold specular sheen tracking pointer position */
  glare?: boolean;
}

/**
 * Tactile, GPU-composited 3D perspective tilt wrapper.
 * Automatically disables motion when prefers-reduced-motion is active or on coarse touch pointers.
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 4,
  glare = true,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [interactive, setInteractive] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    setInteractive(!reducedMotion && !coarsePointer);
  }, []);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      const clampedX = Math.max(0, Math.min(1, relX));
      const clampedY = Math.max(0, Math.min(1, relY));

      const rotateY = (clampedX - 0.5) * 2 * maxTilt;
      const rotateX = (0.5 - clampedY) * 2 * maxTilt;

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = requestAnimationFrame(() => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = `perspective(1050px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
        cardRef.current.style.setProperty('--tilt-glare-x', `${(clampedX * 100).toFixed(1)}%`);
        cardRef.current.style.setProperty('--tilt-glare-y', `${(clampedY * 100).toFixed(1)}%`);
      });
    },
    [interactive, maxTilt],
  );

  const handlePointerEnter = useCallback(() => {
    if (!interactive) return;
    setHovered(true);
  }, [interactive]);

  const handlePointerLeave = useCallback(() => {
    if (!interactive) return;
    setHovered(false);
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1050px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
  }, [interactive]);

  return (
    <div
      ref={cardRef}
      onPointerMove={interactive ? handlePointerMove : undefined}
      onPointerEnter={interactive ? handlePointerEnter : undefined}
      onPointerLeave={interactive ? handlePointerLeave : undefined}
      className={`relative will-change-transform transition-[transform,box-shadow] duration-300 ease-out ${
        hovered ? 'shadow-[0_22px_45px_-18px_rgba(20,83,45,0.22)]' : ''
      } ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
      {interactive && glare && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle 340px at var(--tilt-glare-x, 50%) var(--tilt-glare-y, 50%), rgba(198,161,91,0.14), rgba(255,255,255,0.06) 40%, transparent 72%)',
          }}
        />
      )}
    </div>
  );
}
