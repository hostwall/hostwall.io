import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Logo } from '@/components/logo';
import { site } from './site';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <Logo />, url: '/' },
    githubUrl: site.repo,
    links: [
      { text: 'Features', url: '/features/' },
      { text: 'Download', url: '/download/' },
      { text: 'Docs', url: site.docsHome, active: 'nested-url' },
      { text: 'Compare', url: '/compare/' },
      { text: 'Roadmap', url: '/roadmap/' },
    ],
  };
}
