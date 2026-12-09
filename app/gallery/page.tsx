import Image from 'next/image';

import { ContentPage } from '@/components/layout/content-page';
import { getGalleryItems } from '@/lib/legacy/load';
import { legacyMediaUrl } from '@/lib/legacy/media';

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Gallery',
  description: 'Field work, trainings, and events from CERSGIS.',
  path: '/gallery',
});

const TAG_LABELS: Record<string, string> = {
  Trainings_and_Workshops: 'Trainings & workshops',
  Field_work: 'Field work',
  AGDIC19: 'AGDIC 2019',
};

export default function GalleryPage() {
  const items = getGalleryItems();

  return (
    <ContentPage title="Gallery" currentPath="/gallery">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const src = legacyMediaUrl(item.fields.image);
          const tag = TAG_LABELS[item.fields.tag] ?? item.fields.tag.replace(/_/g, ' ');
          if (!src) {
            return null;
          }
          return (
            <figure key={item.id} className="flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <Image
                  src={src}
                  alt={item.fields.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3">
                <p className="text-xs uppercase tracking-wide text-neutral-500">{tag}</p>
                <h2 className="mt-1 text-base font-semibold">{item.fields.title}</h2>
                {item.fields.component_description ? (
                  <p className="mt-1 text-sm text-neutral-600">{item.fields.component_description}</p>
                ) : null}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </ContentPage>
  );
}