import type { Metadata } from 'next';
import { site } from './site';

/**
 * pageMeta builds the metadata for one page: title, description, canonical
 * URL, and Open Graph / Twitter cards with a generated share image.
 *
 * Titles: keep under ~60 characters, and descriptions ~150, so search
 * engines show them in full. `absolute` skips the " - HostWall" suffix (for
 * titles that already name HostWall).
 */
export function pageMeta({
  title,
  description,
  path,
  absolute = false,
  eyebrow,
  imageTitle,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string; // e.g. "/features/"
  absolute?: boolean;
  eyebrow?: string; // small label on the share image
  imageTitle?: string; // text on the share image (default: title)
  type?: 'website' | 'article';
}): Metadata {
  const full = absolute ? title : `${title} - ${site.name}`;
  const image = ogImage(imageTitle ?? title, eyebrow);
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: site.name, title: full, description, url: path, images: [image], locale: 'en_US' },
    twitter: { card: 'summary_large_image', title: full, description, images: [image.url] },
  };
}

export function ogImage(title: string, eyebrow = '') {
  const q = new URLSearchParams({ title });
  if (eyebrow) q.set('eyebrow', eyebrow);
  return { url: `/og/?${q}`, width: 1200, height: 630, alt: title };
}

/** jsonLd renders a schema.org object as a <script> tag's props. */
export function jsonLd(data: object) {
  return { type: 'application/ld+json', dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, '\\u003c') } };
}
