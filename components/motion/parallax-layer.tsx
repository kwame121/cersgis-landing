'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

import { HeroSlideshow } from '@/components/hero/hero-slideshow';
import type { ReactNode } from 'react';

type HeroParallaxBackgroundProps = {
  children: ReactNode;
  sectionId?: string;
};

export function HeroParallaxBackground({ children, sectionId = 'home' }: HeroParallaxBackgroundProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.85], [0.25, 0.55]);

  return (
    <section
      ref={ref}
      id={sectionId}
      className="hero relative isolate min-h-[680px] overflow-hidden text-white"
    >
      {reduceMotion ? (
        <>
          <div className="absolute inset-0 z-0">
            <HeroSlideshow />
          </div>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-black/25" />
        </>
      ) : (
        <>
          <motion.div
            className="absolute inset-0 z-0 transform-gpu backface-hidden md:-inset-[8%]"
            style={{ y }}
          >
            <HeroSlideshow className="h-full w-full" />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute inset-0 z-[1] bg-black"
            style={{ opacity: overlayOpacity }}
          />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
}