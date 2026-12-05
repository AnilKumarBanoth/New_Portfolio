import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  EDITORIAL_EASE,
  SCENE_VIEWPORT,
  SHARP_CINEMATIC_EASE,
  useMotionTier,
} from './motionVariants';

export type RevealTextVariant =
  | 'roll'
  | 'mask'
  | 'lines'
  | 'blur'
  | 'directional'
  | 'words';

export type TextDirection = 'up' | 'down' | 'left' | 'right';

interface RevealTextProps {
  children?: ReactNode;
  text?: string;
  lines?: string[];
  variant?: RevealTextVariant;
  direction?: TextDirection;
  maskAxis?: 'horizontal' | 'vertical' | 'diagonal';
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
  as?: 'div' | 'span' | 'p' | 'h1' | 'h2' | 'h3';
}

/**
 * Reusable accessible text reveal system supporting Rolling, Mask, Staggered Lines,
 * Blur-to-Clear, Directional, and Word-by-Word patterns.
 */
export function RevealText({
  children,
  text,
  lines,
  variant = 'roll',
  direction = 'up',
  maskAxis = 'horizontal',
  delay = 0,
  stagger = 0.045,
  duration = 0.65,
  immediate = false,
  className = '',
  as = 'div',
}: RevealTextProps) {
  const { reduced, isMobile, isTablet } = useMotionTier();

  if (reduced) {
    const Tag = as;
    if (lines && lines.length > 0) {
      return (
        <Tag className={className}>
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </Tag>
      );
    }
    return <Tag className={className}>{text ?? children}</Tag>;
  }

  const dist = isMobile ? 16 : isTablet ? 22 : 30;
  const triggerProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: SCENE_VIEWPORT };

  // Pattern A: Rolling text reveal upward from inside an overflow-hidden mask
  if (variant === 'roll') {
    const MotionTag = motion[as];
    return (
      <div className={`overflow-hidden ${className}`}>
        <MotionTag
          {...triggerProps}
          variants={{
            hidden: { y: '108%', opacity: 0.15 },
            visible: {
              y: '0%',
              opacity: 1,
              transition: { duration, delay, ease: SHARP_CINEMATIC_EASE },
            },
          }}
        >
          {text ?? children}
        </MotionTag>
      </div>
    );
  }

  // Pattern B: Clip-path rectangular or diagonal mask reveal
  if (variant === 'mask') {
    const hiddenClip =
      maskAxis === 'vertical'
        ? 'inset(100% 0% 0% 0%)'
        : maskAxis === 'diagonal'
          ? 'polygon(0 0, 0 0, 0 100%, 0 100%)'
          : 'inset(0% 100% 0% 0%)';
    const visibleClip =
      maskAxis === 'diagonal'
        ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
        : 'inset(0% 0% 0% 0%)';

    const MotionTag = motion[as];
    return (
      <MotionTag
        {...triggerProps}
        className={className}
        variants={{
          hidden: {
            clipPath: hiddenClip,
            opacity: 0.35,
            y: maskAxis === 'vertical' ? 12 : 0,
            x: maskAxis === 'horizontal' ? -10 : 0,
          },
          visible: {
            clipPath: visibleClip,
            opacity: 1,
            y: 0,
            x: 0,
            transition: { duration: duration + 0.1, delay, ease: EDITORIAL_EASE },
          },
        }}
      >
        {text ?? children}
      </MotionTag>
    );
  }

  // Pattern C: Staggered line-by-line roll reveal
  if (variant === 'lines' && lines && lines.length > 0) {
    const MotionTag = motion[as];
    return (
      <MotionTag
        {...triggerProps}
        className={className}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: isMobile ? stagger * 0.75 : stagger,
              delayChildren: delay,
            },
          },
        }}
      >
        {lines.map((line, idx) => (
          <span key={idx} className="block overflow-hidden">
            <motion.span
              className="block"
              variants={{
                hidden: { y: '105%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration, ease: SHARP_CINEMATIC_EASE },
                },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </MotionTag>
    );
  }

  // Pattern G: Word-by-word masked reveal keeping full accessible label
  if (variant === 'words' && (text || typeof children === 'string')) {
    const raw = text ?? (typeof children === 'string' ? children : '');
    const words = raw.split(/\s+/).filter(Boolean);
    const MotionTag = motion[as];
    return (
      <MotionTag
        {...triggerProps}
        aria-label={raw}
        className={className}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: isMobile ? 0.022 : stagger,
              delayChildren: delay,
            },
          },
        }}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="mr-[0.28em] inline-block overflow-hidden align-bottom"
          >
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '95%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.45, ease: EDITORIAL_EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </MotionTag>
    );
  }

  // Pattern D: Blur-to-clear cinematic sharpen with gentle scale
  if (variant === 'blur') {
    const MotionTag = motion[as];
    return (
      <MotionTag
        {...triggerProps}
        className={className}
        variants={{
          hidden: {
            opacity: 0,
            y: isMobile ? 12 : 18,
            scale: 0.96,
            filter: isMobile ? 'blur(0px)' : 'blur(5px)',
          },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            transition: { duration: duration + 0.08, delay, ease: EDITORIAL_EASE },
          },
        }}
      >
        {text ?? children}
      </MotionTag>
    );
  }

  // Pattern E: Directional glide reveal
  const offset =
    direction === 'left'
      ? { x: -dist, y: 0 }
      : direction === 'right'
        ? { x: dist, y: 0 }
        : direction === 'down'
          ? { x: 0, y: -dist }
          : { x: 0, y: dist };

  const MotionTag = motion[as];
  return (
    <MotionTag
      {...triggerProps}
      className={className}
      variants={{
        hidden: { opacity: 0, ...offset },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration, delay, ease: EDITORIAL_EASE },
        },
      }}
    >
      {text ?? children}
    </MotionTag>
  );
}
