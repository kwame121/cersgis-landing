import Link from 'next/link';

import { AboutStoryImage, getAboutStoryText } from '@/components/about/about-story-media';
import { ContentPage } from '@/components/layout/content-page';
import { ImpactStats } from '@/components/impact/impact-stats';
import { PartnerLogos } from '@/components/story/partner-logos';
import { getTeamMembers } from '@/lib/legacy/load';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About Us',
  description:
    'The Centre for Remote Sensing and Geographic Information Services at the University of Ghana, Legon.',
  path: '/about',
});

export default function AboutPage() {
  const story = getAboutStoryText();
  const showTeam = getTeamMembers().length > 0;

  return (
    <ContentPage title="About us" currentPath="/about">
      <p className="max-w-3xl text-lg text-neutral-600 md:text-xl">
        Partnering with leading institutions to deliver high-fidelity geospatial intelligence and sustainable
        infrastructure.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
        <AboutStoryImage className="lg:min-h-[560px]" />
        <div>
          <p className="mb-3 text-sm font-medium">Our story</p>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight md:text-4xl">25 years of perspective</h2>
          <p className="whitespace-pre-line text-base leading-relaxed text-neutral-700 md:text-lg">{story}</p>
        </div>
      </div>

      <section className="mt-20 border-t border-neutral-200 pt-16">
        <h2 className="mb-10 text-center text-2xl font-semibold md:text-3xl">Our partners</h2>
        <PartnerLogos />
      </section>

      <section className="mt-20 border-t border-neutral-200 pt-16">
        <h2 className="mb-10 text-2xl font-semibold md:text-3xl">Impact</h2>
        <ImpactStats />
      </section>

      <nav className="mt-16 flex flex-wrap gap-4" aria-label="Related pages">
        <Link href="/services" className="outline-link">
          Our services
        </Link>
        <Link href="/projects" className="outline-link">
          Projects
        </Link>
        {showTeam ? (
          <Link href="/team" className="outline-link">
            Team
          </Link>
        ) : null}
        <a href="mailto:cersgis@ug.edu.gh" className="outline-link">
          Contact us
        </a>
      </nav>
    </ContentPage>
  );
}