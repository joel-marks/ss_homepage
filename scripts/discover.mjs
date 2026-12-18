/*
 * Dev-only. Discovers every page on the live site two ways and merges them:
 *   1. a recursive crawl of rendered links (header, top bar, footer, body),
 *      following same-domain links until nothing new turns up;
 *   2. the sitemaps (Yoast: /sitemap_index.xml and the sub-sitemaps it lists).
 * Writes scripts/pages.json (read by capture and verify-text) and
 * docs/inventory.raw.json (provenance, used to write docs/inventory.md).
 *
 * Run: npm run discover
 */
import { chromium } from 'playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { ORIGIN } from './site.mjs';

const root = path.resolve(import.meta.dirname, '..');
const host = new URL(ORIGIN).host;

function norm(href, base) {
  let u;
  try { u = new URL(href, base); } catch { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  if (u.host !== host && u.host !== 'www.' + host) return null;
  u.host = host; u.protocol = 'https:'; u.hash = '';
  return u;
}
const SKIP = /\/(wp-content|wp-json|wp-admin|wp-includes|feed)(\/|$)|xmlrpc|\.(pdf|jpe?g|png|gif|webp|svg|zip|docx?|xml|css|js)$/i;
const slugOf = (u) => (u.pathname === '/' ? 'home' : u.pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

// --- sitemaps ---
const sitemap = new Map(); // url -> sitemap file
async function readSitemap(url, seen = new Set()) {
  if (seen.has(url)) return;
  seen.add(url);
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) { console.log(`sitemap ${url}: ${res.status}`); return; }
  const xml = await res.text();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const loc = m[1].trim();
    if (/sitemap.*\.xml$/i.test(loc)) await readSitemap(loc, seen);
    else sitemap.set(loc, url);
  }
}
for (const p of ['/sitemap.xml', '/wp-sitemap.xml', '/sitemap_index.xml']) {
  await readSitemap(ORIGIN + p);
}

// --- crawl ---
const found = new Map(); // url -> { via: Set, status, title }
const assets = new Map(); // non-HTML internal files linked (PDFs etc.)
const external = new Map();
const queue = [new URL(ORIGIN + '/')];
const seen = new Set();
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

function note(map, url, via) {
  if (!map.has(url)) map.set(url, new Set());
  map.get(url).add(via);
}
note(found, ORIGIN + '/', 'start');

while (queue.length) {
  const u = queue.shift();
  const key = u.href;
  if (seen.has(key)) continue;
  seen.add(key);
  const page = await ctx.newPage();
  let status = 0;
  try {
    const res = await page.goto(key, { waitUntil: 'networkidle', timeout: 60000 });
    status = res?.status() ?? 0;
    await page.waitForTimeout(400);
  } catch (e) { console.log(`ERR ${key} ${e.message}`); }
  const links = await page.evaluate(() => {
    const region = (a) => {
      if (a.closest('#top-header')) return 'topbar';
      if (a.closest('#main-header, #et-main-nav, .et-l--header, body > header')) return 'header';
      if (a.closest('#main-footer, footer, .et-l--footer')) return 'footer';
      return 'body';
    };
    const anchors = [...document.querySelectorAll('a[href]')].map((a) => ({
      href: a.getAttribute('href'), region: region(a),
      text: (a.textContent || '').trim().slice(0, 60),
    }));
    // Divi "clickable" modules (e.g. the footer link lists) are plain text with
    // a JS click handler, not <a> tags; their targets live in this global.
    const clickable = (window.et_link_options_data || []).map((o) => ({
      href: o.url, text: o.class,
      region: /_tb_footer/.test(o.class) ? 'footer-js' : /_tb_header/.test(o.class) ? 'header-js' : 'body-js',
    }));
    return [...anchors, ...clickable];
  });
  const title = await page.title();
  await page.close();
  const rec = found.get(key) ?? new Set();
  found.set(key, Object.assign(rec, { status, title }));
  for (const l of links) {
    const n = norm(l.href, key);
    if (!n) {
      if (/^https?:/.test(l.href)) note(external, new URL(l.href, key).href, `${slugOf(new URL(key))}:${l.region}`);
      continue;
    }
    if (SKIP.test(n.pathname)) { note(assets, n.href, `${slugOf(new URL(key))}:${l.region}`); continue; }
    n.search = n.search; // keep query (e.g. ?paged) but drop pure tracking
    const via = `${slugOf(new URL(key))}:${l.region}`;
    if (!found.has(n.href)) found.set(n.href, new Set());
    found.get(n.href).add(via);
    if (!seen.has(n.href)) queue.push(n);
  }
  console.log(`crawled ${key} (${status}) queue=${queue.length}`);
  await new Promise((r) => setTimeout(r, 1000));
}
await browser.close();

// --- merge ---
const all = new Set([...found.keys(), ...sitemap.keys()]);
const rows = [...all].sort().map((url) => {
  const f = found.get(url);
  const crawlVia = f ? [...f].filter((v) => v !== 'start') : [];
  const inCrawl = !!f;
  const inSitemap = sitemap.has(url);
  return {
    url, slug: slugOf(new URL(url)),
    inCrawl, inSitemap,
    crawlVia: [...new Set(crawlVia)],
    sitemap: sitemap.get(url) ?? null,
    status: f?.status ?? null, title: f?.title ?? null,
  };
});
await mkdir(path.join(root, 'docs'), { recursive: true });
await writeFile(path.join(root, 'docs/inventory.raw.json'), JSON.stringify({
  rows, assets: Object.fromEntries([...assets].map(([k, v]) => [k, [...v]])),
  external: Object.fromEntries([...external].map(([k, v]) => [k, [...v]])),
}, null, 1) + '\n');
await writeFile(path.join(root, 'scripts/pages.json'),
  JSON.stringify(rows.map((r) => ({ slug: r.slug, url: r.url })), null, 1) + '\n');
console.log(`\n${rows.length} pages: crawl-only ${rows.filter(r=>!r.inSitemap).length}, sitemap-only ${rows.filter(r=>!r.inCrawl).length}, both ${rows.filter(r=>r.inCrawl&&r.inSitemap).length}`);
