import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Editorial cubic-bezier easing used across all portfolio motion scenes. */
export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SHARP_CINEMATIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface MotionTier {
  reduced: boolean;
  isMobile: boolean;
  isTablet: boolean;
}

function readViewportTier(): { isMobile: boolean; isTablet: boolean } {
  if (typeof window === 'undefined') {
    return { isMobile: false, isTablet: false };
  }
  const w = window.innerWidth;
  return {
    isMobile: w < 768,
    isTablet: w >= 768 && w < 1024,
  };
}

/**
 * Tracks prefers-reduced-motion, recruiter mode, and responsive viewport tier
 * synchronously on mount so mobile/tablet viewports never flash desktop motion variants.
 */
export function useMotionTier(): MotionTier {
  const prefersReduced = useReducedMotion();
  const [tier, setTier] = useState<{ isMobile: boolean; isTablet: boolean }>(readViewportTier);

  useEffect(() => {
    const update = () => {
      const next = readViewportTier();
      setTier((prev) =>
        prev.isMobile === next.isMobile && prev.isTablet === next.isTablet ? prev : next,
      );
    };
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  const isRecruiterCalm =
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-recruiter') === 'true';

  return {
    reduced: Boolean(prefersReduced || isRecruiterCalm),
    isMobile: tier.isMobile,
    isTablet: tier.isTablet,
  };
}

/** Shared viewport config: low numeric threshold triggers reliably even on tall mobile blocks & replays cleanly. */
export const SCENE_VIEWPORT = {
  once: false,
  amount: 0.01 as const,
};

export const TIGHT_VIEWPORT = {
  once: false,
  amount: 0.12 as const,
};
