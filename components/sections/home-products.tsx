import Image from 'next/image';

import { Reveal } from '@/components/motion/reveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/stagger';
import { getHomeProducts } from '@/lib/legacy/load';
import { curatedPlatformUrl } from '@/lib/legacy/link-curation';
import { legacyMediaExists, legacyMediaUrl } from '@/lib/legacy/media';

export function HomeProducts() {
  const products = getHomeProducts();
  if (products.length === 0) {
    return null;
  }

  return (
    <section id="products" className="bg-white py-24 md:py-32">
      <div className="page-width">
        <Reveal>
          <h2 className="text-3xl font-medium tracking-tight md:text-5xl">Platforms</h2>
          <p className="mt-4 max-w-2xl text-base text-neutral-600 md:text-lg">
            Applications and data services published from the CERSGIS portal.
          </p>
        </Reveal>
        <StaggerContainer as="motion.ul" className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {products.map((row) => {
            const image =
              row.fields.image && legacyMediaExists(row.fields.image)
                ? legacyMediaUrl(row.fields.image)
                : null;
            const href = curatedPlatformUrl(row.fields.product_link);
            return (
              <StaggerItem key={row.id} as="li" className="flex flex-col border-t border-neutral-200 pt-6">
                {image ? (
                  <div className="group relative mb-5 aspect-[16/10] overflow-hidden bg-neutral-100">
                    <Image
                      src={image}
                      alt={row.fields.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <h3 className="text-xl font-semibold">{row.fields.title}</h3>
                {row.fields.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">{row.fields.description}</p>
                ) : null}
                {row.fields.description2 ? (
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{row.fields.description2}</p>
                ) : null}
                {href ? (
                  <a
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="mt-5 text-sm underline underline-offset-2"
                  >
                    Open platform
                  </a>
                ) : null}
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}