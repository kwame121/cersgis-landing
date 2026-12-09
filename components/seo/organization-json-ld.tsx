import { SITE_URL } from '@/lib/seo';

export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Centre for Remote Sensing and Geographic Information Services',
    alternateName: 'CERSGIS',
    url: SITE_URL.href,
    logo: new URL('/icon.svg', SITE_URL).href,
    email: 'cersgis@ug.edu.gh',
    parentOrganization: {
      '@type': 'EducationalOrganization',
      name: 'University of Ghana',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}