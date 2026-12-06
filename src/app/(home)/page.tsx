import { LogoMark } from '@/components/logo';
import {
  ArrowRight,
  Ban,
  Bot,
  Briefcase,
  Check,
  CircleCheck,
  Code2,
  Eye,
  FileWarning,
  FolderOpen,
  Globe,
  Home,
  Lock,
  MessageSquareText,
  ScanSearch,
  Server,
  ShieldCheck,
  Skull,
  Sparkles,
  Store,
  Terminal,
  User,
  UserCheck,
  Zap,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CopyCommand } from '@/components/copy-command';
import {
  BrowserFrame,
  CtaBand,
  d,
  Faq,
  GitHubIcon,
  IconBox,
  PrimaryButton,
  Section,
  SecondaryButton,
  ThemedShot,
} from '@/components/marketing';
import { countNow } from '@/lib/features';
import { jsonLd, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({ title: site.title, description: site.description, path: '/', absolute: true });

function StructuredData() {
  const software = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: site.name,
    description: site.description,
    url: site.url,
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Linux, macOS, Windows',
    softwareVersion: '0.1',
    downloadUrl: `${site.url}/download/`,
    codeRepository: site.repo,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url };
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.text ?? (typeof f.a === 'string' ? f.a : '') },
    })),
  };
  return (
    <>
      <script {...jsonLd(software)} />
      <script {...jsonLd(website)} />
      <script {...jsonLd(faq)} />
    </>
  );
}

export default function HomePage() {
  return (
    <main className="flex-1">
      <StructuredData />
      <Hero />
      <TrustBar />
      <WhatItDoes />
      <Threats />
      <Steps />
      <Highlights />
      <Showcase />
      <Audience />
      <WhyFree />
      <HomeFaq />
      <CtaBand />
    </main>
  );
}

/* ------------------------------------------------------------------ hero */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-16 pb-14 text-center md:pt-24">
        <Link
          href="/roadmap"
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card/70 px-3 py-1 text-xs font-medium text-fd-muted-foreground backdrop-blur transition hover:text-fd-foreground"
        >
          <span className="rounded-full bg-fd-primary px-1.5 py-0.5 text-[10px] font-semibold text-fd-primary-foreground">v1.0</span>
          Stable release, free and open source
          <ArrowRight className="size-3" />
        </Link>
        <h1 className="text-gradient max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
          Stop hackers before they reach your website.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-balance text-fd-muted-foreground">
          HostWall is a free firewall that sits in front of your website. It blocks attacks, adds HTTPS for you and shows
          everything in a simple dashboard. The web application firewall that fits in one file.
        </p>
        <div className="mt-9 flex w-full flex-col items-center gap-4">
          <CopyCommand command={site.install} />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton href={d('quickstart')}>
              Get started <ArrowRight className="size-4" />
            </PrimaryButton>
            <SecondaryButton href={site.repo} external>
              <GitHubIcon className="size-4" /> Star on GitHub
            </SecondaryButton>
          </div>
          <p className="text-xs text-fd-muted-foreground">
            Linux, macOS and Windows · Docker optional ·{' '}
            <Link href="/download" className="underline underline-offset-4 hover:text-fd-foreground">
              all download options
            </Link>
          </p>
        </div>

        <BrowserFrame className="mt-16 w-full max-w-5xl" url="127.0.0.1:9443">
          <ThemedShot name="overview-tooltip" alt="HostWall dashboard overview with traffic chart and recent attacks" priority />
        </BrowserFrame>
      </div>
    </section>
  );
}

function TrustBar() {
  const items: [ReactNode, string, string][] = [
    [<Server key="s" />, '1 file', 'to install and back up'],
    [<Zap key="z" />, '~1–2 ms', 'added to a clean request'],
    [<Globe key="g" />, '512 MB', 'VPS is enough'],
    [<Sparkles key="sp" />, '$0', 'no paid edition, ever'],
  ];
  return (
    <section className="border-y border-fd-border bg-fd-card/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 px-6 md:grid-cols-4">
        {items.map(([icon, n, l]) => (
          <div key={l} className="flex items-center justify-center gap-3 px-4 py-7">
            <span className="text-fd-primary [&_svg]:size-5">{icon}</span>
            <div className="text-left">
              <p className="text-xl font-semibold tracking-tight">{n}</p>
              <p className="text-xs text-fd-muted-foreground">{l}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------- what it does */

function WhatItDoes() {
  return (
    <Section
      id="how"
      eyebrow="What is HostWall?"
      title="A security guard at your website’s front door."
      lead="Every visit goes through HostWall first. Normal visitors pass straight through to your app. Attacks are stopped at the door, and you see them in the dashboard."
      center
    >
      <FlowDiagram />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <Pillar icon={<ShieldCheck />} title="Blocks attacks" body="Hacking attempts like SQL injection and cross-site scripting are recognised by the widely used OWASP Core Rule Set, and stopped." />
        <Pillar icon={<Lock />} title="Adds HTTPS for you" body="Free certificates from Let’s Encrypt, set up and renewed automatically. No more expired-certificate warnings." />
        <Pillar icon={<Eye />} title="Shows what’s happening" body="A clear dashboard with every request and every attack, explained in plain language. Fix false alarms in one click." />
      </div>
    </Section>
  );
}

function Pillar({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-fd-border bg-fd-card p-6">
      <IconBox>{icon}</IconBox>
      <h3 className="mt-4 font-medium">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{body}</p>
    </div>
  );
}

function FlowDiagram() {
  return (
    <div className="rounded-3xl border border-fd-border bg-fd-card p-6 md:p-10" role="img" aria-label="Visitors and attackers reach HostWall. Visitors are passed to your app; attacks are blocked.">
      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1.1fr_auto_1fr]">
        {/* Who comes in */}
        <div className="flex flex-col gap-3">
          <FlowNode icon={<User />} tone="green" title="Visitor" sub="GET /products" />
          <FlowNode icon={<Skull />} tone="red" title="Attacker" sub="?id=1 OR 1=1" />
          <FlowNode icon={<Bot />} tone="amber" title="Scanner bot" sub="GET /.env" />
        </div>
        <Arrow />
        {/* HostWall */}
        <div className="relative rounded-2xl border-2 border-fd-primary/40 bg-fd-background p-5 text-center shadow-lg shadow-fd-primary/10">
          <LogoMark className="mx-auto mb-3 size-12" />
          <p className="font-semibold">HostWall</p>
          <ul className="mt-3 space-y-1.5 text-left text-xs text-fd-muted-foreground">
            <li className="flex items-center gap-2"><Lock className="size-3.5 text-fd-primary" /> HTTPS certificate</li>
            <li className="flex items-center gap-2"><ScanSearch className="size-3.5 text-fd-primary" /> Inspects every request</li>
            <li className="flex items-center gap-2"><Ban className="size-3.5 text-fd-primary" /> Blocks attacks</li>
            <li className="flex items-center gap-2"><Eye className="size-3.5 text-fd-primary" /> Logs everything</li>
          </ul>
        </div>
        <Arrow />
        {/* Results */}
        <div className="flex flex-col gap-3">
          <FlowNode icon={<CircleCheck />} tone="green" title="Your app" sub="gets only clean requests" />
          <FlowNode icon={<Ban />} tone="red" title="Blocked" sub="403, shown in the dashboard" />
          <FlowNode icon={<Ban />} tone="red" title="Blocked" sub="never reaches your app" />
        </div>
      </div>
    </div>
  );
}

function FlowNode({ icon, tone, title, sub }: { icon: ReactNode; tone: 'green' | 'red' | 'amber'; title: string; sub: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-fd-border bg-fd-background p-3 text-left">
      <IconBox tone={tone} size="sm">{icon}</IconBox>
      <div className="min-w-0">
        <p className="text-sm font-medium">{title}</p>
        <p className="truncate font-mono text-xs text-fd-muted-foreground">{sub}</p>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex justify-center text-fd-muted-foreground" aria-hidden="true">
      <ArrowRight className="size-6 rotate-90 md:rotate-0" />
    </div>
  );
}

/* --------------------------------------------------------------- threats */

function Threats() {
  const threats: [ReactNode, string, string][] = [
    [<FileWarning key="a" />, 'SQL injection', 'Tricks that try to read, change or delete your database.'],
    [<Code2 key="b" />, 'Cross-site scripting (XSS)', 'Scripts injected into your pages to steal your visitors’ logins.'],
    [<Terminal key="c" />, 'Command injection', 'Attempts to run commands on your server through your app.'],
    [<FolderOpen key="d" />, 'Path traversal', 'Requests for files they shouldn’t see, like passwords and config files.'],
    [<Bot key="e" />, 'Scanners and attack tools', 'Automated tools probing every site on the internet for weak spots.'],
    [<Globe key="f" />, 'Protocol attacks', 'Malformed requests used to sneak past other defences.'],
  ];
  return (
    <Section
      eyebrow="What it stops"
      title="The attacks that hit every website, every day."
      lead="Any site on the internet gets probed within minutes of going live. HostWall recognises these attacks and stops them, whatever your app is built with."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {threats.map(([icon, title, body]) => (
          <div key={title} className="flex gap-4 rounded-2xl border border-fd-border bg-fd-card p-5">
            <IconBox tone="red">{icon}</IconBox>
            <div>
              <h3 className="font-medium">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-fd-muted-foreground">{body}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-fd-muted-foreground">
        Works in front of any web app: WordPress, WooCommerce, Nextcloud, Node.js, PHP, Python, Go, static sites and more.
      </p>
    </Section>
  );
}

/* ----------------------------------------------------------------- steps */

function Steps() {
  const steps = [
    { icon: <Terminal />, title: 'Install', body: 'Run one command on your server. It installs HostWall and prints your first password.', code: site.install },
    { icon: <Globe />, title: 'Add your site', body: 'Sign in, enter your domain and where your app runs. HTTPS is set up automatically.', code: 'shop.example.com → localhost:3000' },
    { icon: <Eye />, title: 'Watch, then block', body: 'Your site starts in monitor mode: nothing is blocked yet. When you’re happy, switch to block.', code: 'Monitor  →  Block' },
  ];
  return (
    <Section
      eyebrow="How it works"
      title="Protected in three steps."
      lead="No rules to write and no security background needed. Most people are done in five minutes."
      className="border-y border-fd-border bg-fd-card/30"
    >
      <ol className="grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="flex min-w-0 flex-col rounded-2xl border border-fd-border bg-fd-background p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-fd-primary text-sm font-semibold text-fd-primary-foreground">{i + 1}</span>
              <span className="text-fd-muted-foreground [&_svg]:size-5">{s.icon}</span>
            </div>
            <h3 className="text-lg font-medium">{s.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-fd-muted-foreground">{s.body}</p>
            <p className="mt-5 truncate rounded-lg bg-fd-muted px-3 py-2 font-mono text-xs text-fd-muted-foreground">{s.code}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 text-center">
        <Link href={d('quickstart')} className="inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline">
          Follow the quickstart <ArrowRight className="size-4" />
        </Link>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------ highlights */

function Highlights() {
  const items: [ReactNode, string, string, string][] = [
    [<Eye key="1" />, 'Monitor first, then block', 'See what would be blocked without breaking anything, then switch with one click.', 'monitor-mode'],
    [<MessageSquareText key="2" />, '“Why was this blocked?”', 'Every attack explained in plain words: what it is, what matched and where.', 'dashboard/attacks'],
    [<UserCheck key="3" />, 'One-click “Allow this”', 'Fix a false alarm for just one field on one page. Everything else stays protected.', 'false-positives'],
    [<ScanSearch key="4" />, 'Every request, live', 'A request log with filters, timings and a cURL command to replay any request.', 'dashboard/requests'],
    [<Lock key="5" />, 'Automatic HTTPS', 'Certificates issued and renewed for you, with security headers on top.', 'https'],
    [<Server key="6" />, 'One file, no database server', 'Install, back up and upgrade a single file. Signed upgrades roll back on failure.', 'installation'],
  ];
  return (
    <Section
      id="features"
      eyebrow="Features"
      title="Everything you need. Nothing to assemble."
      lead={`${countNow} features ship today, with bot challenges, alerts and more coming next. All of it free.`}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([icon, title, body, doc]) => (
          <Link key={title} href={d(doc)} className="group rounded-2xl border border-fd-border bg-fd-card p-6 transition hover:border-fd-primary/40 hover:shadow-lg hover:shadow-fd-primary/5">
            <IconBox>{icon}</IconBox>
            <h3 className="mt-4 flex items-center gap-1.5 font-medium">
              {title}
              <ArrowRight className="size-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{body}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <SecondaryButton href="/features">
          See all features <ArrowRight className="size-4" />
        </SecondaryButton>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- showcase */

function Showcase() {
  const shots = [
    { name: 'attacks', title: 'Every attack, searchable', body: 'Filter by site, type, action or IP, and share a view by link.' },
    { name: 'attack-detail', title: 'Plain-language explanations', body: 'See what matched and where, then allow a false positive safely.' },
    { name: 'sites', title: 'Sites at a glance', body: 'Mode, certificate, app address and traffic for every site.' },
  ];
  return (
    <Section eyebrow="Dashboard" title="A dashboard anyone can use." lead="Light and dark themes, keyboard shortcuts, and it works on your phone. Built into HostWall, nothing extra to install.">
      <div className="grid gap-6 lg:grid-cols-3">
        {shots.map((s) => (
          <figure key={s.name} className="overflow-hidden rounded-2xl border border-fd-border bg-fd-card">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-fd-border">
              <ThemedShot name={s.name} alt={s.title} className="object-cover object-top" fill />
            </div>
            <figcaption className="p-5">
              <p className="font-medium">{s.title}</p>
              <p className="mt-1 text-sm text-fd-muted-foreground">{s.body}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- audience */

function Audience() {
  const who: [ReactNode, string, string][] = [
    [<Home key="1" />, 'Self-hosters and homelabs', 'Put Nextcloud, Home Assistant or your blog online without worrying about who is knocking.'],
    [<Code2 key="2" />, 'Developers and indie makers', 'Protect your side project or SaaS on a cheap VPS, with no cloud WAF bill.'],
    [<Briefcase key="3" />, 'Agencies and freelancers', 'One HostWall in front of all your clients’ sites, each with its own settings.'],
    [<Store key="4" />, 'Small businesses', 'Keep your shop and customer data safe, with a dashboard you don’t need training for.'],
  ];
  return (
    <Section eyebrow="Who it’s for" title="Built for people who run their own servers." lead="If you have a website on a server you control, HostWall is for you. No security team required.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {who.map(([icon, title, body]) => (
          <div key={title} className="rounded-2xl border border-fd-border bg-fd-card p-6">
            <IconBox tone="muted">{icon}</IconBox>
            <h3 className="mt-4 font-medium">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ free */

function WhyFree() {
  const points = [
    'Every feature on the roadmap ships in the free, open-source build',
    'The detection engine is open: read it, test it, improve it',
    'No telemetry, no accounts, no license keys',
    'Funded by sponsors and grants, never by limits in the product',
  ];
  return (
    <section className="px-6 py-20 md:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-fd-border bg-fd-card p-8 md:p-14">
        <div className="hero-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary">
              <Sparkles className="size-4" /> Free, for real
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">No paid edition. Ever.</h2>
            <p className="mt-4 text-fd-muted-foreground">
              Other self-hosted WAFs keep features for a Pro plan. HostWall doesn’t have one, and won’t.
            </p>
            <Link href="/compare" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline">
              Compare HostWall with other WAFs <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 rounded-xl border border-fd-border bg-fd-background/70 p-4 text-sm backdrop-blur">
                <Check className="mt-0.5 size-4 shrink-0 text-fd-primary" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- FAQ */

const faqItems: { q: string; a: ReactNode; text?: string }[] = [
  { q: 'What is a web application firewall (WAF)?', a: 'A WAF checks every request to your website and stops the ones that look like attacks, such as attempts to break into your database or inject scripts. A normal firewall only controls which ports are open; a WAF understands web traffic.' },
  { q: 'Do I need to know about security to use it?', a: 'No. HostWall comes with the OWASP Core Rule Set, which is maintained by security experts. You choose a site and a mode; the rules are already there. Start in monitor mode to see what would be blocked before anything is.' },
  {
    q: 'Will it break my website?',
    text: 'New sites start in monitor mode, which logs attacks without blocking anything. If a normal request is flagged, click Allow this to make an exception for just that field. Switch to block mode when you are confident.',
    a: (
      <>
        New sites start in <strong>monitor mode</strong>, which logs attacks without blocking anything. If a normal request is flagged, click{' '}
        <strong>Allow this</strong> to make an exception for just that field. Switch to block mode when you’re confident.{' '}
        <Link className="text-fd-primary underline" href={d('false-positives')}>Handling false positives</Link>.
      </>
    ),
  },
  { q: 'Will it slow my site down?', a: 'A clean request typically gets about 1–2 ms of extra processing. Images, scripts and styles skip inspection by default, and responses can be compressed, which often makes sites faster.' },
  { q: 'Do I still need nginx, Apache or Caddy?', a: 'No. HostWall is a complete reverse proxy with automatic HTTPS. It can also run behind your existing proxy or a CDN like Cloudflare if you prefer.' },
  { q: 'What do I need to run it?', a: 'A Linux server with 512 MB of RAM or more (any small VPS), ports 80 and 443 open, and a domain pointing at the server. It also runs on macOS and Windows, on x86-64 and ARM64, with or without Docker.' },
  { q: 'Does it work with Cloudflare?', a: 'Yes. Put HostWall behind Cloudflare or any CDN and tell it which proxies to trust, so it sees and logs the real visitor IP.' },
  { q: 'Is it ready for production?', a: 'Yes, v1.0 is the first stable release. Run new sites in monitor mode first, keep a backup (one command), and report anything odd on GitHub. Upgrades are signed and roll back by themselves if something goes wrong.' },
  { q: 'Is it really free?', a: 'Yes. There is no paid edition, no license key and no feature held back. The project is funded by sponsors and grants.' },
];

function HomeFaq() {
  const items = faqItems;
  return (
    <Section eyebrow="Questions" title="Frequently asked questions." center>
      <div className="mx-auto max-w-3xl">
        <Faq items={items} />
        <p className="mt-6 text-center text-sm text-fd-muted-foreground">
          More answers in the{' '}
          <Link href={d('faq')} className="text-fd-primary hover:underline">
            full FAQ
          </Link>
          .
        </p>
      </div>
    </Section>
  );
}
