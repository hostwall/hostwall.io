import './global.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

// Site-wide defaults. Every page sets its own title, description and
// canonical URL with pageMeta() (src/lib/seo.ts); there is deliberately no
// canonical here, so a page can't inherit the home page's.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s - ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'web application firewall',
    'WAF',
    'open source WAF',
    'self-hosted WAF',
    'OWASP Core Rule Set',
    'reverse proxy',
    'automatic HTTPS',
    'SQL injection protection',
    'XSS protection',
    'website security',
  ],
  authors: [{ name: 'HostWall contributors', url: site.repo }],
  creator: 'HostWall contributors',
  category: 'technology',
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b12' },
  ],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col antialiased">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
