import { legacyBodyHtml } from '@/lib/legacy/html';

export function LegacyProse({ html }: { html: string }) {
  const safe = legacyBodyHtml(html);
  if (!safe) {
    return null;
  }
  return (
    <div
      className="legacy-prose mt-8 max-w-3xl text-base leading-relaxed text-neutral-700 md:text-lg"
      dangerouslySetInnerHTML={{ __html: safe }}
    />
  );
}