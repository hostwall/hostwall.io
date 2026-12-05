'use client';

import { Apple, Box, Check, Code2, Container, Copy, Info, Monitor, Terminal } from 'lucide-react';
import { type KeyboardEvent, type ReactNode, useRef, useState } from 'react';

export type Step = { title: string; body?: string; code?: string; lang?: 'sh' | 'powershell' };
export type Platform = {
  id: string;
  label: string;
  icon: 'linux' | 'docker' | 'apple' | 'windows' | 'binary' | 'source';
  badge?: string;
  summary: string;
  steps: Step[];
  facts: [string, string][];
  note?: string;
  docs: string;
};

const icons: Record<Platform['icon'], ReactNode> = {
  linux: <Terminal />,
  docker: <Container />,
  apple: <Apple />,
  windows: <Monitor />,
  binary: <Box />,
  source: <Code2 />,
};

export function CodeBlock({ code, lang = 'sh' }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="group relative min-w-0 overflow-hidden rounded-xl border border-fd-border bg-fd-muted/50">
      <div className="flex items-center justify-between border-b border-fd-border px-3 py-1.5">
        <span className="font-mono text-[11px] text-fd-muted-foreground">{lang}</span>
        <button
          type="button"
          aria-label={copied ? 'Copied' : 'Copy to clipboard'}
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-fd-muted-foreground transition hover:bg-fd-background hover:text-fd-foreground"
        >
          {copied ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function InstallPicker({ platforms }: { platforms: Platform[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = platforms[active];

  const onKey = (e: KeyboardEvent) => {
    const n = platforms.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (active + 1) % n;
    if (e.key === 'ArrowLeft') next = (active - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-fd-border bg-fd-card shadow-xl shadow-fd-primary/5">
      <div role="tablist" aria-label="Platform" onKeyDown={onKey} className="flex gap-1 overflow-x-auto border-b border-fd-border bg-fd-background/60 p-2">
        {platforms.map((pl, i) => {
          const on = i === active;
          return (
            <button
              key={pl.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`tab-${pl.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`panel-${pl.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition [&_svg]:size-4 ${
                on ? 'bg-fd-primary text-fd-primary-foreground shadow-sm' : 'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground'
              }`}
            >
              {icons[pl.icon]}
              {pl.label}
              {pl.badge && (
                <span className={`rounded-full px-1.5 py-px text-[10px] font-semibold ${on ? 'bg-white/20' : 'bg-fd-primary/10 text-fd-primary'}`}>{pl.badge}</span>
              )}
            </button>
          );
        })}
      </div>

      <div id={`panel-${p.id}`} role="tabpanel" aria-labelledby={`tab-${p.id}`} className="grid gap-8 p-6 md:p-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <p className="text-fd-muted-foreground">{p.summary}</p>
          <ol className="mt-6 space-y-6">
            {p.steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-4">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-fd-primary/10 text-sm font-semibold text-fd-primary">{i + 1}</span>
                <div className="min-w-0 flex-1 space-y-2.5">
                  <p className="pt-0.5 font-medium">{s.title}</p>
                  {s.body && <p className="text-sm leading-relaxed text-fd-muted-foreground">{s.body}</p>}
                  {s.code && <CodeBlock code={s.code} lang={s.lang} />}
                </div>
              </li>
            ))}
          </ol>
          {p.note && (
            <div className="mt-6 flex gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
              <Info className="mt-0.5 size-4 shrink-0" />
              <p>{p.note}</p>
            </div>
          )}
        </div>
        <aside className="h-fit space-y-4 rounded-2xl border border-fd-border bg-fd-background p-5">
          <p className="text-sm font-medium">At a glance</p>
          <dl className="space-y-3 text-sm">
            {p.facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-fd-muted-foreground">{k}</dt>
                <dd className="mt-0.5 break-words font-mono text-[12.5px]">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={p.docs} className="inline-flex text-sm font-medium text-fd-primary hover:underline">
            Full instructions →
          </a>
        </aside>
      </div>
    </div>
  );
}
