import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CopyCommand } from '@/components/copy-command';
import { site } from '@/lib/site';

/** d builds a docs URL: d('quickstart') -> /docs/v1/quickstart/ */
export const d = (p: string) => `/docs/${site.version}/${p}/`;

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  center,
  className = '',
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 px-6 py-20 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
          {eyebrow && <p className="mb-3 text-sm font-medium text-fd-primary">{eyebrow}</p>}
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
          {lead && <p className="mt-4 text-fd-muted-foreground text-balance">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** PageHero is the header of an inner page (Features, Download...). */
export function PageHero({ icon, eyebrow, title, lead, children }: { icon?: ReactNode; eyebrow: string; title: ReactNode; lead: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-fd-border">
      <div className="hero-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-16 pb-14 text-center md:pt-24 md:pb-20">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-fd-primary/20 bg-fd-primary/10 px-3 py-1 text-sm font-medium text-fd-primary [&_svg]:size-4">
          {icon}
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-fd-muted-foreground text-balance">{lead}</p>
        {children && <div className="mt-8 flex w-full flex-col items-center">{children}</div>}
      </div>
    </section>
  );
}

export function IconBox({ children, tone = 'primary', size = 'md' }: { children: ReactNode; tone?: 'primary' | 'red' | 'green' | 'amber' | 'muted'; size?: 'sm' | 'md' | 'lg' }) {
  const tones = {
    primary: 'bg-fd-primary/10 text-fd-primary border-fd-primary/20',
    red: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
    green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    muted: 'bg-fd-muted text-fd-muted-foreground border-fd-border',
  };
  const sizes = { sm: 'size-8 rounded-lg [&_svg]:size-4', md: 'size-10 rounded-xl [&_svg]:size-5', lg: 'size-14 rounded-2xl [&_svg]:size-7' };
  return <span className={`inline-flex shrink-0 items-center justify-center border ${tones[tone]} ${sizes[size]}`}>{children}</span>;
}

export type Status = 'now' | 'next' | 'later';

export function StatusBadge({ status }: { status: Status }) {
  if (status === 'now')
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
        <span className="size-1.5 rounded-full bg-current" /> Available
      </span>
    );
  return (
    <span className="inline-flex items-center rounded-full bg-fd-muted px-2 py-0.5 text-[11px] font-medium text-fd-muted-foreground">
      {status === 'next' ? 'Coming in v0.2' : 'Planned'}
    </span>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground shadow-sm transition hover:opacity-90"
    >
      {children}
    </Link>
  );
}

export function SecondaryButton({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const cls = 'inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-background px-4 py-2.5 text-sm font-medium transition hover:bg-fd-accent';
  return external ? (
    <a href={href} target="_blank" rel="noreferrer noopener" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** CtaBand closes a page with the install command. */
export function CtaBand({ title = 'Protect your first site in five minutes.', lead = 'One command on a fresh server. Monitor mode first, so nothing breaks.' }: { title?: string; lead?: string }) {
  return (
    <section className="px-6 pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-fd-border bg-fd-card px-6 py-14 text-center md:px-14">
        <div className="hero-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative flex flex-col items-center">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-fd-muted-foreground">{lead}</p>
          <div className="mt-8 flex w-full justify-center">
            <CopyCommand command={site.install} />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <PrimaryButton href={d('quickstart')}>
              Read the quickstart <ArrowRight className="size-4" />
            </PrimaryButton>
            <SecondaryButton href="/download">Other ways to install</SecondaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BrowserFrame({ url, className = '', children }: { url: string; className?: string; children: ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-fd-border bg-fd-card shadow-2xl shadow-fd-primary/10 ${className}`}>
      <div className="flex items-center gap-2 border-b border-fd-border px-4 py-3">
        <span className="size-3 rounded-full bg-red-400/80" />
        <span className="size-3 rounded-full bg-amber-400/80" />
        <span className="size-3 rounded-full bg-emerald-400/80" />
        <span className="mx-auto rounded-md bg-fd-muted px-3 py-0.5 font-mono text-xs text-fd-muted-foreground">{url}</span>
        <span className="w-12" />
      </div>
      {children}
    </div>
  );
}

/** ThemedShot is a screenshot that follows the site theme (name-light.png / name-dark.png). */
export function ThemedShot({ name, alt, className = '', fill, priority }: { name: string; alt: string; className?: string; fill?: boolean; priority?: boolean }) {
  const size = fill ? { fill: true, sizes: '(min-width: 1024px) 33vw, 100vw' } : { width: 1440, height: 900, sizes: '(min-width: 1024px) 1024px, 100vw' };
  return (
    <>
      <Image src={`/images/${name}-light.png`} alt={alt} className={`dark:hidden ${className}`} priority={priority} {...size} />
      <Image src={`/images/${name}-dark.png`} alt={alt} className={`hidden dark:block ${className}`} priority={priority} {...size} />
    </>
  );
}

export function GitHubIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

/** Faq renders questions as native disclosure widgets (works without JS). */
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="divide-y divide-fd-border overflow-hidden rounded-2xl border border-fd-border bg-fd-card">
      {items.map((it) => (
        <details key={it.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
            {it.q}
            <span className="text-xl leading-none text-fd-muted-foreground transition group-open:rotate-45">+</span>
          </summary>
          <div className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
