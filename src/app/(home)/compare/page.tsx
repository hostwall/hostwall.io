import { Check, Scale, X } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, d, IconBox, PageHero, Section } from '@/components/marketing';

export const metadata: Metadata = pageMeta({
  title: "Compare",
  imageTitle: "HostWall vs SafeLine vs BunkerWeb: WAF Comparison",
  description: "Compare HostWall with SafeLine and BunkerWeb: how easy they are to install, what they need to run, what is open source and what costs extra.",
  path: '/compare/',
  eyebrow: "Compare",
});

type Cell = string | boolean;
const rows: [string, Cell, Cell, Cell][] = [
  ['Install', 'Script + Docker Compose', 'Docker, packages, Kubernetes', 'One command or one file'],
  ['Programs to run', '~7 containers', '3–4 services', '1'],
  ['Database', 'PostgreSQL', 'MariaDB / MySQL / PostgreSQL / SQLite', 'Built-in SQLite'],
  ['Runs on Windows and macOS', false, false, true],
  ['Open detection engine', false, true, true],
  ['Paid edition', 'Pro', 'Pro', 'None'],
  ['Backup', 'Database dump + files', 'Database dump', 'One file'],
  ['Rate limits', true, true, true],
  ['Country blocking', true, true, true],
  ['Bot challenges', true, true, 'Planned'],
];

const reasons: [ReactNode, string, string][] = [
  [<span key="1">1</span>, 'Lightest to run', 'One process and an embedded database. A small VPS is enough, with no Docker, no PostgreSQL and no Redis.'],
  [<span key="2">2</span>, 'Fully open', 'The detection engine, the dashboard and every feature are open source. Nothing is held back for a paid plan.'],
  [<span key="3">3</span>, 'Easiest to operate', 'Back up one file, upgrade with one signed command that rolls back on failure, configure in YAML or the dashboard.'],
];

export default function ComparePage() {
  const cell = (c: Cell, ours = false) =>
    typeof c === 'boolean' ? (
      c ? (
        <Check className={`mx-auto size-4 ${ours ? 'text-fd-primary' : 'text-emerald-500'}`} aria-label="Yes" />
      ) : (
        <X className="mx-auto size-4 text-fd-muted-foreground/60" aria-label="No" />
      )
    ) : (
      c
    );
  return (
    <main className="flex-1">
      <PageHero
        icon={<Scale />}
        eyebrow="Compare"
        title="Lighter, fully open, and free."
        lead="SafeLine and BunkerWeb are mature projects with more features today. HostWall is new, and built to be the easiest to run and the most open."
      />
      <Section eyebrow="Side by side" title="Self-hosted WAFs compared.">
        <div className="overflow-x-auto rounded-2xl border border-fd-border">
          <table className="w-full min-w-[680px] text-sm">
            <thead>
              <tr className="border-b border-fd-border bg-fd-card text-left">
                <th className="p-4 font-medium text-fd-muted-foreground" />
                <th className="p-4 text-center font-medium">SafeLine</th>
                <th className="p-4 text-center font-medium">BunkerWeb</th>
                <th className="bg-fd-primary/10 p-4 text-center font-semibold text-fd-primary">HostWall</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, a, b, c]) => (
                <tr key={label} className="border-b border-fd-border last:border-0">
                  <th className="p-4 text-left font-medium">{label}</th>
                  <td className="p-4 text-center text-fd-muted-foreground">{cell(a)}</td>
                  <td className="p-4 text-center text-fd-muted-foreground">{cell(b)}</td>
                  <td className="bg-fd-primary/5 p-4 text-center font-medium">{cell(c, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-fd-muted-foreground">
          Based on each project’s public documentation as of December 2026; details may have changed. Corrections are welcome on GitHub.
        </p>
      </Section>
      <Section eyebrow="Why HostWall" title="Three things we won’t compromise on." className="border-t border-fd-border bg-fd-card/30">
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map(([n, t, b]) => (
            <div key={t} className="rounded-2xl border border-fd-border bg-fd-background p-6">
              <IconBox>{n}</IconBox>
              <h3 className="mt-4 font-medium">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-fd-muted-foreground">
          Coming from ModSecurity or nginx? HostWall uses the same OWASP Core Rule Set, so your knowledge carries over. See the{' '}
          <Link href={d('faq')} className="text-fd-primary hover:underline">
            FAQ
          </Link>{' '}
          for more comparisons.
        </p>
      </Section>
      <CtaBand />
    </main>
  );
}
