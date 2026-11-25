import { readFileSync } from 'node:fs';
import path from 'node:path';

import type {
  LegacyCapabilityFields,
  LegacyExportFormat,
  LegacyHomeProductFields,
  LegacyHomeServiceFields,
  LegacyPublishedData,
  LegacyPublishedExport,
  LegacyRecord,
  LegacyBlogFields,
  LegacyGalleryFields,
  LegacyMapFields,
  LegacyProjectFields,
  LegacySliderFields,
  LegacyTeamFields,
  LegacyWhoWeAreFields,
  LegacyWhoWeAreImageFields,
} from '@/lib/legacy/types';
import { isHomeProductVisible, isProjectVisible } from '@/lib/legacy/link-curation';
import { recordSlug } from '@/lib/legacy/slug';

const EXPORT_PATH = path.join(process.cwd(), 'imports/legacy/published.json');

const EMPTY_DATA: LegacyPublishedData = {
  blog: [],
  gallery: [],
  maps: [],
  projects: [],
  homepage_slider: [],
  homepage_products: [],
  homepage_services: [],
  homepage_who_we_are: [],
  homepage_who_we_are_image: [],
  remote_sensing: [],
  remote_sensing_intro: [],
  gis_and_gps: [],
  team: [],
};

const EMPTY: LegacyPublishedExport = {
  format: 'cersgis-portal-published-v2',
  data: EMPTY_DATA,
};

const FORMATS = new Set<LegacyExportFormat>([
  'cersgis-portal-published-v1',
  'cersgis-portal-published-v2',
]);

function readExport(): LegacyPublishedExport {
  try {
    const raw = readFileSync(EXPORT_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<LegacyPublishedExport>;
    if (!parsed.format || !FORMATS.has(parsed.format) || !parsed.data) {
      return EMPTY;
    }
    return {
      format: parsed.format,
      data: { ...EMPTY_DATA, ...parsed.data },
    };
  } catch {
    return EMPTY;
  }
}

let cache: LegacyPublishedExport | null = null;

export function getLegacyExport(): LegacyPublishedExport {
  if (!cache) {
    cache = readExport();
  }
  return cache;
}

function sortByDateDesc<T extends { system_date?: string; blog_date?: string | null; project_date?: string | null }>(
  a: T,
  b: T,
): number {
  const pick = (row: T) => row.blog_date ?? row.project_date ?? row.system_date ?? '';
  return pick(b).localeCompare(pick(a));
}

export function getBlogPosts(): LegacyRecord<LegacyBlogFields>[] {
  return [...getLegacyExport().data.blog].sort((a, b) => sortByDateDesc(a.fields, b.fields));
}

export function getBlogBySlug(slug: string): LegacyRecord<LegacyBlogFields> | undefined {
  return getBlogPosts().find((post) => recordSlug(post.id, post.fields.title) === slug);
}

export function getProjects(): LegacyRecord<LegacyProjectFields>[] {
  return getLegacyExport()
    .data.projects.filter((row) => isProjectVisible(row.fields.application_link))
    .sort((a, b) => sortByDateDesc(a.fields, b.fields));
}

export function getProjectBySlug(slug: string): LegacyRecord<LegacyProjectFields> | undefined {
  return getProjects().find((row) => recordSlug(row.id, row.fields.title) === slug);
}

export function getGalleryItems(): LegacyRecord<LegacyGalleryFields>[] {
  return [...getLegacyExport().data.gallery].sort((a, b) => sortByDateDesc(a.fields, b.fields));
}

export function getMaps(): LegacyRecord<LegacyMapFields>[] {
  return [...getLegacyExport().data.maps].sort((a, b) => sortByDateDesc(a.fields, b.fields));
}

export function getWhoWeAreText(): string | null {
  const row = getLegacyExport().data.homepage_who_we_are[0];
  const text = row?.fields.who_we_are?.trim();
  return text || null;
}

export function getWhoWeAreImage(): LegacyRecord<LegacyWhoWeAreImageFields> | null {
  return getLegacyExport().data.homepage_who_we_are_image[0] ?? null;
}

export function getHomeProducts(): LegacyRecord<LegacyHomeProductFields>[] {
  return getLegacyExport()
    .data.homepage_products.filter((row) => isHomeProductVisible(row.id, row.fields.product_link))
    .sort((a, b) => a.id - b.id);
}

export function getHomeServices(): LegacyRecord<LegacyHomeServiceFields>[] {
  return [...getLegacyExport().data.homepage_services].sort((a, b) => a.id - b.id);
}

export function getHomeSlides(): LegacyRecord<LegacySliderFields>[] {
  return getLegacyExport().data.homepage_slider;
}

export function getRemoteSensing(): LegacyRecord<LegacyCapabilityFields>[] {
  return [...getLegacyExport().data.remote_sensing].sort((a, b) => a.id - b.id);
}

export function getRemoteSensingIntro(): string | null {
  const row = getLegacyExport().data.remote_sensing_intro[0];
  const text = row?.fields.introduction?.trim();
  return text || null;
}

export function getGisGps(): LegacyRecord<LegacyCapabilityFields>[] {
  return [...getLegacyExport().data.gis_and_gps].sort((a, b) => a.id - b.id);
}

export function getTeamMembers(): LegacyRecord<LegacyTeamFields>[] {
  return [...getLegacyExport().data.team].sort((a, b) => {
    const order = (a.fields.order_number || '').localeCompare(b.fields.order_number || '', undefined, {
      numeric: true,
    });
    return order || a.id - b.id;
  });
}

export function formatDisplayDate(value: string | null | undefined): string | null {
  if (!value) {
    return null;
  }
  const date = new Date(value.includes('T') ? value : `${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export { recordSlug };