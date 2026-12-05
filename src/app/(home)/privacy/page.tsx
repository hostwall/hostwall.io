import { Lock } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { d, PageHero } from '@/components/marketing';

export const metadata: Metadata = pageMeta({
  title: "Privacy",
  imageTitle: "Privacy Policy",
  description: "HostWall’s website has no tracking or cookies, and the HostWall software sends no telemetry. Your data stays on your server.",
  path: '/privacy/',
  eyebrow: "Privacy",
});

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <PageHero icon={<Lock />} eyebrow="Privacy" title="No tracking. No telemetry." lead="Short version: we don’t collect anything about you, on this site or in HostWall." />
      <section className="px-6 py-16">
        <div className="mx-auto max-w-3xl space-y-10 leading-relaxed text-fd-muted-foreground">
          <div>
            <h2 className="text-xl font-semibold text-fd-foreground">This website</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>No analytics, no advertising, no tracking pixels and no cookies set by us.</li>
              <li>Fonts are served from this site; no third-party scripts are loaded.</li>
              <li>Docs search runs on this site; your searches aren’t sent anywhere else.</li>
              <li>Like any web server, our hosting provider may keep short-lived access logs (IP address, page, time) for security and reliability. We don’t use them to profile visitors.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-fd-foreground">HostWall, the software</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>HostWall sends no telemetry, analytics or usage reports.</li>
              <li>It only connects to your apps, to Let’s Encrypt (or your own CA) for certificates, and to GitHub when you run an upgrade.</li>
              <li>
                Everything it records (attacks, requests, settings) stays in the database on your own server. You decide how long it is kept.{' '}
                <Link href={d('configuration')} className="text-fd-primary hover:underline">
                  Retention settings
                </Link>
                .
              </li>
              <li>Passwords, tokens and session cookies in requests are redacted before anything is stored.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-fd-foreground">GitHub</h2>
            <p className="mt-3">
              The code, issues, discussions and releases are on GitHub. When you use GitHub, its own privacy policy applies.
            </p>
          </div>
          <p className="text-sm">Questions? Ask in GitHub Discussions.</p>
        </div>
      </section>
    </main>
  );
}
