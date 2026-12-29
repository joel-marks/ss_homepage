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
 *   - U+00A0 treated as a space, because the source has it as editor debris at
 *     the ends of paragraphs and around links. D2 sanctions dropping it: it
 *     protects every word, punctuation mark and quote but not whitespace.
 *
 * Entities, quote style, dashes and ellipses are compared exactly.
 *
 * Each page is compared three ways: text node by text node; paragraph by
 * paragraph (or list item), which also catches a space lost or gained next to a
 * link or bold word; and by browser title.
 *
 * Differences are expected only where a decision in CLAUDE.md put them there,
 * and each is declared in EXPECTED below with the decision that justifies it,
 * plus the footer copyright year (rule 1's one permitted content change).
 * Anything else is a failure.
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { decode, load, walk } from './lib/text-walk.mjs';

const root = path.resolve(import.meta.dirname, '..');

/**
 * Reference slug → built page. Derived from scripts/pages.json (written by
 * `npm run discover`): the built page for `/a/b/` is `dist/a/b/index.html`.
 * Pages that are deliberately not rebuilt can be listed in SKIP.
 */
const SKIP = new Set([
  'author-admin', // A redirect to /blog/, not a page (D17). Checked separately below.
]);
const PAGES = JSON.parse(await readFile(path.join(root, 'scripts/pages.json'), 'utf8'))
  .filter((p) => !SKIP.has(p.slug))
  .map((p) => ({
    slug: p.slug,
    dist: path.posix.join(new URL(p.url).pathname.replace(/^\//, ''), 'index.html'),
  }));

/**
 * Strings present on exactly one side, each with the decision that put it
 * there. `pages` limits an entry to those pages; without it, it applies
 * everywhere. `count` is how often it may appear on one page. Anything not
 * listed here is a real failure.
 */
const EXPECTED = {
  /** In the build, not on the live site. */
  added: [
    // An accessibility affordance, visible only on keyboard focus.
    { text: 'Skip to content', count: 1 },
    // The contact form's labels and button (D19, D40).
    { text: 'Name', count: 1, pages: ['contact'] },
    { text: 'Email Address', count: 1, pages: ['contact'] },
    { text: 'Message', count: 1, pages: ['contact'] },
    { text: 'Submit', count: 1, pages: ['contact'] },
    // openSendForm's notice about personal details (D39).
    { text: 'We will use your details to respond to your message. Our form system normally deletes its copy once the message has been delivered.', count: 1, pages: ['contact'] },
    // openSendForm's no-JavaScript line, removed by its starter (D38).
    { text: 'This form needs JavaScript.', count: 1, pages: ['contact'] },
  ],
  /** On the live site, not in the build. */
  removed: [
    // Icon-font glyphs: quote marks and arrow circles, now decorative text
    // characters hidden from assistive tech (D28).
    { text: '\uf10d', count: 2, pages: ['about'] },
    { text: '\uf10d', count: 4, pages: ['communication'] },
    { text: '\uf10d', count: 4, pages: ['home'] },
    { text: '\uf10d', count: 1, pages: ['solution-focused-practice'] },
    { text: '\uf0a9', count: 3, pages: ['solution-focused-practice'] },
    // The newsletter band (D30). "Success!" was hidden until a sign-up.
    { text: 'Stay Updated with Our Latest Insights', count: 1, pages: ['category-blog'] },
    {
      text: 'Join our community to receive exclusive updates on speech and language therapy, insightful articles, and practical tips directly to your inbox. Stay informed and inspired with the latest from Susannah Stobart.',
      count: 1,
      pages: ['category-blog'],
    },
    { text: 'Success!', count: 1, pages: ['category-blog'] },
    { text: 'Email', count: 1, pages: ['category-blog'] },
    { text: 'Subscribe', count: 1, pages: ['category-blog'] },
  ],
};

/**
 * The copyright line, each side. They differ in three sanctioned ways: the year
 * (rule 1, D14), the dropped hosting segment (D15) and the privacy link (D41). Matching each side
 * against its own shape keeps the rest pinned character for character.
 */
const COPYRIGHT_LIVE = /^© \d{4} S\. Stobart \| web services Joel Marks \| carbon neutral hosting$/;
const COPYRIGHT_BUILT = `© ${new Date().getFullYear()} S. Stobart | web services Joel Marks | Privacy`;
/** In the build the name (D37) and "Privacy" (D41) are links, so the line is four text nodes. */
const CREDIT_NAME = 'Joel Marks';
const CREDIT_HREF = 'https://www.linkedin.com/in/joelbmarks/';
const COPYRIGHT_BUILT_NODES = [COPYRIGHT_BUILT.split(` ${CREDIT_NAME}`)[0], CREDIT_NAME, '|', 'Privacy'];

function normalise(text) {
  return text.replace(/\u00a0/g, ' ').replace(/[ \t\r\n\f]+/g, ' ').trim();
}

async function parsePage(file) {
  const doc = load(await readFile(file, 'utf8'));
  const body = doc.querySelector('body') ?? doc;
  return {
    title: normalise(decode(doc.querySelector('title')?.text ?? '')),
    creditLinks: body
      .querySelectorAll('footer a')
      .filter((a) => a.getAttribute('href') === CREDIT_HREF)
      .map((a) => normalise(decode(a.text))),
    nodes: walk(body)
      .map((node) => normalise(node.text))
      .filter(Boolean),
    blocks: body
      .querySelectorAll('p, li')
      .filter((el) => !el.querySelector('p, li, div'))
      .map((el) => normalise(decode(el.innerHTML.replace(/<br[^>]*>/g, ' ').replace(/<[^>]+>/g, ''))))
      .filter(Boolean),
    running: normalise(
      decode(
        body.innerHTML
          .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
          .replace(/<\/?(p|li|ul|ol|div|h[1-6]|br|section|figure|figcaption|blockquote)\b[^>]*>/g, ' ')
          .replace(/<[^>]+>/g, ''),
      ),
    ),
  };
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

/** Take the declared differences for this page out of a list, each up to its count. */
function withoutDeclared(list, declared, slug) {
  const left = new Map(
    declared.filter((d) => !d.pages || d.pages.includes(slug)).map((d) => [d.text, d.count]),
  );
  return list.filter((text) => {
    const n = left.get(text) ?? 0;
    if (n > 0) left.set(text, n - 1);
    return n === 0;
  });
}

for (const { slug, dist } of PAGES) {
  const live = await parsePage(path.join(root, 'reference/html', `${slug}.html`));
  const built = await parsePage(path.join(distDir, dist));
  const problems = [];

  // Node by node, after the declared differences and the copyright line.
  const liveNodes = live.nodes.filter((t) => !COPYRIGHT_LIVE.test(t));
  const builtNodes = missing(built.nodes, COPYRIGHT_BUILT_NODES);
  if (live.nodes.length - liveNodes.length !== 1) problems.push('live copyright line not found once');
  if (
    built.nodes.length - builtNodes.length !== COPYRIGHT_BUILT_NODES.length ||
    built.blocks.filter((t) => t === COPYRIGHT_BUILT).length !== 1
  )
    problems.push('built copyright line not found once');
  if (built.creditLinks.join() !== CREDIT_NAME) problems.push('footer credit link not found once');

  for (const t of withoutDeclared(missing(liveNodes, builtNodes), EXPECTED.removed, slug))
    problems.push(`live only : ${JSON.stringify(t)}`);
  for (const t of withoutDeclared(missing(builtNodes, liveNodes), EXPECTED.added, slug))
    problems.push(`built only: ${JSON.stringify(t)}`);

  // Paragraph by paragraph. Markup differs (a live <p> may be a built <h2> or
  // <figcaption>), so each live block must appear in the built page's running
  // text rather than in an identical element.
  const liveBlocks = live.blocks.filter((t) => !COPYRIGHT_LIVE.test(t));
  for (const t of withoutDeclared(liveBlocks, EXPECTED.removed, slug))
    if (!built.running.includes(t)) problems.push(`spacing   : ${JSON.stringify(t)}`);

  if (live.title !== built.title)
    problems.push(`title     : ${JSON.stringify(live.title)} → ${JSON.stringify(built.title)}`);

  if (problems.length === 0) {
    console.log(`✓ ${slug.slice(0, 60).padEnd(60)} ${String(built.nodes.length).padStart(4)} text nodes`);
    continue;
  }

  failures += 1;
  console.log(`✗ ${slug}`);
  for (const p of problems) console.log(`    ${p}`);
}

// The author archive is a redirect: refresh, canonical and noindex (D17).
const redirect = await readFile(path.join(distDir, 'author/admin/index.html'), 'utf8');
const redirectOk =
  /http-equiv="refresh" content="0;\s*url=\/blog\/"/.test(redirect) &&
  /rel="canonical" href="https:\/\/susannahstobart\.co\.uk\/blog\/"/.test(redirect) &&
  /name="robots" content="noindex"/.test(redirect);
console.log(`${redirectOk ? '✓' : '✗'} author-admin redirects to /blog/`);
if (!redirectOk) failures += 1;

if (failures) {
  console.error(`\n${failures} page(s) differ from the live site.`);
  process.exit(1);
}

console.log(`\nAll ${PAGES.length} pages match the live site's text.`);
