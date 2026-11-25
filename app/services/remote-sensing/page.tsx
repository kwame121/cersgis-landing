import { ContentPage } from '@/components/layout/content-page';
import { CapabilityGrid } from '@/components/legacy/capability-grid';
import { getRemoteSensing } from '@/lib/legacy/load';

export const metadata = {
  title: 'Remote sensing | CERSGIS',
  description: 'Remote sensing services from CERSGIS.',
};

export default function RemoteSensingPage() {
  return (
    <ContentPage title="Remote sensing">
      <CapabilityGrid items={getRemoteSensing()} />
    </ContentPage>
  );
}