import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { SCENE_VIEWPORT, useMotionTier } from './motionVariants';

interface LightSweepProps {
  children: ReactNode;
  tone?: 'gold' | 'cyan' | 'ivory';
  delay?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Pattern F: Subtle non-strobe highlight beam that glides once across headings
 * or key callout cards on reveal.
 */
export function LightSweep({
  children,
  tone = 'gold',
  delay = 0.25,
  immediate = false,
  className = '',
}: LightSweepProps) {
  const { reduced, isMobile } = useMotionTier();

  if (reduced || isMobile) {
    return <span className={`relative inline-block ${className}`}>{children}</span>;
  }

  const beamGradient =
    tone === 'cyan'
      ? 'from-transparent via-[#A8C5C7]/45 to-transparent'
      : tone === 'ivory'
        ? 'from-transparent via-white/50 to-transparent'
        : 'from-transparent via-[#EBC89B]/45 to-transparent';

  const triggerProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: SCENE_VIEWPORT };

  return (
    <span className={`relative inline-block overflow-hidden ${className}`}>
      <span className="relative z-10">{children}</span>
      <motion.span
        aria-hidden="true"
        {...triggerProps}
        className={`pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/2 -skew-x-12 bg-gradient-to-r ${beamGradient}`}
        variants={{
          hidden: { x: '-120%', opacity: 0 },
          visible: {
            x: '420%',
            opacity: [0, 0.9, 0],
            transition: { duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      />
    </span>
  );
}
