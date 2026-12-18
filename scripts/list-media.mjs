/*
 * Dev-only. Lists every image reference in reference/html/ (img src/srcset/
 * data-src, <source>, inline and linked CSS backgrounds, favicons, og:image)
 * and resolves each to its ORIGINAL upload URL: CDN wrapper, query string and
 * -WIDTHxHEIGHT suffix stripped. Writes docs/media.raw.json.
 */
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'node-html-parser';

const root = path.resolve(import.meta.dirname, '..');
const htmlDir = path.join(root, 'reference/html');
const cssDir = path.join(root, 'reference/css');
const refs = new Map(); // original url -> { raw:Set, pages:Set, how:Set }

function original(u) {
  let s = u.trim();
  s = s.replace(/^\/\//, 'https://');
  s = s.replace(/^https?:\/\/i\d\.wp\.com\//, 'https://');
  s = s.replace(/\?.*$/, '');
  s = s.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1');
  s = s.replace(/-scaled(\.[a-z0-9]+)$/i, '$1');
  return s;
}
function add(raw, page, how) {
  if (!raw || raw.startsWith('data:')) return;
  const url = original(raw);
  if (!/\.(jpe?g|png|gif|webp|svg|ico|avif)$/i.test(url)) return;
  if (!refs.has(url)) refs.set(url, { raw: new Set(), pages: new Set(), how: new Set() });
  const r = refs.get(url);
  r.raw.add(raw.trim()); r.pages.add(page); r.how.add(how);
}
const srcset = (v) => (v || '').split(',').map((x) => x.trim().split(/\s+/)[0]).filter(Boolean);
const cssUrls = (css) => [...css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].map((m) => m[1]);

for (const f of (await readdir(htmlDir)).filter((f) => f.endsWith('.html'))) {
  const page = f.replace(/\.html$/, '');
  const root_ = parse(await readFile(path.join(htmlDir, f), 'utf8'));
  for (const el of root_.querySelectorAll('img, source')) {
    for (const a of ['src', 'data-src', 'data-lazy-src']) add(el.getAttribute(a), page, `${el.tagName.toLowerCase()}[${a}]`);
    for (const a of ['srcset', 'data-srcset']) for (const u of srcset(el.getAttribute(a))) add(u, page, `${el.tagName.toLowerCase()}[${a}]`);
  }
  for (const el of root_.querySelectorAll('[style]')) for (const u of cssUrls(el.getAttribute('style'))) add(u, page, 'inline style');
  for (const el of root_.querySelectorAll('style')) for (const u of cssUrls(el.text)) add(u, page, '<style>');
  for (const el of root_.querySelectorAll('link[rel*="icon"], link[rel="apple-touch-icon"]')) add(el.getAttribute('href'), page, 'favicon link');
  for (const el of root_.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]')) add(el.getAttribute('content'), page, 'meta image');
}
for (const f of (await readdir(cssDir)).filter((f) => f.endsWith('.css'))) {
  const css = await readFile(path.join(cssDir, f), 'utf8');
  for (const u of cssUrls(css)) {
    if (/^(https?:)?\/\//.test(u) && !/susannahstobart|wp\.com/.test(u)) continue;
    if (!/wp-content\/uploads|wp\.com/.test(u)) continue; // theme/plugin assets, not content
    add(u, `css:${f}`, 'stylesheet url()');
  }
}
const out = [...refs].map(([url, r]) => ({ url, raw: [...r.raw], pages: [...r.pages], how: [...r.how] }));
await writeFile(path.join(root, 'docs/media.raw.json'), JSON.stringify(out, null, 1) + '\n');
for (const o of out) console.log(o.url, '|', o.how.join(','), '|', o.pages.length, 'pages');
