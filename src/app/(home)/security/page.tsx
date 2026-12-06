import { ArrowRight, Bug, EyeOff, Fingerprint, KeyRound, Lock, PackageCheck, ShieldAlert, ShieldCheck, ShieldHalf } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { d, IconBox, PageHero, Section } from '@/components/marketing';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: "Security",
  imageTitle: "Security and Vulnerability Reporting",
  description: "How HostWall keeps itself and your data safe, and how to report a security vulnerability privately.",
  path: '/security/',
  eyebrow: "Security",
});

const defaults: [ReactNode, string, string][] = [
  [<Lock key="1" />, 'Dashboard on localhost', 'The dashboard listens on 127.0.0.1 by default, over HTTPS. You reach it through an SSH tunnel, so it is never on the open internet unless you decide so.'],
  [<KeyRound key="2" />, 'No default password', 'A random admin password is created at first start and must be changed at first sign-in. Passwords are stored as bcrypt hashes.'],
  [<Fingerprint key="3" />, 'Two-factor sign-in', 'Authenticator-app codes for every sign-in, with rate limits per IP and per user against password guessing.'],
  [<ShieldHalf key="4" />, 'Secrets redacted', 'Passwords, tokens and session cookies in requests are removed before an attack or request is stored.'],
  [<PackageCheck key="5" />, 'Signed releases', 'Release checksums are signed with Ed25519. `hostwall upgrade` refuses anything unsigned and rolls back a failed update.'],
  [<EyeOff key="6" />, 'No telemetry', 'HostWall never phones home. It only connects to your apps, Let’s Encrypt, and GitHub when you upgrade.'],
];

export default function SecurityPage() {
  return (
    <main className="flex-1">
      <PageHero
        icon={<ShieldCheck />}
        eyebrow="Security"
        title="Security software has to be secure itself."
        lead="HostWall is locked down by default, and we treat reports against it as top priority."
      />
      <Section eyebrow="Secure by default" title="What HostWall does out of the box.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {defaults.map(([icon, t, b]) => (
            <div key={t} className="rounded-2xl border border-fd-border bg-fd-card p-6">
              <IconBox>{icon}</IconBox>
              <h3 className="mt-4 font-medium">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Report a vulnerability" title="Found a security problem?" className="border-y border-fd-border bg-fd-card/30">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-2xl border border-fd-border bg-fd-background p-6 md:p-8">
            <div className="flex items-center gap-3">
              <IconBox tone="red">
                <ShieldAlert />
              </IconBox>
              <h3 className="text-lg font-medium">Report it privately</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-fd-muted-foreground">
              Please <strong className="text-fd-foreground">don’t open a public issue</strong>. Use GitHub’s private vulnerability reporting. Tell us what
              you found, how to reproduce it, and the impact you expect.
            </p>
            <a
              href={`${site.repo}/security/advisories/new`}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Report a vulnerability <ArrowRight className="size-4" />
            </a>
            <ul className="mt-6 space-y-2 text-sm text-fd-muted-foreground">
              <li>
                Acknowledgement within <strong className="text-fd-foreground">2 working days</strong>
              </li>
              <li>
                Assessment within <strong className="text-fd-foreground">7 days</strong>
              </li>
              <li>A fix and advisory as soon as possible, crediting you unless you prefer otherwise</li>
            </ul>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-fd-border bg-fd-background p-6">
              <h3 className="font-medium">In scope</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-fd-muted-foreground">
                <li>Bypasses: requests that should be blocked but get through</li>
                <li>Attacks on HostWall itself: code execution, crashes, auth flaws</li>
                <li>Leaks of secrets, certificates or logged data</li>
                <li>Release signing, the install script or upgrades</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-fd-border bg-fd-background p-6">
              <h3 className="flex items-center gap-2 font-medium">
                <Bug className="size-4 text-fd-muted-foreground" /> Not security issues
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
                A payload the current paranoia level doesn’t catch, or a false positive: please{' '}
                <a href={`${site.repo}/issues/new/choose`} target="_blank" rel="noreferrer noopener" className="text-fd-primary hover:underline">
                  open an issue
                </a>
                . Network-layer DDoS needs a CDN in front;{' '}
                <Link href={d('cloudflare')} className="text-fd-primary hover:underline">
                  see the guide
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
        <p className="mt-6 text-sm text-fd-muted-foreground">
          Until v1.0, only the latest release gets security fixes. The full policy is in{' '}
          <a href={`${site.repo}/blob/master/SECURITY.md`} target="_blank" rel="noreferrer noopener" className="text-fd-primary hover:underline">
            SECURITY.md
          </a>
          .
        </p>
      </Section>
    </main>
  );
}
