# HostWall website

The source of [www.hostwall.io](https://www.hostwall.io): the landing page and the docs at [/docs/v1/](https://www.hostwall.io/docs/v1/introduction/).

Built with [Next.js](https://nextjs.org), [Fumadocs](https://fumadocs.dev) and [Tailwind CSS](https://tailwindcss.com).

> The docs **text** lives in the main repository, in [`hostwall/hostwall/docs`](https://github.com/hostwall/hostwall/tree/master/docs), so a change to HostWall and its docs land in the same pull request. This repo holds the site: design, navigation and build.

## Develop

Needs Node.js 20.9 or later.

```sh
git clone https://github.com/hostwall/hostwall.io hostwall-website
cd hostwall-website
npm install
npm run dev        # http://localhost:3000
```

`npm run dev` and `npm run build` first run `npm run sync`, which pulls the docs from the main repo:

1. `HOSTWALL_REPO_DIR`, if set (a local checkout of `hostwall/hostwall`);
2. otherwise `../hostwall`, if you cloned both repos side by side;
3. otherwise a shallow `git clone` of `HOSTWALL_REPO_URL` at `HOSTWALL_REF` (default `main`).

The sync writes generated files you should not edit or commit: `content/docs/` (Markdown + sidebar `meta.json`), `content/install.sh` and `public/images/`.

## Layout

| Path | What |
| --- | --- |
| `docs.config.json` | The docs sidebar: every page, its URL, its source file in the main repo and which `##` sections it holds |
| `scripts/sync-docs.mjs` | Turns the main repo's `docs/*.md` into Fumadocs content: splits pages, rewrites links, converts GitHub alerts to callouts; fails on broken links |
| `src/app/(home)/` | Landing page |
| `src/app/docs/v1/` | Docs layout and pages |
| `src/app/install/route.ts` | Serves the install script at `/install` as `text/plain` |
| `src/app/api/search/` | Docs search (built-in, no external service) |

### Add or move a docs page

1. Write or edit the Markdown in `hostwall/hostwall/docs/`.
2. Add the page to `docs.config.json` here (title, path, source, description).
3. `npm run sync` must pass with no warnings.

### A new docs version

Copy `src/app/docs/v1` to `v2`, point the new route at a second collection synced from a release tag, and add a version switcher. Old URLs keep working.

## Deploy

Any host that runs Next.js works. On Vercel: import the repo, keep the defaults (`npm run build`), and the sync clones the main repo during the build. Set `HOSTWALL_REF` to build docs from a tag.

`/install` must stay reachable as plain text: the README and the docs tell people to run `curl -fsSL https://www.hostwall.io/install | sh`.

## License

[MIT](LICENSE). The docs content is covered by the main repository's license.
