'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

import { isExternalLink } from '@/lib/legacy/urls';

interface ProjectCardProps {
  title: string;
  subtitle: string;
  period: string;
  image: string;
  href?: string;
  external?: boolean;
}

export function ProjectCard({
  title,
  subtitle,
  period,
  image,
  href,
  external = false,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const openExternal = Boolean(href && (external || isExternalLink(href)));

  const inner = (
    <article className="relative isolate min-h-[360px] overflow-hidden bg-neutral-800 text-white md:min-h-[480px] lg:min-h-[590px]">
      <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/15 via-transparent to-black/70" />
      <div className="flex h-full min-h-[360px] flex-col justify-between p-7 md:min-h-[480px] lg:min-h-[590px] lg:p-10">
        <p className="text-right text-xs md:text-sm">{period}</p>
        <div>
          <h3 className="mb-3 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
          <p className="border-t border-white/70 pt-3 text-sm">{subtitle}</p>
        </div>
      </div>
    </article>
  );

  const card = reduceMotion ? (
    inner
  ) : (
    <motion.div
      className="h-full"
      initial={{ scale: 0.985 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {inner}
    </motion.div>
  );

  if (href) {
    if (openExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="block transition-opacity hover:opacity-95"
        >
          {card}
        </a>
      );
    }

    return (
      <Link href={href} className="block transition-opacity hover:opacity-95">
        {card}
      </Link>
    );
  }

  return card;
}