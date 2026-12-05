import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EDITORIAL_EASE, SCENE_VIEWPORT, useMotionTier } from './motionVariants';

interface StaggerContainerProps {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function StaggerContainer({
  children,
  stagger = 0.08,
  delay = 0,
  immediate = false,
  className = '',
}: StaggerContainerProps) {
  const { reduced, isMobile } = useMotionTier();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const triggerProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: SCENE_VIEWPORT };

  return (
    <motion.div
      {...triggerProps}
      className={className}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: isMobile ? stagger * 0.65 : stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  mode?: 'up' | 'left' | 'right' | 'scale';
  className?: string;
}

export function StaggerItem({
  children,
  mode = 'up',
  className = '',
}: StaggerItemProps) {
  const { reduced, isMobile } = useMotionTier();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const dist = isMobile ? 14 : 26;
  const hiddenState =
    mode === 'left'
      ? { opacity: 0, x: -dist, y: 0, scale: 0.98 }
      : mode === 'right'
        ? { opacity: 0, x: dist, y: 0, scale: 0.98 }
        : mode === 'scale'
          ? { opacity: 0, scale: 0.78, y: 8, x: 0 }
          : { opacity: 0, y: dist * 0.85, x: 0, scale: 0.985 };

  return (
    <motion.div
      className={className}
      variants={{
        hidden: hiddenState,
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.56, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
