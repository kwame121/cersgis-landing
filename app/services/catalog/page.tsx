import { ContentPage } from '@/components/layout/content-page';
import { getHomeServices } from '@/lib/legacy/load';

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Service catalog',
  description: 'Published CERSGIS service areas and capabilities.',
  path: '/services/catalog',
});

export default function ServiceCatalogPage() {
  const services = getHomeServices();

  return (
    <ContentPage title="Service catalog" parents={[{ label: 'Services', href: '/services' }]} currentPath="/services/catalog">
      <ul className="grid gap-8 md:grid-cols-2">
        {services.map((row) => (
          <li key={row.id} className="border-t border-neutral-200 pt-6">
            <h2 className="text-xl font-semibold">{row.fields.service}</h2>
            {row.fields.icon_class ? (
              <p className="mt-1 text-xs uppercase tracking-wide text-neutral-500">{row.fields.icon_class}</p>
            ) : null}
            {row.fields.description ? (
              <p className="mt-3 text-sm leading-relaxed text-neutral-700 md:text-base">{row.fields.description}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}