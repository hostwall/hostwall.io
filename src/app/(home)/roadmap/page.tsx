import { ArrowRight, Brain, Check, Circle, Map as MapIcon, Rocket, Server, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';
import { CtaBand, IconBox, PageHero } from '@/components/marketing';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: "Roadmap",
  imageTitle: "HostWall Roadmap: What’s Coming Next",
  description: "What is planned for HostWall after v1.1: package repositories, a new detection engine and a weekly report in v1.2, and clustering in v2.0. All free.",
  path: '/roadmap/',
  eyebrow: "Roadmap",
});

type Phase = { v: string; when: string; title: string; goal: string; icon: ReactNode; current?: boolean; items: string[] };

const phases: Phase[] = [
  {
    v: 'v1.0',
    when: 'Done',
    title: 'Foundation',
    goal: 'Install HostWall on a server and protect a site in five minutes, using only the docs.',
    icon: <Rocket />,
    items: [
      'Reverse proxy for many sites, HTTP/2 and WebSocket',
      'Automatic HTTPS with Let’s Encrypt',
      'OWASP Core Rule Set v4, paranoia levels 1–4',
      'Monitor, block and off modes; fail open or closed',
      'Dashboard: overview, sites, attacks, requests, exceptions',
      '“Why was this blocked?” and one-click “Allow this”',
      'Initial admin password, two-factor sign-in',
      'YAML config with live reload, full CLI',
      'Signed upgrades with rollback, one-file backups',
      'Install script, systemd service, Docker image',
    ],
  },
  {
    v: 'v1.0 + v1.1',
    when: 'Now',
    title: 'Protection',
    goal: 'Every everyday protection feature other self-hosted WAFs offer, all free. v1.0.0 ships rate limits, flood protection, visitor checks, verified bots, IP, country and ASN rules, automatic bans, password gates, health checks, your own certificates, CORS, redirects, error pages, the audit log and rule packs for WordPress, Magento and six more apps. v1.1 adds threat feeds, HTTP/3, Brotli, wildcard certificates, users and roles, a Windows service, .deb and .rpm packages, and faster checks of large bodies. Coming next: alerts to Slack, Discord, Telegram, ntfy, email and webhooks, and wildcard certificates with eleven more DNS providers. Still to come: Homebrew, winget and Scoop, and an apt repository.',
    icon: <ShieldCheck />,
    current: true,
    items: [
      'Rate limits per site, path and IP; HTTP flood protection; “I’m under attack” switch',
      'Proof-of-work challenge, with Turnstile and hCaptcha options',
      'Verified good bots and AI-crawler controls; fake-bot detection',
      'IP, country, ASN, user-agent and URL allow and block lists',
      'Automatic bans for scanners and abusive clients',
      'Password gate per site or path',
      'Load balancing with health checks; HTTP/3',
      'DNS challenge with 12 DNS providers; wildcard and custom certificates',
      'Custom block and error pages, redirects, CORS, Brotli',
      'Users and roles, audit log; alerts to Slack, Discord, Telegram, ntfy, email and webhooks',
      'Rule packs for WordPress, Magento, Laravel, Next.js and APIs',
      'Packages for apt, yum, Homebrew, winget and Scoop',
    ],
  },
  {
    v: 'v1.2',
    when: 'Later',
    title: 'Intelligence',
    goal: 'Better detection, measured in a public benchmark anyone can rerun.',
    icon: <Brain />,
    items: [
      'Open semantic engine: SQL, JavaScript/HTML, shell and path parsers',
      'Open benchmark of attack and clean traffic',
      'Virtual patches for new CVEs as an open rule feed',
      'Exception suggestions from monitor mode',
      'Weekly security report',
      'Single sign-on (OpenID Connect) for sites and the dashboard',
      'Mutual TLS, caching, S3 backups, OpenTelemetry',
      'Dashboard translations',
    ],
  },
  {
    v: 'v2.0',
    when: 'Later',
    title: 'Scale',
    goal: 'Ready for hosting companies and large setups, with an external security audit.',
    icon: <Server />,
    items: [
      'Clustering: join nodes with a token, shared config and rate limits',
      'Kubernetes: Helm chart and ingress controller',
      'WASM plugins with an SDK',
      'Waiting room for traffic spikes',
      'OpenAPI schema validation',
      'TCP/UDP stream mode',
      'One-click images for popular clouds and panels',
      'External security audit, fuzzing, stable API',
    ],
  },
];

export default function RoadmapPage() {
  return (
    <main className="flex-1">
      <PageHero
        icon={<MapIcon />}
        eyebrow="Roadmap"
        title="Where HostWall is going."
        lead="Four releases over about a year. Every feature on this page will be free. Dates are targets, not promises."
      />
      <section className="px-6 py-16 md:py-20">
        <ol className="relative mx-auto max-w-4xl">
          <span className="absolute top-2 bottom-2 left-7 w-px bg-fd-border" aria-hidden="true" />
          {phases.map((p) => (
            <li key={p.v} className="relative mb-12 pl-20 last:mb-0">
              <span className="absolute top-0 left-0">
                <IconBox size="lg" tone={p.current ? 'primary' : 'muted'}>
                  {p.icon}
                </IconBox>
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm text-fd-muted-foreground">{p.v}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${p.current ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-fd-muted text-fd-muted-foreground'}`}
                >
                  {p.when}
                </span>
              </div>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">{p.title}</h2>
              <p className="mt-2 text-fd-muted-foreground">{p.goal}</p>
              <ul className="mt-5 grid gap-2 rounded-2xl border border-fd-border bg-fd-card p-5 sm:grid-cols-2">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm">
                    {p.current ? (
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-label="Done" />
                    ) : (
                      <Circle className="mt-0.5 size-4 shrink-0 text-fd-muted-foreground/60" aria-label="Planned" />
                    )}
                    <span className={p.current ? '' : 'text-fd-muted-foreground'}>{it}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-fd-border bg-fd-card/50 p-6 text-sm text-fd-muted-foreground">
          The detailed roadmap, with progress on every item, is in{' '}
          <a href={`${site.repo}/blob/master/ROADMAP.md`} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 font-medium text-fd-primary hover:underline">
            ROADMAP.md <ArrowRight className="size-3.5" />
          </a>
          . Want something sooner? Vote or suggest in{' '}
          <a href={`${site.repo}/discussions`} target="_blank" rel="noreferrer noopener" className="font-medium text-fd-primary hover:underline">
            GitHub Discussions
          </a>
          .
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
