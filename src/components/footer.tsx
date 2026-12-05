import Link from 'next/link';
import { Logo } from './logo';
import { site } from '@/lib/site';

const d = (p: string) => `/docs/${site.version}/${p}/`;
const gh = (p: string) => `${site.repo}/${p}`;

const columns = [
  {
    title: 'Product',
    links: [
      ['Features', '/features/'],
      ['Download', '/download/'],
      ['Compare', '/compare/'],
      ['Roadmap', '/roadmap/'],
      ['Changelog', d('changelog')],
    ],
  },
  {
    title: 'Docs',
    links: [
      ['Introduction', d('introduction')],
      ['Quickstart', d('quickstart')],
      ['Installation', d('installation')],
      ['Configuration', d('configuration')],
    ],
  },
  {
    title: 'Community',
    links: [
      ['GitHub', site.repo],
      ['Discussions', gh('discussions')],
      ['Contributing', d('contributing')],
      ['Sponsor', site.sponsor],
    ],
  },
  {
    title: 'Help',
    links: [
      ['FAQ', d('faq')],
      ['Troubleshooting', d('troubleshooting')],
      ['Support', d('support')],
      ['Security', '/security/'],
      ['Privacy', '/privacy/'],
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-fd-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-fd-muted-foreground">
            The open-source, self-hosted web application firewall. One binary, everything free.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <p className="mb-3 text-sm font-medium">{c.title}</p>
            <ul className="space-y-2 text-sm text-fd-muted-foreground">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  {href.startsWith('http') ? (
                    <a href={href} target="_blank" rel="noreferrer noopener" className="hover:text-fd-foreground">
                      {label}
                    </a>
                  ) : (
                    <Link href={href} className="hover:text-fd-foreground">
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-fd-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-fd-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} HostWall contributors. Open source, no paid edition.</p>
          <p>
            <Link href="/privacy/" className="hover:text-fd-foreground">
              No tracking on this site.
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
