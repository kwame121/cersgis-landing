'use client';

import { motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';

import { EASE_OUT, MOTION } from '@/components/motion/tokens';

type CountUpStatProps = {
  value: string;
  label: string;
};

function parseStatValue(raw: string): { numeric: number; prefix: string; suffix: string } | null {
  const match = raw.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);
  if (!match) {
    return null;
  }
  const numeric = Number.parseInt(match[2].replace(/,/g, ''), 10);
  if (Number.isNaN(numeric)) {
    return null;
  }
  return { numeric, prefix: match[1], suffix: match[3] };
}

function formatWithCommas(n: number, template: string): string {
  const hadComma = template.includes(',');
  return hadComma ? n.toLocaleString('en-US') : String(n);
}

function formatStatValue(parsed: { numeric: number; prefix: string; suffix: string }, template: string) {
  return `${parsed.prefix}${formatWithCommas(parsed.numeric, template)}${parsed.suffix}`;
}

export function CountUpStatRow({ value, label }: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const parsed = useMemo(() => parseStatValue(value), [value]);
  const [display, setDisplay] = useState(value);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!inView || reduceMotion) {
      return;
    }
    if (!parsed) {
      setDisplay(value);
      return;
    }
    if (animatedRef.current) {
      return;
    }
    animatedRef.current = true;

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const current = Math.round(parsed.numeric * eased);
      setDisplay(`${parsed.prefix}${formatWithCommas(current, value)}${parsed.suffix}`);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(formatStatValue(parsed, value));
      }
    };

    setDisplay(`${parsed.prefix}${formatWithCommas(0, value)}${parsed.suffix}`);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value, parsed]);

  return (
    <motion.div
      ref={ref}
      className="flex flex-col gap-4 border-b border-neutral-200 py-8 sm:flex-row sm:items-center sm:justify-between md:py-11"
      initial={{ opacity: 0, y: MOTION.y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION.viewport}
      transition={{ duration: MOTION.duration.reveal, ease: EASE_OUT }}
    >
      <div className="text-6xl font-medium tracking-[-.05em] md:text-9xl">{display}</div>
      <div className="text-base text-neutral-700 md:text-xl">{label}</div>
    </motion.div>
  );
}