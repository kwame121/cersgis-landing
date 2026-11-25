export function isExternalLink(href: string | null | undefined): boolean {
  if (!href || href === '#') {
    return false;
  }
  return /^https?:\/\//i.test(href);
}