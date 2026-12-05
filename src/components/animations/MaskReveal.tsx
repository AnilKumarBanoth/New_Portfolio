import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  SCENE_VIEWPORT,
  SHARP_CINEMATIC_EASE,
  useMotionTier,
} from './motionVariants';

interface MaskRevealProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'center' | 'bottom';
  delay?: number;
  withLightGlint?: boolean;
  className?: string;
}

/**
 * Smooth expanding clip-path reveal with optional subtle daylight glint sweep
 * for featured project visuals and editorial panels.
 */
export function MaskReveal({
  children,
  direction = 'center',
  delay = 0.08,
  withLightGlint = true,
  className = '',
}: MaskRevealProps) {
  const { reduced, isMobile } = useMotionTier();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const hiddenClip =
    direction === 'left'
      ? 'inset(0% 100% 0% 0% round 16px)'
      : direction === 'right'
        ? 'inset(0% 0% 0% 100% round 16px)'
        : direction === 'bottom'
          ? 'inset(100% 0% 0% 0% round 16px)'
          : 'inset(8% 12% 8% 12% round 16px)';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={SCENE_VIEWPORT}
      className={`relative overflow-hidden ${className}`}
      variants={{
        hidden: {
          clipPath: hiddenClip,
          opacity: 0.45,
          scale: 0.96,
        },
        visible: {
          clipPath: 'inset(0% 0% 0% 0% round 16px)',
          opacity: 1,
          scale: 1,
          transition: { duration: 0.72, delay, ease: SHARP_CINEMATIC_EASE },
        },
      }}
    >
      {children}

      {withLightGlint && !isMobile && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          variants={{
            hidden: { x: '-100%', opacity: 0 },
            visible: {
              x: '420%',
              opacity: [0, 0.75, 0],
              transition: { duration: 0.95, delay: delay + 0.18, ease: 'easeOut' },
            },
          }}
        />
      )}
    </motion.div>
  );
}
