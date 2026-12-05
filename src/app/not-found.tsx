import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { ArrowRight, BookOpen, Compass, Download, Home } from 'lucide-react';
import Link from 'next/link';
import { Footer } from '@/components/footer';
import { d } from '@/components/marketing';
import { baseOptions } from '@/lib/layout.shared';

export default function NotFound() {
  const links = [
    { href: '/', icon: <Home />, title: 'Home', body: 'What HostWall is and how it works' },
    { href: d('introduction'), icon: <BookOpen />, title: 'Docs', body: 'Guides and reference' },
    { href: '/download', icon: <Download />, title: 'Download', body: 'Install HostWall' },
    { href: '/features', icon: <Compass />, title: 'Features', body: 'Everything HostWall does' },
  ];
  return (
    <HomeLayout {...baseOptions()}>
      <main className="relative flex flex-1 flex-col items-center overflow-hidden px-6 py-24 text-center">
        <div className="hero-bg pointer-events-none absolute inset-0 -z-10" />
        <p className="font-mono text-sm text-fd-primary">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">This page didn’t make it past the firewall.</h1>
        <p className="mt-4 max-w-md text-fd-muted-foreground">The page you’re looking for doesn’t exist or has moved. Try one of these:</p>
        <div className="mt-10 grid w-full max-w-3xl gap-4 sm:grid-cols-2">
          {links.map((l) => (
            <Link key={l.title} href={l.href} className="group flex items-center gap-4 rounded-2xl border border-fd-border bg-fd-card p-5 text-left transition hover:border-fd-primary/40">
              <span className="text-fd-primary [&_svg]:size-5">{l.icon}</span>
              <span className="flex-1">
                <span className="block font-medium">{l.title}</span>
                <span className="block text-sm text-fd-muted-foreground">{l.body}</span>
              </span>
              <ArrowRight className="size-4 text-fd-muted-foreground transition group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </HomeLayout>
  );
}
