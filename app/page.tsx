import type { Metadata } from 'next';

import { HomepageNavigation } from '@/components/layout/homepage-navigation';
import { pageMetadata, SITE_TITLE_DEFAULT } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: SITE_TITLE_DEFAULT,
    description:
      'Geospatial intelligence, remote sensing, and decision support from CERSGIS at the University of Ghana, Legon.',
    path: '/',
  }),
  title: { absolute: SITE_TITLE_DEFAULT },
};
import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Story } from '@/components/sections/story';
import { Projects } from '@/components/sections/projects';
import { HomeProducts } from '@/components/sections/home-products';
import { Impact } from '@/components/sections/impact';
import { Footer } from '@/components/sections/footer';
import { getTeamMembers } from '@/lib/legacy/load';

export default function Page() {
  return (
    <>
      <HomepageNavigation showTeam={getTeamMembers().length > 0} />
      <main className="relative z-0 min-h-screen overflow-x-clip bg-white">
        <Hero />
        <Story />
        <Projects />
        <HomeProducts />
        <Services />
        <Impact />
        <Footer />
      </main>
    </>
  );
}