import { HomepageNavigation } from '@/components/layout/homepage-navigation';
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
      <main className="relative z-0 min-h-screen bg-white">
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