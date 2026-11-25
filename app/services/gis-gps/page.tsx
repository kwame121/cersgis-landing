import { ContentPage } from '@/components/layout/content-page';
import { CapabilityGrid } from '@/components/legacy/capability-grid';
import { getGisGps } from '@/lib/legacy/load';

export const metadata = {
  title: 'GIS and GPS | CERSGIS',
  description: 'GIS and GPS services from CERSGIS.',
};

export default function GisGpsPage() {
  return (
    <ContentPage title="GIS and GPS">
      <CapabilityGrid items={getGisGps()} />
    </ContentPage>
  );
}