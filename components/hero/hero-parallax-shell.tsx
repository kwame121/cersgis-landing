'use client';

import { HeroContentMotion } from '@/components/hero/hero-content-motion';
import { HeroParallaxBackground } from '@/components/motion/parallax-layer';

export function HeroParallaxShell() {
  return (
    <HeroParallaxBackground>
      <HeroContentMotion />
    </HeroParallaxBackground>
  );
}