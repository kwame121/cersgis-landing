import { isExternalLink } from '@/lib/legacy/media';

/** Curated after HTTP checks — local site only; Django export unchanged. */
export const PLATFORM_LINK_OVERRIDES: Record<string, string> = {
  'https://ssmportal.cersgis.org': 'https://galamsey-radar.com',
  'http://ssmportal.cersgis.org': 'https://galamsey-radar.com',
  'https://ssmportal.cersgis.org/': 'https://galamsey-radar.com',
  'http://ssmportal.cersgis.org/': 'https://galamsey-radar.com',
};

/** Homepage product ids to hide (dead product_link). */
export const BLOCKED_HOMEPAGE_PRODUCT_IDS = new Set([2, 9]);

/** Normalized origins/paths known dead from link checks. */
const DEAD_PLATFORM_URLS = new Set([
  'http://servir.cersgis.org',
  'http://servir.cersgis.org/',
  'http://35.84.95.61:8080/geonetwork/srv/eng/catalog.search',
  'http://35.84.95.61:8080/geonetwork/srv/eng/catalog.search#/home',
  'http://ghemms.cersgis.org',
  'http://ghemms.cersgis.org/',
  'http://ghifec.cersgis.org',
  'http://ghifec.cersgis.org/',
  'http://waste.cersgis.org',
  'http://waste.cersgis.org/',
]);

function normalizeForLookup(url: string): string {
  const trimmed = url.trim();
  try {
    const parsed = new URL(trimmed);
    const path = parsed.pathname.replace(/\/$/, '') || '/';
    const withSlash = path.endsWith('/') ? path : `${path}/`;
    return `${parsed.protocol}//${parsed.host}${path}`;
  } catch {
    return trimmed.replace(/\/$/, '') || trimmed;
  }
}

export function resolvePlatformUrl(raw: string | null | undefined): string | null {
  if (!raw || raw === '#') {
    return null;
  }
  const trimmed = raw.trim();
  if (trimmed.startsWith('media/')) {
    return null;
  }
  if (PLATFORM_LINK_OVERRIDES[trimmed]) {
    return PLATFORM_LINK_OVERRIDES[trimmed];
  }
  if (!isExternalLink(trimmed)) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    const origin = `${parsed.protocol}//${parsed.host}`;
    if (PLATFORM_LINK_OVERRIDES[trimmed] || PLATFORM_LINK_OVERRIDES[`${origin}/`]) {
      return PLATFORM_LINK_OVERRIDES[trimmed] ?? PLATFORM_LINK_OVERRIDES[`${origin}/`];
    }
    const key = `${parsed.protocol}//${parsed.host}${parsed.pathname}`;
    if (PLATFORM_LINK_OVERRIDES[key]) {
      return PLATFORM_LINK_OVERRIDES[key];
    }
    if (parsed.hostname === 'ssmportal.cersgis.org') {
      return 'https://galamsey-radar.com';
    }
  } catch {
    return null;
  }
  return trimmed;
}

export function isDeadPlatformUrl(url: string): boolean {
  const resolved = resolvePlatformUrl(url) ?? url;
  const key = normalizeForLookup(resolved);
  const keySlash = key.endsWith('/') ? key : `${key}/`;
  const bare = keySlash.replace(/\/$/, '');
  return DEAD_PLATFORM_URLS.has(key) || DEAD_PLATFORM_URLS.has(keySlash) || DEAD_PLATFORM_URLS.has(bare);
}

/** External platform URL safe to show (override applied, not on dead list). */
export function curatedPlatformUrl(raw: string | null | undefined): string | null {
  const resolved = resolvePlatformUrl(raw);
  if (!resolved || !isExternalLink(resolved)) {
    return null;
  }
  if (isDeadPlatformUrl(resolved)) {
    return null;
  }
  return resolved;
}

export function isHomeProductVisible(productId: number, productLink: string | null | undefined): boolean {
  if (BLOCKED_HOMEPAGE_PRODUCT_IDS.has(productId)) {
    return false;
  }
  const url = curatedPlatformUrl(productLink);
  if (!url) {
    return false;
  }
  return true;
}

/** Drop catalog rows that only exist as a live portal with a dead URL. */
export function isProjectVisible(applicationLink: string | null | undefined): boolean {
  if (!applicationLink || applicationLink === '#') {
    return true;
  }
  if (applicationLink.trim().startsWith('media/')) {
    return true;
  }
  if (!isExternalLink(applicationLink)) {
    return true;
  }
  return curatedPlatformUrl(applicationLink) !== null;
}