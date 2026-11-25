import Link from 'next/link';

import { aboutStoryTeaser, AboutStoryImage } from '@/components/about/about-story-media';
import { Reveal } from '@/components/motion/reveal';
import { PartnerLogos } from '@/components/story/partner-logos';

export function Story() {
  const teaser = aboutStoryTeaser();

  return (
    <section id="story" className="bg-white pt-20 md:pt-28">
      <div className="page-width">
        <Reveal className="text-center">
          <h2 className="text-3xl font-medium tracking-tight md:text-5xl">
            Empowering decision makers since 1999
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-neutral-600 md:text-lg">
            Partnering with the world&apos;s leading institutions to deliver high-fidelity geospatial intelligence and
            sustainable infrastructure.
          </p>
        </Reveal>
        <PartnerLogos />
      </div>
      <div className="mt-10 grid lg:grid-cols-2 lg:items-stretch lg:gap-0 md:mt-16">
        <Reveal direction="left" className="page-gutter flex flex-col justify-center py-16 lg:py-24">
          <div className="max-w-[600px] lg:ml-auto lg:mr-14">
            <p className="mb-4 text-sm font-medium">Our Story</p>
            <h3 className="mb-6 text-3xl font-medium tracking-tight md:text-5xl">25 Years of Perspective</h3>
            <p className="mb-8 text-base leading-relaxed text-neutral-700 md:text-lg">{teaser}</p>
            <Link href="/about" className="outline-link">
              About us
            </Link>
          </div>
        </Reveal>
        <Reveal direction="right" className="min-h-[420px] lg:min-h-[760px]">
          <AboutStoryImage className="min-h-[420px] lg:min-h-[760px]" />
        </Reveal>
      </div>
    </section>
  );
}