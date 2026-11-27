'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';

import { EASE_OUT, MOTION } from '@/components/motion/tokens';

export function HeroContentMotion() {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className="page-width relative flex min-h-[680px] flex-col justify-end pb-16 pt-36 md:min-h-[800px] md:pb-20 lg:min-h-screen">
        <div className="max-w-[940px]">
          <p className="mb-28 max-w-[350px] text-lg font-semibold leading-snug sm:max-w-[400px] md:mb-12 font-mono">
            Center for Remote Sensing and Geographic Information Services
          </p>
          <h1 className="max-w-[850px] text-[clamp(3.25rem,6vw,7.5rem)] font-semibold leading-[.98] tracking-[-.055em]">
            Intelligence for a sustainable future
          </h1>
        </div>
        <div className="mt-12 flex flex-col gap-6 border-t border-white/60 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-[600px] text-sm leading-relaxed md:text-base">
            Leveraging high-cadence satellite surveillance to protect Ghana&apos;s ecosystems and power national
            decision-making.
          </p>
          <Link href="/about" className="outline-link outline-link-light shrink-0">
            Learn More
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-width relative flex min-h-[680px] flex-col justify-end pb-16 pt-36 md:min-h-[800px] md:pb-20 lg:min-h-screen">
      <div className="max-w-[940px]">
        <p className="mb-28 max-w-[350px] text-lg font-medium leading-snug sm:max-w-[400px] md:mb-12">
          Center for Remote Sensing and Geographic Information Services
        </p>
        <h1 className="max-w-[850px] text-[clamp(3.25rem,6vw,7.5rem)] font-semibold leading-[.98] tracking-[-.055em]">
          Intelligence for a sustainable future
        </h1>
      </div>
      <motion.div
        className="mt-12 flex flex-col gap-6 border-t border-white/60 pt-6 sm:flex-row sm:items-end sm:justify-between"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.hero, ease: EASE_OUT, delay: 0.12 }}
      >
        <p className="max-w-[600px] text-sm leading-relaxed md:text-base">
          Leveraging high-cadence satellite surveillance to protect Ghana&apos;s ecosystems and power national
          decision-making.
        </p>
        <Link href="/about" className="outline-link outline-link-light shrink-0">
          Learn More
        </Link>
      </motion.div>
    </div>
  );
}