import Image from 'next/image';

import { getWhoWeAreImage, getWhoWeAreText } from '@/lib/legacy/load';
import { legacyMediaExists, legacyMediaUrl } from '@/lib/legacy/media';

const FALLBACK_STORY =
  "Born in 1999 at the intersection of the University of Ghana and the EPA, CERSGIS has evolved from a GIS pioneer into West Africa's lead architect for Geospatial Intelligence. As an independent, self-sustaining hub, we transform raw satellite data into decision-support tools that power national planning, global research, and private sector innovation.";

export function getAboutStoryText(): string {
  return getWhoWeAreText() ?? FALLBACK_STORY;
}

export function aboutStoryTeaser(maxLength = 420): string {
  const full = getAboutStoryText();
  if (full.length <= maxLength) {
    return full;
  }
  const cut = full.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  const base = lastSpace > 200 ? cut.slice(0, lastSpace) : cut;
  return `${base}…`;
}

export function AboutStoryImage({ className = '' }: { className?: string }) {
  const imageRow = getWhoWeAreImage();
  const cmsImage =
    imageRow && legacyMediaExists(imageRow.fields.image) ? legacyMediaUrl(imageRow.fields.image) : null;
  const image = cmsImage ?? '/media/coastal-satellite.webp';
  const imageAlt = imageRow?.fields.description || 'Satellite view of a coastline and river delta';

  return (
    <div className={`relative min-h-[320px] overflow-hidden bg-neutral-100 md:min-h-[480px] ${className}`}>
      <Image src={image} alt={imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
    </div>
  );
}