import { site } from '@/lib/site';
import { source } from '@/lib/source';

// /llms.txt: a plain-text map of the site for AI assistants and search
// (https://llmstxt.org).
export const dynamic = 'force-static';

export function GET() {
  const docs = source
    .getPages()
    .map((p) => `- [${p.data.title}](${site.url}${p.url}/)${p.data.description ? `: ${p.data.description}` : ''}`)
    .join('\n');
  const body = `# ${site.name}

> ${site.description}

HostWall is one binary that combines a reverse proxy, the OWASP Core Rule Set (on the Coraza engine), automatic HTTPS with Let's Encrypt, built-in SQLite and a web dashboard. It runs on Linux, macOS and Windows (x86-64 and ARM64). It is free and open source, with no paid edition.

Install: \`${site.install}\`

## Pages

- [Features](${site.url}/features/): everything HostWall does, and what is planned
- [Download](${site.url}/download/): install on Linux, Docker, macOS, Windows, or from source
- [Compare](${site.url}/compare/): HostWall compared with other self-hosted WAFs
- [Roadmap](${site.url}/roadmap/): what is coming in v0.2, v0.3 and v1.0
- [Security](${site.url}/security/): security defaults and vulnerability reporting
- [Source code](${site.repo})

## Docs

${docs}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
