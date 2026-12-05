import config from '../../docs.config.json';

export const site = {
  name: 'HostWall',
  url: 'https://www.hostwall.io',
  repo: config.repo,
  branch: config.branch,
  version: config.version,
  docsHome: `/docs/${config.version}/${config.home}/`,
  install: 'curl -fsSL https://www.hostwall.io/install | sh',
  sponsor: 'https://github.com/sponsors/ckgiri',
  tagline: 'The open-source web application firewall in one file',
  // Home page title and description: what people search for, in plain words.
  title: 'HostWall: Open-Source Self-Hosted Web Application Firewall (WAF)',
  description:
    'HostWall is a free, open-source, self-hosted web application firewall. Block SQL injection, XSS and bad bots, get automatic HTTPS and a simple dashboard.',
};

type Item = { path: string; source: string; items?: Item[] };

// Docs URL path ("installation/docker") -> source file in the main repo.
const sources = new Map<string, string>();
const walk = (items: Item[]) =>
  items.forEach((it) => {
    sources.set(it.path, it.source);
    if (it.items) walk(it.items);
  });
config.sections.forEach((s) => walk(s.items as Item[]));

export function editUrl(slug: string[] = []) {
  const src = sources.get(slug.join('/'));
  return src ? `${site.repo}/edit/${site.branch}/${src}` : undefined;
}
