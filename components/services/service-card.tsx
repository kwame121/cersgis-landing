'use client';

import { Reveal } from '@/components/motion/reveal';
import { SectionParallaxImage } from '@/components/motion/section-parallax-image';

interface ServiceCardProps {
  title: string;
  description: string;
  ctaText: string;
  layout: 'text-left' | 'text-right';
  image: string;
  imageAlt: string;
}

export function ServiceCard({
  title,
  description,
  ctaText,
  layout,
  image,
  imageAlt,
}: ServiceCardProps) {
  const isTextLeft = layout === 'text-left';

  return (
    <article className="grid lg:grid-cols-2 lg:items-stretch">
      <Reveal
        direction={isTextLeft ? 'left' : 'right'}
        className={`page-gutter flex flex-col justify-center py-16 md:py-24 ${isTextLeft ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <div className={`max-w-[620px] ${isTextLeft ? 'lg:ml-auto lg:mr-14' : 'lg:ml-14'}`}>
          <h3 className="mb-6 text-3xl font-medium tracking-tight md:text-5xl">{title}</h3>
          <p className="mb-9 text-base leading-relaxed text-neutral-700 md:text-lg">{description}</p>
          <a href="mailto:cersgis@ug.edu.gh?subject=CERSGIS%20services" className="outline-link">
            {ctaText}
          </a>
        </div>
      </Reveal>
      <Reveal
        direction={isTextLeft ? 'right' : 'left'}
        className={`min-h-[380px] lg:min-h-[690px] ${isTextLeft ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <SectionParallaxImage
          src={image}
          alt={imageAlt}
          className="relative min-h-[380px] lg:min-h-[690px]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </Reveal>
    </article>
  );
}