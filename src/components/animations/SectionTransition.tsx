import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMotionTier } from './motionVariants';

export type TransitionVariant =
  | 'light-beam'
  | 'dark-to-light'
  | 'horizon-wave'
  | 'twilight-depth';

interface SectionTransitionProps {
  variant?: TransitionVariant;
  label?: string;
}

/**
 * Scroll-linked connector between neighboring portfolio scenes.
 * Purely transform/opacity driven; reverses naturally when scrolling upward.
 */
export function SectionTransition({ variant = 'light-beam', label }: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced, isMobile } = useMotionTier();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const beamX = useTransform(scrollYProgress, [0, 1], ['-35%', '125%']);
  const darkOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [0.55, 0.18, 0]);
  const twilightOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [0, 0.32, 0.48]);
  const parallaxY = useTransform(scrollYProgress, [0, 1], isMobile ? [-4, 4] : [-14, 14]);

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="mx-auto my-2 h-px max-w-6xl bg-gradient-to-r from-transparent via-[#244B3C]/20 to-transparent"
      />
    );
  }

  if (variant === 'dark-to-light') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative h-14 overflow-hidden sm:h-16"
      >
        <motion.div
          style={{ opacity: darkOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[#132920]/40 via-[#1D352B]/20 to-transparent"
        />
        <motion.div
          style={{ x: beamX }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#DDE8D9]/45 to-transparent"
        />
        {label && (
          <motion.div
            style={{ y: parallaxY }}
            className="relative z-10 flex h-full items-center justify-center font-mono text-[0.78rem] uppercase tracking-[0.22em] text-[#4E5E55]/75"
          >
            {label}
          </motion.div>
        )}
      </div>
    );
  }

  if (variant === 'horizon-wave') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative h-12 overflow-hidden sm:h-14"
      >
        <motion.div
          style={{ y: parallaxY }}
          className="mx-auto flex h-full max-w-7xl items-center px-6"
        >
          <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#244B3C]/10">
            <motion.div
              style={{ x: beamX }}
              className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#244B3C]/55 to-[#C57C56]/55"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  if (variant === 'twilight-depth') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="relative h-16 overflow-hidden"
      >
        <motion.div
          style={{ opacity: twilightOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-[#12263A]/35 to-[#0D1E2E]/50"
        />
        <motion.div
          style={{ x: beamX }}
          className="absolute top-1/2 h-px w-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#A8C5C7]/60 to-transparent"
        />
      </div>
    );
  }

  // Default: narrow light-beam divider
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative mx-auto h-10 max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      <div className="relative top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-[#244B3C]/18 to-transparent">
        <motion.div
          style={{ x: beamX }}
          className="h-[2px] w-1/4 -translate-y-[0.5px] bg-gradient-to-r from-transparent via-[#C57C56]/65 to-transparent"
        />
      </div>
    </div>
  );
}
