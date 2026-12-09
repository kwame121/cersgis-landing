import Image from 'next/image';

import type { LegacyCapabilityFields, LegacyRecord } from '@/lib/legacy/types';
import { legacyMediaExists, legacyMediaUrl } from '@/lib/legacy/media';

export function CapabilityGrid({ items }: { items: LegacyRecord<LegacyCapabilityFields>[] }) {
  return (
    <ul className="grid gap-10 md:grid-cols-2">
      {items.map((row) => {
        const image =
          row.fields.image && legacyMediaExists(row.fields.image)
            ? legacyMediaUrl(row.fields.image)
            : null;
        return (
          <li key={row.id} className="border-t border-neutral-200 pt-6">
            {image ? (
              <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-neutral-100">
                <Image
                  src={image}
                  alt={row.fields.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ) : null}
            <h2 className="text-xl font-semibold md:text-2xl">{row.fields.title}</h2>
            {row.fields.component_description ? (
              <p className="mt-3 text-sm leading-relaxed text-neutral-700 md:text-base">
                {row.fields.component_description}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}