'use client';

import { useReducedMotion } from 'motion/react';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';

import { HERO_SLIDES } from '@/components/hero/hero-slides';

const SLIDE_INTERVAL_MS = 5000;
const CROSSFADE_MS = 1200;
const ZOOM_DURATION_S = SLIDE_INTERVAL_MS / 1000;

type HeroSlideshowProps = {
  className?: string;
};

export function HeroSlideshow({ className = '' }: HeroSlideshowProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    for (const slide of HERO_SLIDES) {
      const img = new window.Image();
      img.src = slide.src;
    }
  }, []);

  useEffect(() => {
    if (reduceMotion || HERO_SLIDES.length <= 1) {
      return;
    }

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [reduceMotion]);

  if (reduceMotion) {
    const first = HERO_SLIDES[0];
    return (
      <div className={`relative h-full w-full bg-neutral-950 ${className}`}>
        <Image
          src={first.src}
          alt={first.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-x-clip overflow-y-hidden bg-neutral-950 ${className}`}>
      {HERO_SLIDES.map((item, i) => {
        const active = i === index;
        return (
          <div
            key={item.src}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity ease-out ${active ? 'z-[2] opacity-100' : 'z-[1] opacity-0'}`}
            style={{ transitionDuration: `${CROSSFADE_MS}ms` }}
          >
            {active ? (
              <div
                key={`zoom-${index}`}
                className="hero-slide-ken-burns absolute inset-0 transform-gpu backface-hidden md:-inset-[1%]"
                style={{ '--hero-zoom-duration': `${ZOOM_DURATION_S}s` } as CSSProperties}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  priority={i <= 1}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            ) : (
              <div className="absolute inset-0 scale-[1.02] transform-gpu backface-hidden md:-inset-[12%] md:scale-[1.08]">
                <Image src={item.src} alt="" fill sizes="100vw" className="object-cover object-center" aria-hidden />
              </div>
            )}
          </div>
        );
      })}
      <div
        className="pointer-events-none absolute bottom-6 right-6 z-10 flex gap-2 md:bottom-8 md:right-8"
        aria-hidden
      >
        {HERO_SLIDES.map((_, i) => (
          <span
            key={HERO_SLIDES[i].src}
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              i === index ? 'bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}