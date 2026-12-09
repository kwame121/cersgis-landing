import { absoluteUrl } from '@/lib/seo';

type ArticleJsonLdProps = {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  image?: string | null;
};

export function ArticleJsonLd({
  headline,
  description,
  path,
  datePublished,
  image,
}: ArticleJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url: absoluteUrl(path).href,
    datePublished,
    image: image ? absoluteUrl(image).href : undefined,
    author: {
      '@type': 'Organization',
      name: 'CERSGIS',
    },
    publisher: {
      '@type': 'Organization',
      name: 'CERSGIS',
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/icon.jpg').href,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}