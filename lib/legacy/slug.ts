export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function recordSlug(id: number, title: string): string {
  const base = slugifyTitle(title);
  return base ? `${id}-${base}` : String(id);
}