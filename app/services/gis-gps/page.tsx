import { ContentPage } from '@/components/layout/content-page';
import { CapabilityGrid } from '@/components/legacy/capability-grid';
import { getGisGps } from '@/lib/legacy/load';

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'GIS and GPS',
  description: 'GIS and GPS mapping, surveying, and spatial data services from CERSGIS.',
  path: '/services/gis-gps',
});

export default function GisGpsPage() {
  return (
    <ContentPage title="GIS and GPS" parents={[{ label: 'Services', href: '/services' }]} currentPath="/services/gis-gps">
      <CapabilityGrid items={getGisGps()} />
    </ContentPage>
  );
}