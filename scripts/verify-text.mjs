/*
 * Dev-only. Proves the built site says the same thing as the live site,
 * character for character (CLAUDE.md rule 1).
 *
 * It walks dist/ with the same walker scripts/extract-text.mjs used on
 * reference/html/, concatenates the visible text of each page, and compares.
 *
 * Run: npm run build && npm run verify-text
 *
 * What it normalises — and nothing else:
 *   - leading and trailing whitespace on each text node;
 *   - runs of space/tab/newline, which HTML itself collapses;
 *   - U+00A0 treated as a space. The source uses runs of up to nine of them
 *     as indentation; dropping that layout debris is sanctioned by D3, which
 *     protects every word, punctuation mark and quote but not whitespace.
 *
 * Entities, quote style, dashes and ellipses are compared exactly.
 *
 * Differences are expected only where a decision in CLAUDE.md put them there,
 * and each is declared in EXPECTED below with the decision that justifies it,
 * plus the footer copyright year (rule 1's one permitted content change).
 * Anything else is a failure.
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { load, walk } from './lib/text-walk.mjs';

const root = path.resolve(import.meta.dirname, '..');

/**
 * Reference slug → built page. Derived from scripts/pages.json (written by
 * `npm run discover`): the built page for `/a/b/` is `dist/a/b/index.html`.
 * Pages that are deliberately not rebuilt can be listed in SKIP.
 */
const SKIP = new Set([]);
const PAGES = JSON.parse(await readFile(path.join(root, 'scripts/pages.json'), 'utf8'))
  .filter((p) => !SKIP.has(p.slug))
  .map((p) => ({
    slug: p.slug,
    dist: path.posix.join(new URL(p.url).pathname.replace(/^\//, ''), 'index.html'),
  }));

/**
 * Strings present on exactly one side, each with the decision that put it
 * there. Anything not listed here is a real failure.
 */
const EXPECTED = {
  /** In the build, not on the live site. Fill in during the build, with the decision for each. */
  added: [],
  /** On the live site, not in the build. */
  removed: [],
  /** Emitted more times on the live site than in the build (e.g. duplicated mobile copies of the top bar). */
  fewer: [],
};

/**
 * The copyright line, each side: they may differ only in the year (rule 1).
 * Fill in the live footer's exact wording at build time, once the line has
 * been read from reference/text/.
 */
const COPYRIGHT_LIVE = /^© \d{4} .*$/;
const COPYRIGHT_BUILT = /^© \d{4} .*$/;

function normalise(text) {
  return text.replace(/\u00a0/g, ' ').replace(/[ \t\r\n\f]+/g, ' ').trim();
}

async function textOf(file) {
  const html = await readFile(file, 'utf8');
  const doc = load(html);
  const body = doc.querySelector('body') ?? doc;
  return walk(body)
    .map((node) => normalise(node.text))
    .filter(Boolean);
}

/** Multiset difference: what is in `a` but not in `b`, counting repeats. */
function missing(a, b) {
  const counts = new Map();
  for (const item of b) counts.set(item, (counts.get(item) ?? 0) + 1);
  const out = [];
  for (const item of a) {
    const n = counts.get(item) ?? 0;
    if (n > 0) counts.set(item, n - 1);
    else out.push(item);
  }
  return out;
}

const distDir = path.join(root, 'dist');
try {
  await readdir(distDir);
} catch {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

let failures = 0;

for (const { slug, dist } of PAGES) {
  const expected = await textOf(path.join(root, 'reference/html', `${slug}.html`));
  const actual = await textOf(path.join(distDir, dist));

  const onlyLive = missing(expected, actual).filter(
    (t) =>
      !EXPECTED.removed.includes(t) &&
      !COPYRIGHT_LIVE.test(t) &&
      !(EXPECTED.fewer.includes(t) && actual.includes(t)),
  );
  const onlyBuilt = missing(actual, expected).filter(
    (t) => !EXPECTED.added.includes(t) && !COPYRIGHT_BUILT.test(t),
  );

  if (onlyLive.length === 0 && onlyBuilt.length === 0) {
    console.log(`✓ ${slug.padEnd(40)} ${String(actual.length).padStart(4)} text nodes`);
    continue;
  }

  failures += 1;
  console.log(`✗ ${slug}`);
  for (const t of onlyLive) console.log(`    live only : ${JSON.stringify(t)}`);
  for (const t of onlyBuilt) console.log(`    built only: ${JSON.stringify(t)}`);
}

if (failures) {
  console.error(`\n${failures} page(s) differ from the live site.`);
  process.exit(1);
}

console.log(`\nAll ${PAGES.length} pages match the live site's text.`);
