import type { MetadataRoute } from 'next';

import {
  getBlogPosts,
  getProjects,
  recordSlug,
} from '@/lib/legacy/load';
import { SITE_URL } from '@/lib/seo';

function legacyDate(fields: {
  blog_date?: string | null;
  project_date?: string | null;
  system_date?: string | null;
}): Date | undefined {
  const raw = fields.blog_date ?? fields.project_date ?? fields.system_date;
  if (!raw) return undefined;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

const STATIC_ROUTES: MetadataRoute.Sitemap = [
  { url: SITE_URL.href, changeFrequency: 'weekly', priority: 1 },
  { url: new URL('/about', SITE_URL).href, changeFrequency: 'monthly', priority: 0.8 },
  { url: new URL('/blog', SITE_URL).href, changeFrequency: 'weekly', priority: 0.9 },
  { url: new URL('/projects', SITE_URL).href, changeFrequency: 'weekly', priority: 0.9 },
  { url: new URL('/services', SITE_URL).href, changeFrequency: 'monthly', priority: 0.8 },
  { url: new URL('/services/remote-sensing', SITE_URL).href, changeFrequency: 'monthly', priority: 0.7 },
  { url: new URL('/services/gis-gps', SITE_URL).href, changeFrequency: 'monthly', priority: 0.7 },
  { url: new URL('/services/catalog', SITE_URL).href, changeFrequency: 'monthly', priority: 0.7 },
  { url: new URL('/team', SITE_URL).href, changeFrequency: 'monthly', priority: 0.6 },
  { url: new URL('/gallery', SITE_URL).href, changeFrequency: 'monthly', priority: 0.6 },
  { url: new URL('/maps', SITE_URL).href, changeFrequency: 'monthly', priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts().map((post) => {
    const slug = recordSlug(post.id, post.fields.title);
    return {
      url: new URL(`/blog/${slug}`, SITE_URL).href,
      lastModified: legacyDate(post.fields),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    };
  });

  const projects = getProjects().map((row) => {
    const slug = recordSlug(row.id, row.fields.title);
    return {
      url: new URL(`/projects/${slug}`, SITE_URL).href,
      lastModified: legacyDate(row.fields),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    };
  });

  return [...STATIC_ROUTES, ...posts, ...projects];
}