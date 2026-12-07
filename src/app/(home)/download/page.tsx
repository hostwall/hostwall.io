import {
  ArrowRight,
  Check,
  Cpu,
  Download,
  ExternalLink,
  FileCheck2,
  Globe,
  HardDrive,
  KeyRound,
  LogIn,
  MemoryStick,
  Network,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CopyCommand } from '@/components/copy-command';
import { CodeBlock, InstallPicker, type Platform } from '@/components/install-picker';
import { d, IconBox, PageHero, Section } from '@/components/marketing';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: "Download",
  imageTitle: "Download HostWall for Linux, Docker, macOS and Windows",
  description: "Install HostWall in a minute with one command, or use Docker or a signed binary. Free open-source WAF for x86-64 and ARM64.",
  path: '/download/',
  eyebrow: "Download",
});

const releases = `${site.repo}/releases`;
const tunnel = 'ssh -L 9443:127.0.0.1:9443 you@your-server';

const platforms: Platform[] = [
  {
    id: 'linux',
    label: 'Linux',
    icon: 'linux',
    badge: 'Recommended',
    summary: 'The install script sets up everything on a Linux server with systemd: the binary, a service that starts on boot, and the data directory.',
    steps: [
      { title: 'Run the install script', body: 'As a normal user with sudo, or as root. You can read the script first.', code: site.install },
      { title: 'Get your first password', body: 'It is printed at the end of the install, and saved on the server:', code: 'sudo cat /var/lib/hostwall/initial-admin.txt' },
      { title: 'Open the dashboard', body: 'The dashboard is only on localhost. From your computer, open an SSH tunnel, then browse to https://localhost:9443 and sign in as admin.', code: tunnel },
    ],
    facts: [
      ['Supports', 'Ubuntu 22.04+, Debian 12+ and other Linux with systemd'],
      ['CPU', 'x86-64 (amd64), ARM64'],
      ['Binary', '/usr/local/bin/hostwall'],
      ['Config', '/etc/hostwall/hostwall.yaml'],
      ['Data', '/var/lib/hostwall'],
    ],
    note: 'Re-running the script upgrades HostWall. To remove it: curl -fsSL https://www.hostwall.io/install | sh -s -- uninstall (add --purge to delete the config and data too). Prefer your package manager? From v1.1, each release also has .deb and .rpm packages: sudo apt install ./hostwall_<version>_linux_amd64.deb',
    docs: d('installation/install-script'),
  },
  {
    id: 'docker',
    label: 'Docker',
    icon: 'docker',
    summary: 'A multi-arch image for amd64 and arm64. Your data lives in a volume, and the dashboard port is bound to localhost only.',
    steps: [
      {
        title: 'Start the container',
        code: `docker run -d --name hostwall \\
  --restart unless-stopped --stop-timeout 30 \\
  --log-opt max-size=10m --log-opt max-file=3 \\
  -p 80:80 -p 443:443 -p 443:443/udp \\
  -p 127.0.0.1:9443:9443 \\
  -v hostwall-data:/var/lib/hostwall \\
  ghcr.io/hostwall/hostwall:latest`,
      },
      { title: 'Get your first password', code: 'docker logs hostwall 2>&1 | grep "Initial password"' },
      { title: 'Open the dashboard', body: 'Through an SSH tunnel from your computer, then browse to https://localhost:9443.', code: tunnel },
    ],
    facts: [
      ['Image', 'ghcr.io/hostwall/hostwall'],
      ['Platforms', 'linux/amd64, linux/arm64'],
      ['Tags', 'latest, 1.0, 1.0.0'],
      ['Volume', '/var/lib/hostwall'],
      ['CLI', 'docker exec hostwall hostwall …'],
    ],
    note: 'Prefer Docker Compose? A ready compose.yaml, including how to reach an app on the same host, is in the Docker guide.',
    docs: d('installation/docker'),
  },
  {
    id: 'macos',
    label: 'macOS',
    icon: 'apple',
    summary: 'Good for trying HostWall or protecting apps on a Mac. The install script installs only the binary.',
    steps: [
      { title: 'Install the binary', code: site.install },
      { title: 'Run HostWall', body: 'It prints the dashboard address and your first password.', code: 'sudo hostwall run' },
      { title: 'Open the dashboard', body: 'Browse to https://127.0.0.1:9443 and sign in as admin.' },
    ],
    facts: [
      ['CPU', 'Apple silicon, Intel'],
      ['Config', '/usr/local/etc/hostwall/hostwall.yaml'],
      ['Data', '/usr/local/var/hostwall'],
    ],
    note: 'There is no launchd service yet, so HostWall runs while the terminal is open.',
    docs: d('installation/windows-macos'),
  },
  {
    id: 'windows',
    label: 'Windows',
    icon: 'windows',
    summary: 'Download the zip and install HostWall as a Windows service that starts with Windows, or run it in a PowerShell window to try it.',
    steps: [
      { title: 'Download and unzip', body: 'Get hostwall_<version>_windows_amd64.zip (or arm64) from the releases page, and unzip it to C:\\hostwall.' },
      { title: 'Install the service', body: 'In PowerShell as Administrator (v1.1 and later). To only try it, run .\\hostwall.exe run instead.', code: 'cd C:\\hostwall\n.\\hostwall.exe service install', lang: 'powershell' },
      { title: 'Open the firewall', body: 'Let visitors reach ports 80 and 443.', code: 'New-NetFirewallRule -DisplayName "HostWall" -Direction Inbound -Protocol TCP -LocalPort 80,443 -Action Allow', lang: 'powershell' },
      { title: 'Open the dashboard', body: 'Browse to https://127.0.0.1:9443. The first password is in C:\\ProgramData\\hostwall\\data\\initial-admin.txt.' },
    ],
    facts: [
      ['CPU', 'x86-64, ARM64'],
      ['Config', 'C:\\ProgramData\\hostwall\\hostwall.yaml'],
      ['Data', 'C:\\ProgramData\\hostwall\\data'],
    ],
    note: 'The service restarts by itself if it stops, logs to C:\\ProgramData\\hostwall\\hostwall.log, and is controlled with hostwall service start, stop, status and uninstall.',
    docs: d('installation/windows-macos'),
  },
  {
    id: 'binary',
    label: 'Manual',
    icon: 'binary',
    summary: 'Download the archive yourself, check the signature, and install it. For servers without systemd, or if you prefer not to pipe a script to sh.',
    steps: [
      {
        title: 'Download the archive and checksums',
        code: `VERSION=v1.0.0
ARCH=amd64     # or arm64
BASE="${releases}/download/$VERSION"
curl -fLO "$BASE/hostwall_\${VERSION#v}_linux_\${ARCH}.tar.gz"
curl -fLO "$BASE/checksums.txt"
curl -fLO "$BASE/checksums.txt.sig"`,
      },
      { title: 'Check the archive', body: 'After verifying the signature on checksums.txt (see below):', code: 'sha256sum -c checksums.txt --ignore-missing' },
      {
        title: 'Install',
        code: `tar -xzf "hostwall_\${VERSION#v}_linux_\${ARCH}.tar.gz"
sudo install -m 0755 hostwall /usr/local/bin/hostwall
hostwall version`,
      },
    ],
    facts: [
      ['Archives', 'tar.gz (Linux, macOS), zip (Windows)'],
      ['Includes', 'binary, example config, systemd unit'],
    ],
    docs: d('installation/manual'),
  },
  {
    id: 'source',
    label: 'Source',
    icon: 'source',
    summary: 'Build it yourself. No C compiler is needed, and the dashboard is built in.',
    steps: [
      {
        title: 'Clone and build',
        body: 'Needs Go 1.27.4 or newer.',
        code: `git clone ${site.repo}.git
cd hostwall
make build`,
      },
      { title: 'Try it locally', body: 'Without a domain or certificates, using the local example config:', code: './bin/hostwall run --config examples/local/hostwall.yaml' },
    ],
    facts: [
      ['Needs', 'Go 1.27.4+'],
      ['Output', 'bin/hostwall'],
      ['Cross-compile', 'GOOS=linux GOARCH=arm64 make build'],
    ],
    docs: d('installation/manual'),
  },
];

export default function DownloadPage() {
  return (
    <main className="flex-1">
      <PageHero
        icon={<Download />}
        eyebrow="Download"
        title="Get HostWall running in a minute."
        lead="One file for Linux, macOS and Windows, on x86‑64 and ARM64. Free, open source, and signed."
      >
        <CopyCommand command={site.install} />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-fd-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-4 text-emerald-500" /> Linux and macOS
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-4 text-emerald-500" /> Signed releases
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-4 text-emerald-500" /> No account needed
          </span>
          <a href={releases} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 font-medium text-fd-primary hover:underline">
            All releases <ExternalLink className="size-3.5" />
          </a>
        </div>
      </PageHero>

      <Section eyebrow="Install" title="Choose your platform." lead="Each option takes a few minutes. Not sure? Use Linux on a small VPS." center>
        <InstallPicker platforms={platforms} />
      </Section>

      <Section eyebrow="Before you start" title="What you need." className="border-y border-fd-border bg-fd-card/30" center>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Req icon={<Cpu />} title="1 vCPU" body="x86-64 or ARM64. 2 vCPU for busy sites." />
          <Req icon={<MemoryStick />} title="512 MB RAM" body="1 GB recommended for many sites." />
          <Req icon={<HardDrive />} title="100 MB disk" body="Plus room for logs. 1 GB recommended." />
          <Req icon={<Network />} title="Ports 80 and 443" body="Open to the internet, plus UDP 443 for HTTP/3. Keep 9443 closed." />
        </div>
        <div className="mt-4 flex flex-col items-center gap-4 rounded-2xl border border-fd-border bg-fd-background p-5 text-sm sm:flex-row sm:text-left">
          <IconBox tone="muted">
            <Globe />
          </IconBox>
          <p className="flex-1 text-center text-fd-muted-foreground sm:text-left">
            <span className="font-medium text-fd-foreground">A domain</span> with an A record pointing at the server, so HostWall can get an HTTPS certificate. Without one, it
            still works over plain HTTP.
          </p>
          <Link href={d('requirements')} className="inline-flex shrink-0 items-center gap-1.5 font-medium text-fd-primary hover:underline">
            Full requirements <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      <Section eyebrow="Next steps" title="After installing." center>
        <ol className="grid gap-4 text-left md:grid-cols-3">
          {(
            [
              [<LogIn key="1" />, 'Sign in', 'Open the dashboard through an SSH tunnel and choose your own password. Turn on two-factor sign-in.', 'first-sign-in'],
              [<Globe key="2" />, 'Add a site', 'Enter your domain and your app’s address. HTTPS is set up automatically.', 'add-a-site'],
              [<ShieldCheck key="3" />, 'Monitor, then block', 'Watch what would be blocked for a few days, allow false alarms, then switch to block.', 'monitor-mode'],
            ] as [ReactNode, string, string, string][]
          ).map(([icon, t, b, p], i) => (
            <li key={t}>
              <Link href={d(p)} className="group flex h-full flex-col rounded-2xl border border-fd-border bg-fd-card p-6 transition hover:border-fd-primary/40 hover:shadow-lg hover:shadow-fd-primary/5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-fd-primary text-sm font-semibold text-fd-primary-foreground">{i + 1}</span>
                  <span className="text-fd-primary [&_svg]:size-5">{icon}</span>
                </div>
                <p className="mt-4 flex items-center gap-1.5 font-medium">
                  {t}
                  <ArrowRight className="size-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">{b}</p>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Trust" title="Verify what you download." className="border-y border-fd-border bg-fd-card/30" center>
        <div className="grid gap-6 text-left lg:grid-cols-2">
          <div className="flex min-w-0 flex-col rounded-2xl border border-fd-border bg-fd-background p-6">
            <div className="flex items-center gap-3">
              <IconBox tone="green">
                <KeyRound />
              </IconBox>
              <h3 className="font-medium">Signed checksums</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
              Every release’s <code className="text-fd-foreground">checksums.txt</code> is signed with HostWall’s Ed25519 release key. The same key is built into HostWall, so{' '}
              <code className="text-fd-foreground">hostwall upgrade</code> refuses anything not signed by it.
            </p>
            <p className="mt-4 text-xs text-fd-muted-foreground">Public key</p>
            <div className="mt-1.5">
              <CodeBlock code="jxTCWQHoP2KGk/tVpa3V/1V3d7Dg4dyn7itVe8XuMKY=" lang="ed25519" />
            </div>
          </div>
          <div className="flex min-w-0 flex-col rounded-2xl border border-fd-border bg-fd-background p-6">
            <div className="flex items-center gap-3">
              <IconBox tone="green">
                <FileCheck2 />
              </IconBox>
              <h3 className="font-medium">Build provenance</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
              Releases are built by GitHub Actions and carry build-provenance attestations, so you can check any file came from this repository’s release workflow:
            </p>
            <div className="mt-4">
              <CodeBlock code="gh attestation verify hostwall_1.0.0_linux_amd64.tar.gz --repo hostwall/hostwall" />
            </div>
            <Link href={d('installation/manual')} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline">
              How to verify a download <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </Section>

      <Section eyebrow="Maintain" title="Upgrade and uninstall." center>
        <div className="grid gap-6 text-left lg:grid-cols-2">
          <div className="flex min-w-0 flex-col rounded-2xl border border-fd-border bg-fd-card p-6">
            <div className="flex items-center gap-3">
              <IconBox>
                <RefreshCw />
              </IconBox>
              <h3 className="font-medium">Upgrade</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
              Downloads the latest release, checks its signature, restarts the service, and rolls back if the new version isn’t healthy within 45 seconds.
            </p>
            <div className="mt-4">
              <CodeBlock code={'sudo hostwall upgrade --check   # only check\nsudo hostwall upgrade'} />
            </div>
            <Link href={d('upgrading')} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline">
              Upgrading <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="flex min-w-0 flex-col rounded-2xl border border-fd-border bg-fd-card p-6">
            <div className="flex items-center gap-3">
              <IconBox tone="muted">
                <Trash2 />
              </IconBox>
              <h3 className="font-medium">Uninstall (Linux)</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
              Take a backup first if you might want your data back:{' '}
              <code className="text-fd-foreground">sudo hostwall backup --out /tmp/hostwall-backup.tar.gz</code>
            </p>
            <div className="mt-4">
              <CodeBlock
                code={`sudo systemctl disable --now hostwall
sudo rm /etc/systemd/system/hostwall.service
sudo systemctl daemon-reload
sudo rm /usr/local/bin/hostwall
sudo rm -rf /etc/hostwall /var/lib/hostwall
sudo userdel hostwall`}
              />
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}

function Req({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-fd-border bg-fd-background p-5 text-left">
      <IconBox>{icon}</IconBox>
      <p className="mt-3 font-semibold">{title}</p>
      <p className="mt-1 text-sm text-fd-muted-foreground">{body}</p>
    </div>
  );
}
