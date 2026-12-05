import { readFile } from 'node:fs/promises';
import path from 'node:path';

// `curl -fsSL https://www.hostwall.io/install | sh` — the script is synced
// from scripts/install.sh in the main repo at build time.
export const dynamic = 'force-static';

export async function GET() {
  const script = await readFile(path.join(process.cwd(), 'content', 'install.sh'), 'utf8');
  return new Response(script, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      // A browser downloads the file instead of showing it; `curl | sh`
      // ignores this header, so the one-line install keeps working.
      'Content-Disposition': 'attachment; filename="install.sh"',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
