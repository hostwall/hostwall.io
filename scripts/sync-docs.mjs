#!/usr/bin/env node
// Pulls the HostWall docs from the main repository (docs/*.md is the source
// of truth) and turns them into Fumadocs content for this site.
//
//   npm run sync
//
// Where the docs come from, in order:
//   1. HOSTWALL_REPO_DIR, a local checkout of hostwall/hostwall
//   2. ../hostwall, when this repo sits next to it
//   3. a shallow git clone of HOSTWALL_REPO_URL at HOSTWALL_REF (default main)
//   4. if none of those work, the copy already committed in content/ and
//      public/images/ is used as is
//
// docs.config.json lists every page: its URL path, its source file and
// (optionally) which "## " sections of that file it holds. Output:
//   content/docs/**/*.md + meta.json   (generated, committed as a fallback)
//   public/images/*                    (screenshots from docs/images)
//   content/install.sh                 (served at /install)

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(fs.readFileSync(path.join(HERE, 'docs.config.json'), 'utf8'));
const BASE = `/docs/${cfg.version}/`;
const urlFor = (p) => `${BASE}${p}/`;

// ---------------------------------------------------------------- find the repo

function findRepo() {
  const candidates = [process.env.HOSTWALL_REPO_DIR, path.resolve(HERE, '..', 'hostwall')].filter(Boolean);
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'docs', 'introduction.md'))) return dir;
  }
  const dir = path.join(HERE, '.cache', 'hostwall');
  const url = process.env.HOSTWALL_REPO_URL || `${cfg.repo}.git`;
  const ref = process.env.HOSTWALL_REF || cfg.branch;
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dir), { recursive: true });
  console.log(`Cloning ${url} (${ref})…`);
  try {
    execFileSync('git', ['clone', '--depth', '1', '--branch', ref, url, dir], { stdio: 'inherit' });
  } catch (err) {
    // The main repo can't be reached (not public yet, or no network): build
    // from the copy of the docs committed in content/ and public/images/.
    if (fs.existsSync(path.join(HERE, 'content', 'docs')) && fs.existsSync(path.join(HERE, 'content', 'install.sh'))) {
      console.warn(`Could not clone ${url}; using the committed copy in content/ (run npm run sync locally to refresh it).`);
      process.exit(0);
    }
    throw err;
  }
  return dir;
}
const ROOT = findRepo();
console.log(`Docs source: ${ROOT}`);

const warnings = [];
const warn = (m) => warnings.push(m);

// ---------------------------------------------------------------- helpers

const slug = (t) => t.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const plain = (md) => md.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/`([^`]*)`/g, '$1').replace(/\*\*|__|~~/g, '').replace(/(^|\W)\*([^*]+)\*/g, '$1$2').trim();
const FENCE = /^\s*(```+|~~~+)/;

// Run fn over each line that is outside code fences.
function mapProse(lines, fn) {
  let fence = null;
  return lines.map((line) => {
    const f = line.match(FENCE);
    if (f) { fence = fence ? (line.trim().startsWith(fence) ? null : fence) : f[1]; return line; }
    return fence ? line : fn(line);
  });
}

// ---------------------------------------------------------------- pages

function flatten(items, section, parents = [], out = []) {
  for (const it of items) {
    const page = { ...it, section: section.title, parents: [...parents] };
    out.push(page);
    if (it.items) flatten(it.items, section, [...parents, page], out);
  }
  return out;
}
const pages = cfg.sections.flatMap((s) => flatten(s.items, s));
for (const p of pages) p.url = urlFor(p.path);

const fileCache = new Map();
function readSource(rel) {
  if (fileCache.has(rel)) return fileCache.get(rel);
  let text = fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
  text = text.replace(/<!--[\s\S]*?-->\n?/g, '');
  const parts = { preamble: [], sections: [] };
  let cur = null;
  let fence = null;
  for (const line of text.split('\n')) {
    const f = line.match(FENCE);
    if (f) fence = fence ? (line.trim().startsWith(fence) ? null : fence) : f[1];
    if (!fence && !f && /^# /.test(line) && !cur && parts.preamble.every((l) => !l.trim())) continue; // H1 = page title
    if (!fence && !f && /^## /.test(line)) {
      cur = { title: plain(line.slice(3).trim()), lines: [line] };
      parts.sections.push(cur);
      continue;
    }
    (cur ? cur.lines : parts.preamble).push(line);
  }
  fileCache.set(rel, parts);
  return parts;
}

const shiftHeadings = (lines) => mapProse(lines, (l) => (/^#{3,6} /.test(l) ? l.slice(1) : l));

function pageMarkdown(p) {
  const src = readSource(p.source);
  if (!p.sections && !p.exclude) return [...src.preamble, ...src.sections.flatMap((s) => s.lines)];
  let picked;
  if (p.sections) {
    picked = p.sections.map((t) => {
      const s = src.sections.find((x) => x.title === t);
      if (!s) throw new Error(`${p.source}: no section "## ${t}" (for ${p.path})`);
      return s;
    });
  } else {
    picked = src.sections.filter((s) => !p.exclude.includes(s.title));
  }
  const pre = p.preamble || (!p.sections && p.exclude) ? src.preamble : [];
  if (picked.length === 1 && !pre.some((l) => l.trim())) {
    p.pageAnchors.add(slug(picked[0].title));
    return shiftHeadings(picked[0].lines.slice(1));
  }
  return [...pre, ...picked.flatMap((s) => s.lines)];
}

function headingIds(lines) {
  const ids = new Set();
  const count = new Map();
  mapProse(lines, (line) => {
    const m = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (m) {
      let id = slug(plain(m[2]));
      const n = count.get(id) || 0;
      count.set(id, n + 1);
      if (n) id += `-${n}`;
      ids.add(id);
    }
    return line;
  });
  return ids;
}

for (const p of pages) {
  p.pageAnchors = new Set();
  p.lines = pageMarkdown(p);
  p.ids = headingIds(p.lines);
}
const firstBySource = new Map();
for (const p of pages) if (!firstBySource.has(p.source)) firstBySource.set(p.source, p);

function resolveLink(href, p) {
  if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
  if (href.startsWith('#')) {
    const id = href.slice(1);
    if (p.ids.has(id)) return href;
    const other = pages.find((q) => q.source === p.source && (q.ids.has(id) || q.pageAnchors.has(id)));
    if (other) return other.pageAnchors.has(id) ? other.url : `${other.url}#${id}`;
    warn(`${p.path}: broken anchor ${href} (${p.source})`);
    return href;
  }
  const [rawPath, anchor] = href.split('#');
  const target = path.posix.normalize(path.posix.join(path.posix.dirname(p.source), rawPath));
  if (target.startsWith('docs/images/')) return `/images/${target.slice('docs/images/'.length)}`;
  if (firstBySource.has(target)) {
    if (!anchor) return firstBySource.get(target).url;
    const q = pages.find((x) => x.source === target && (x.ids.has(anchor) || x.pageAnchors.has(anchor)));
    if (q && q.pageAnchors.has(anchor)) return q.url;
    if (q) return q === p ? `#${anchor}` : `${q.url}#${anchor}`;
    warn(`${p.path}: broken link ${href} (no heading #${anchor} in ${target})`);
    return firstBySource.get(target).url;
  }
  const abs = path.join(ROOT, target);
  if (!fs.existsSync(abs)) warn(`${p.path}: link to missing file ${href}`);
  const isDir = fs.existsSync(abs) && fs.statSync(abs).isDirectory();
  return `${cfg.repo}/${isDir ? 'tree' : 'blob'}/${cfg.branch}/${target}${anchor ? '#' + anchor : ''}`;
}

// Rewrite links and images in one line, leaving code spans alone.
function rewriteLine(line, p) {
  const held = [];
  let s = line.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (m) => `\u0001${held.push(m) - 1}\u0001`);
  s = s.replace(/(!?)\[((?:[^\[\]]|\[[^\]]*\])*)\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g,
    (_, bang, label, href, title) => `${bang}[${label}](${resolveLink(href, p)}${title})`);
  return s.replace(/\u0001(\d+)\u0001/g, (_, i) => held[i]);
}

// GitHub alerts ("> [!NOTE]") and "> **Note:**" become Fumadocs callouts.
const KINDS = { NOTE: 'info', TIP: 'info', IMPORTANT: 'warn', WARNING: 'warn', CAUTION: 'error' };
function callouts(lines) {
  const out = [];
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const f = line.match(FENCE);
    if (f) fence = fence ? (line.trim().startsWith(fence) ? null : fence) : f[1];
    if (fence || f || !/^\s{0,3}>/.test(line)) { out.push(line); continue; }
    const block = [];
    while (i < lines.length && /^\s{0,3}>/.test(lines[i])) block.push(lines[i++].replace(/^\s{0,3}> ?/, ''));
    i--;
    let kind = null;
    let title = null;
    const first = block.findIndex((l) => l.trim());
    if (first >= 0) {
      let m = block[first].trim().match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);
      if (m) { kind = m[1].toUpperCase(); block.splice(first, 1); }
      m = !kind && block[first].trim().match(/^\*\*(Note|Tip|Important|Warning|Caution)\*\*:?\s*(.*)$/i);
      if (m) { kind = m[1].toUpperCase(); block[first] = m[2]; }
    }
    if (!kind) { out.push(...block.map((l) => `> ${l}`)); continue; }
    title = kind[0] + kind.slice(1).toLowerCase();
    // Each marker must be its own paragraph for remarkAdmonition.
    out.push('', `:::${KINDS[kind]}[${title}]`, '', ...block, '', ':::', '');
  }
  return out;
}

// ---------------------------------------------------------------- write

const CONTENT = path.join(HERE, 'content');
const DOCS = path.join(CONTENT, 'docs');
fs.rmSync(DOCS, { recursive: true, force: true });
const write = (rel, data) => {
  const f = path.join(DOCS, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, data);
};
const parents = new Set(pages.filter((p) => pages.some((q) => q.path.startsWith(p.path + '/'))).map((p) => p.path));
const fileFor = (p) => (parents.has(p.path) ? `${p.path}/index.md` : `${p.path}.md`);

for (const p of pages) {
  if (!p.description) warn(`${p.path}: no description in docs.config.json`);
  const body = callouts(mapProse(p.lines, (l) => rewriteLine(l, p))).join('\n').replace(/^\n+/, '');
  const front = [
    '---',
    `title: ${JSON.stringify(p.title)}`,
    `description: ${JSON.stringify(p.description || '')}`,
    `source: ${JSON.stringify(p.source)}`,
    '---',
    '',
  ].join('\n');
  write(fileFor(p), front + body + '\n');
}

// Sidebar: one separator per section; folders for pages that have children.
const rootPages = [];
for (const s of cfg.sections) {
  rootPages.push(`---${s.title}---`);
  const names = [];
  for (const p of pages.filter((x) => x.section === s.title)) {
    const top = p.path.split('/')[0];
    if (!names.includes(top)) names.push(top);
  }
  rootPages.push(...names);
}
write('meta.json', JSON.stringify({ title: 'HostWall Docs', pages: rootPages }, null, 2));
for (const dir of parents) {
  const kids = pages.filter((q) => q.path.startsWith(dir + '/') && !q.path.slice(dir.length + 1).includes('/'));
  const page = pages.find((q) => q.path === dir);
  write(`${dir}/meta.json`, JSON.stringify({ title: page.title, pages: ['index', ...kids.map((k) => k.path.slice(dir.length + 1))] }, null, 2));
}

// Screenshots and the install script.
const img = path.join(ROOT, 'docs', 'images');
const pubImg = path.join(HERE, 'public', 'images');
fs.rmSync(pubImg, { recursive: true, force: true });
if (fs.existsSync(img)) {
  fs.mkdirSync(pubImg, { recursive: true });
  for (const f of fs.readdirSync(img)) fs.copyFileSync(path.join(img, f), path.join(pubImg, f));
}
fs.copyFileSync(path.join(ROOT, 'scripts', 'install.sh'), path.join(CONTENT, 'install.sh'));

console.log(`Synced ${pages.length} pages into content/docs`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):\n  ${[...new Set(warnings)].join('\n  ')}`);
  if (!process.env.SYNC_ALLOW_WARNINGS) process.exitCode = 1;
}
