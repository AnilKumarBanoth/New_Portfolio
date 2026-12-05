import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  EDITORIAL_EASE,
  SCENE_VIEWPORT,
  SHARP_CINEMATIC_EASE,
  useMotionTier,
} from './motionVariants';

export type SceneStyle =
  | 'diagonal-wipe'
  | 'horizon-curtain'
  | 'editorial-page'
  | 'scale-depth';

interface SectionRevealProps {
  children: ReactNode;
  scene?: SceneStyle;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Distinct scene wrapper giving each portfolio section its own entrance choreography.
 */
export function SectionReveal({
  children,
  scene = 'scale-depth',
  delay = 0,
  immediate = false,
  className = '',
}: SectionRevealProps) {
  const { reduced, isMobile } = useMotionTier();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const triggerProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: SCENE_VIEWPORT };

  if (scene === 'diagonal-wipe') {
    return (
      <motion.div
        {...triggerProps}
        className={className}
        variants={{
          hidden: {
            opacity: 0.25,
            clipPath: isMobile
              ? 'inset(6% 0% 0% 0% round 20px)'
              : 'polygon(0 0, 100% 0, 88% 0, 0 0)',
            y: isMobile ? 16 : 24,
          },
          visible: {
            opacity: 1,
            clipPath: isMobile
              ? 'inset(0% 0% 0% 0% round 20px)'
              : 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            y: 0,
            transition: { duration: 0.72, delay, ease: SHARP_CINEMATIC_EASE },
          },
        }}
      >
        {children}
      </motion.div>
    );
  }

  if (scene === 'horizon-curtain') {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <motion.div
          {...triggerProps}
          variants={{
            hidden: { opacity: 0, y: isMobile ? 16 : 28 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, delay: delay + 0.08, ease: EDITORIAL_EASE },
            },
          }}
        >
          {children}
        </motion.div>
        {/* Subtle dark slate veil that sweeps off smoothly, never flashing */}
        <motion.div
          aria-hidden="true"
          {...triggerProps}
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-[#132920]/35 via-[#1B3B2F]/20 to-transparent"
          variants={{
            hidden: { opacity: 0.9, y: '0%' },
            visible: {
              opacity: 0,
              y: '-100%',
              transition: { duration: 0.78, delay, ease: SHARP_CINEMATIC_EASE },
            },
          }}
        />
      </div>
    );
  }

  if (scene === 'editorial-page') {
    return (
      <motion.div
        {...triggerProps}
        className={className}
        style={{ transformPerspective: 1100 }}
        variants={{
          hidden: {
            opacity: 0,
            y: isMobile ? 18 : 26,
            rotateX: isMobile ? 0 : 7,
            scale: 0.97,
          },
          visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            transition: { duration: 0.74, delay, ease: EDITORIAL_EASE },
          },
        }}
      >
        {children}
      </motion.div>
    );
  }

  // Default: scale-depth
  return (
    <motion.div
      {...triggerProps}
      className={className}
      variants={{
        hidden: { opacity: 0, scale: 0.965, y: isMobile ? 16 : 24 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 0.68, delay, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
