import DOMPurify from 'isomorphic-dompurify';

const SANITIZE_CONFIG = {
  ADD_TAGS: ['iframe'] as string[],
  ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'target', 'rel', 'href'] as string[],
};

export function sanitizeLegacyHtml(html: string): string {
  return DOMPurify.sanitize(html, SANITIZE_CONFIG);
}

/** Django stores either HTML or plain text in full_text. */
export function legacyBodyHtml(fullText: string): string {
  const trimmed = fullText.trim();
  if (!trimmed) {
    return '';
  }
  if (trimmed.startsWith('<')) {
    return sanitizeLegacyHtml(trimmed);
  }
  const paragraphs = trimmed
    .split(/\n\s*\n/)
    .map((block) => block.replace(/\n/g, '<br />'));
  return sanitizeLegacyHtml(paragraphs.map((p) => `<p>${p}</p>`).join(''));
}