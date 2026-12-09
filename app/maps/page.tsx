import Image from 'next/image';

import { ContentPage } from '@/components/layout/content-page';
import { formatDisplayDate, getMaps } from '@/lib/legacy/load';
import { legacyMediaUrl } from '@/lib/legacy/media';

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Maps',
  description: 'Static land cover and thematic maps from CERSGIS.',
  path: '/maps',
});

export default function MapsPage() {
  const maps = getMaps();

  return (
    <ContentPage title="Maps" currentPath="/maps">
      <ul className="grid gap-12 lg:grid-cols-2">
        {maps.map((row) => {
          const src = legacyMediaUrl(row.fields.map_image);
          const date = formatDisplayDate(row.fields.map_date ?? row.fields.system_date);
          if (!src) {
            return null;
          }
          return (
            <li key={row.id}>
              <div className="overflow-hidden bg-neutral-100">
                <Image
                  src={src}
                  alt={row.fields.title}
                  width={1200}
                  height={900}
                  className="h-auto w-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <h2 className="mt-4 text-xl font-semibold">{row.fields.title}</h2>
              {date ? <p className="mt-1 text-xs text-neutral-500">{date}</p> : null}
              <p className="mt-3 text-sm text-neutral-700">{row.fields.map_description}</p>
            </li>
          );
        })}
      </ul>
    </ContentPage>
  );
}