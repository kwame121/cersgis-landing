'use client';

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';

import { EASE_OUT, MOTION, revealHidden, revealVisible } from '@/components/motion/tokens';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  as?: 'div' | 'section' | 'article' | 'li' | 'h2' | 'h3' | 'p';
} & Pick<HTMLMotionProps<'div'>, 'id'>;

function hiddenForDirection(direction: RevealProps['direction']) {
  if (direction === 'left') return { opacity: 0, x: -MOTION.x };
  if (direction === 'right') return { opacity: 0, x: MOTION.x };
  if (direction === 'none') return { opacity: 0 };
  return revealHidden;
}

function visibleForDirection(direction: RevealProps['direction']) {
  if (direction === 'left' || direction === 'right') return { opacity: 1, x: 0 };
  if (direction === 'none') return { opacity: 1 };
  return revealVisible;
}

const motionByTag = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
} as const;

export function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  as = 'div',
  id,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motionByTag[as];

  if (reduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} id={id}>
        {children}
      </Tag>
    );
  }

  return (
    <Component
      id={id}
      className={className}
      initial={hiddenForDirection(direction)}
      whileInView={visibleForDirection(direction)}
      viewport={MOTION.viewport}
      transition={{ duration: MOTION.duration.reveal, ease: EASE_OUT, delay }}
    >
      {children}
    </Component>
  );
}