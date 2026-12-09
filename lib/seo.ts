import type { Metadata } from 'next';

/** Canonical production host (apex redirects here on Vercel). */
export const SITE_URL = new URL('https://www.cersgis.org');

export const SITE_TITLE_DEFAULT = 'CERSGIS | Intelligence for a sustainable future';
const DEFAULT_TITLE = SITE_TITLE_DEFAULT;
const DEFAULT_DESCRIPTION =
  'Geospatial intelligence, remote sensing, and decision support from CERSGIS at the University of Ghana.';

export function absoluteUrl(path: string): URL {
  return new URL(path.startsWith('/') ? path : `/${path}`, SITE_URL);
}

/** Trim to ~maxLen on a word boundary for meta descriptions. */
export function legacyIsoDate(value: string | null | undefined): string | undefined {
  if (!value) {
    return undefined;
  }
  const date = new Date(value.includes('T') ? value : `${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export function metaDescription(text: string, maxLen = 160): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLen) return normalized;
  const cut = normalized.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim() + '…';
}

type PageMetadataInput = {
  title: string;
  description?: string;
  path: string;
  openGraphType?: 'website' | 'article';
  images?: { url: string; alt?: string }[];
};

export function pageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  openGraphType = 'website',
  images,
}: PageMetadataInput): Metadata {
  const canonical = path === '/' ? SITE_URL.href : absoluteUrl(path).href;
  const ogImages = images?.length
    ? images.map((img) => ({
        url: img.url.startsWith('http') ? img.url : absoluteUrl(img.url).href,
        alt: img.alt,
      }))
    : [{ url: absoluteUrl('/icon.jpg').href, alt: 'CERSGIS' }];

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: openGraphType,
      locale: 'en_GH',
      url: canonical,
      siteName: 'CERSGIS',
      title,
      description,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImages.map((img) => img.url),
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: DEFAULT_TITLE,
    template: '%s | CERSGIS',
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: SITE_URL.href,
    siteName: 'CERSGIS',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  icons: {
    icon: [{ url: '/icon.jpg', type: 'image/jpeg' }],
    apple: [{ url: '/apple-icon.jpg', type: 'image/jpeg' }],
  },
};