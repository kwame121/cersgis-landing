import { ContentPage } from '@/components/layout/content-page';
import { CapabilityGrid } from '@/components/legacy/capability-grid';
import { getRemoteSensing } from '@/lib/legacy/load';

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Remote sensing',
  description: 'Satellite imagery, land monitoring, and remote sensing analysis from CERSGIS.',
  path: '/services/remote-sensing',
});

export default function RemoteSensingPage() {
  return (
    <ContentPage title="Remote sensing" parents={[{ label: 'Services', href: '/services' }]} currentPath="/services/remote-sensing">
      <CapabilityGrid items={getRemoteSensing()} />
    </ContentPage>
  );
}