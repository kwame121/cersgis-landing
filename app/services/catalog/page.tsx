import { ContentPage } from '@/components/layout/content-page';
import { getHomeServices } from '@/lib/legacy/load';

export const metadata = {
  title: 'Service catalog | CERSGIS',
  description: 'Published CERSGIS service areas.',
};

export default function ServiceCatalogPage() {
  const services = getHomeServices();

  return (
    <ContentPage title="Service catalog">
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