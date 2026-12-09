import Link from 'next/link';

import { ContentPage } from '@/components/layout/content-page';
import { getGisGps, getHomeServices, getRemoteSensing, getRemoteSensingIntro } from '@/lib/legacy/load';

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Services',
  description: 'Remote sensing, GIS, GPS, and decision-support services from CERSGIS.',
  path: '/services',
});

export default function ServicesHubPage() {
  const intro = getRemoteSensingIntro();
  const sections = [
    { href: '/services/remote-sensing', label: 'Remote sensing', count: getRemoteSensing().length },
    { href: '/services/gis-gps', label: 'GIS and GPS', count: getGisGps().length },
    { href: '/services/catalog', label: 'Service catalog', count: getHomeServices().length },
  ];

  return (
    <ContentPage title="Services" currentPath="/services">
      {intro ? <p className="max-w-3xl text-base leading-relaxed text-neutral-700 md:text-lg">{intro}</p> : null}
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {sections.map((section) => (
          <li key={section.href}>
            <Link href={section.href} className="block border border-neutral-200 p-6 hover:border-neutral-900">
              <h2 className="text-xl font-semibold">{section.label}</h2>
              <p className="mt-2 text-sm text-neutral-600">{section.count} published items</p>
            </Link>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}