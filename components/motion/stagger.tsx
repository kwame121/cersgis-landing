'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

import { EASE_OUT, MOTION, revealHidden, revealVisible } from '@/components/motion/tokens';

type StaggerContainerProps = {
  children: ReactNode;
  className?: string;
  as?: 'motion.div' | 'motion.ul';
};

export function StaggerContainer({ children, className, as = 'motion.div' }: StaggerContainerProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const Component = as === 'motion.ul' ? motion.ul : motion.div;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION.viewport}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: MOTION.stagger },
        },
      }}
    >
      {children}
    </Component>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
};

const itemByTag = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
} as const;

export function StaggerItem({ children, className, as = 'div' }: StaggerItemProps) {
  const reduceMotion = useReducedMotion();
  const Component = itemByTag[as];

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      className={className}
      variants={{
        hidden: revealHidden,
        visible: {
          ...revealVisible,
          transition: { duration: MOTION.duration.reveal, ease: EASE_OUT },
        },
      }}
    >
      {children}
    </Component>
  );
}