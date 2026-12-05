import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { source } from '@/lib/source';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, 'weekly' | 'monthly'][] = [
    ['/', 1, 'weekly'],
    ['/features/', 0.9, 'weekly'],
    ['/download/', 0.9, 'weekly'],
    ['/compare/', 0.8, 'monthly'],
    ['/roadmap/', 0.7, 'weekly'],
    ['/security/', 0.5, 'monthly'],
    ['/privacy/', 0.3, 'monthly'],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority })),
    ...source.getPages().map((p) => ({
      url: `${site.url}${p.url}/`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: p.url.endsWith('/introduction') || p.url.endsWith('/quickstart') ? 0.9 : 0.7,
    })),
  ];
}
