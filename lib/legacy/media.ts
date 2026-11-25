import { existsSync } from 'node:fs';
import path from 'node:path';

import { isExternalLink } from '@/lib/legacy/urls';

export { isExternalLink };

/** Public URL for a file path from the Django export (e.g. blog/foo.jpg). */
export function legacyMediaUrl(mediaPath: string | null | undefined): string | null {
  if (!mediaPath || mediaPath === '#') {
    return null;
  }
  const normalized = mediaPath.replace(/^media\//, '').replace(/^\//, '');
  if (!normalized || normalized.includes('..')) {
    return null;
  }
  return `/legacy-media/${normalized}`;
}

/** True when the exported file was actually copied into public/legacy-media. */
export function legacyMediaExists(mediaPath: string | null | undefined): boolean {
  const url = legacyMediaUrl(mediaPath);
  if (!url) {
    return false;
  }
  return existsSync(path.join(process.cwd(), 'public', url));
}
