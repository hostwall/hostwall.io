import { ArrowRight, LayoutGrid } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { CtaBand, d, IconBox, PageHero, StatusBadge } from '@/components/marketing';
import { countNow, featureGroups } from '@/lib/features';

export const metadata: Metadata = pageMeta({
  title: "Features",
  imageTitle: "HostWall Features: WAF, Automatic HTTPS and Dashboard",
  description: "Everything HostWall does: OWASP rule protection, monitor mode, automatic HTTPS, a live request log, one-click exceptions and signed upgrades. All free.",
  path: '/features/',
  eyebrow: "Features",
});

export default function FeaturesPage() {
  const total = featureGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <main className="flex-1">
      <PageHero
        icon={<LayoutGrid />}
        eyebrow="Features"
        title="Everything HostWall does, in one place."
        lead={`${countNow} features ship in v1.0 today. The other ${total - countNow} are on the roadmap, and every one of them will be free.`}
      >
        <nav aria-label="Feature groups" className="flex flex-wrap justify-center gap-2">
          {featureGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3.5 py-1.5 text-sm text-fd-muted-foreground transition hover:border-fd-primary/40 hover:text-fd-foreground [&_svg]:size-4"
            >
              {g.icon}
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {featureGroups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-20 px-6 py-16 md:py-20 ${gi % 2 ? 'bg-fd-card/30' : ''}`}>
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex items-start gap-4">
              <IconBox size="lg">{g.icon}</IconBox>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{g.title}</h2>
                <p className="mt-2 max-w-2xl text-fd-muted-foreground">{g.lead}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((f) => {
                const inner = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <IconBox tone={f.status === 'now' ? 'primary' : 'muted'}>{f.icon}</IconBox>
                      <StatusBadge status={f.status} />
                    </div>
                    <h3 className="mt-4 flex items-center gap-1.5 font-medium">
                      {f.title}
                      {f.doc && <ArrowRight className="size-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{f.body}</p>
                  </>
                );
                const cls = `group rounded-2xl border border-fd-border bg-fd-background p-6 transition ${f.doc ? 'hover:border-fd-primary/40 hover:shadow-lg hover:shadow-fd-primary/5' : ''} ${f.status === 'now' ? '' : 'opacity-90'}`;
                return f.doc ? (
                  <Link key={f.title} href={d(f.doc)} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <div key={f.title} className={cls}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="px-6 py-16 text-center">
        <p className="text-fd-muted-foreground">
          Missing something?{' '}
          <Link href="/roadmap" className="font-medium text-fd-primary hover:underline">
            See the roadmap
          </Link>{' '}
          or{' '}
          <a href="https://github.com/hostwall/hostwall/discussions" target="_blank" rel="noreferrer noopener" className="font-medium text-fd-primary hover:underline">
            suggest a feature
          </a>
          .
        </p>
      </section>
      <CtaBand />
    </main>
  );
}
