# ss_homepage: project rules

## Context
- Rebuild of https://susannahstobart.co.uk/ (WordPress, Divi; Susannah Stobart's personal homepage) as an Astro static site.
- Second site for the same client. The first, https://github.com/joel-marks/ss_refindyourway (public, complete), is the **reference implementation** for stack, rules, tooling and decisions. Reuse its components, chrome (sticky header, scroll-spy, back-to-top), token structure and tooling wherever this site's design fits, rather than reinventing them. Which pieces are reused is decided in planning, not before.
- All content is the client's copyright. Reproduce it exactly.

## Locked stack (do not deviate without asking Joel)
- Astro, latest stable, static output only.
- Tailwind CSS, latest stable, CSS-first config. Default colour palette removed; only semantic tokens (bg, surface, fg, muted, accent, border, etc.) and font tokens defined as CSS variables. No raw hex values in components.
- Google Fonts fetched at build time and served locally (Astro's built-in fonts feature if stable, else Fontsource). No runtime calls to Google.
- Icons: minimal or none. Ask before adding any icon library. Never hand-draw SVG icons.
- Blog posts in an Astro content collection (Markdown). Pages as .astro files built from reusable section components.
- Markdown: GFM stays on. Problems in the content are fixed with narrowly scoped plugins (as `src/lib/markdown-fixes.mjs` does in the reference), never by turning GFM off.
- No JS framework. Any interactivity is a small vanilla custom element.
- npm. No new runtime dependencies without asking. Dev-only tooling for capture and verification (Playwright, an HTML parser) is allowed.
- Hosting: GitHub Pages via GitHub Actions (the official Astro deploy workflow, `withastro/action`, as in the reference's `.github/workflows/deploy.yml`), custom domain susannahstobart.co.uk (this site's own domain, `public/CNAME`), no base path. Do not change repo Pages settings or DNS; Joel does that.
- Forms: the live site has **no form**. A new OpenSendForm contact form will be added to the contact/pricing page. `osf.js` handles submission and Cloudflare Turnstile, so the site needs only the form snippet (follow the reference's D29 and its `ContactForm.astro` / `osf.css`). The snippet Joel supplied is saved in `docs/form-snippet.html` (public form key, fields `email`, `message`, honeypot `_osf_hp`, osf.js v0.2.1 deferred). No secret belongs in this repo. Field labels and button text for the new form (currently "Your email", "Message", "Send") are **new visible text and need Joel's approval** before they ship.

## Rules
1. Text must be identical to the live site: wording, punctuation, capitalisation, curly quotes, dashes, line breaks. Extract it verbatim from the rendered HTML. Never correct or paraphrase. The only permitted change is updating the footer copyright year to the current year.
2. Typos, grammar issues, broken links and odd behaviour are logged in ISSUES.md, not fixed.
3. Keep every existing URL slug and in-page anchor.
4. Match the look and feel as closely as possible with Tailwind. Mobile first and fully responsive.
5. Images use the original full-size files from wp-content/uploads, stored in src/assets/images/ with their original filenames.

## Decisions

None recorded yet. Decisions for this site are made in planning and recorded here, numbered afresh (this site's own D1, D2, ...). The reference's decisions are not binding until confirmed below.

### Inherited defaults (confirm in planning)

General policies from ss_refindyourway's CLAUDE.md, proposed as this site's defaults. Each needs Joel's confirmation, or an amendment, when planning starts. Where one is a scoped exception to a rule above, it says so. Reference IDs are in brackets.

- **Type scale** [D1]. One consistent fluid scale using `clamp()`, derived from the live desktop sizes. Nothing overflows at 390px. No heading smaller than body text. Replaces Divi's inconsistent mobile overrides.
- **Clean Markdown** [D3] *(scoped exception to rule 1)*. Content is clean Markdown, not raw HTML. Every word, punctuation mark and quote stays identical. Blank paragraphs and Gutenberg/Divi migration debris are dropped.
- **Alt text** [D4] *(scoped exception to rule 1)*. Write alt text for every meaningful image; decorative images get empty alt. All proposed alt text goes in `docs/alt-text-review.md` (file, page, proposed alt) for client sign-off.
- **Small-text contrast** [D6]. Small text must pass WCAG AA (4.5:1). Where a brand colour fails on white, keep it for surfaces and use a darker same-hue `--color-muted-text` token for small text. The change is called out in the build report and ISSUES.md because the client may want it reverted.
- **Site name in metadata** [D10]. Visible text stays verbatim, including inconsistent spellings of names. Metadata (title suffix, `og:site_name`, schema) uses one canonical spelling. The inconsistency is logged in ISSUES.md.
- **Favicon** [D11]. If the live site has a favicon, use it. Otherwise derive one from the logo, with apple-touch-icon and manifest sizes, and log it in ISSUES.md for client review.
- **Sticky nav with revealing contact bar** [D12], if the site has a top bar. Primary nav sticky; the top bar hides by transform on scroll down and returns on scroll up, near the top, or on focus. No layout shift; stays in the tab order; instant under `prefers-reduced-motion`.
- **Nav shadow** [D13]. `--shadow-nav` at rest, `--shadow-nav-scrolled` once scrolled.
- **Active nav item** [D14]. Current page's nav item underlined from tokens (`--size-nav-underline`, `--space-nav-underline-offset`, accent) with `aria-current="page"`.
- **Nav underline thickness** [D24]. 2px.
- **Scroll-spy** [D25, D30]. Where a page has in-page anchors in the nav, a vanilla custom element moves the active underline with scroll position (passive scroll listener coalesced into `requestAnimationFrame`), using `aria-current="location"` for in-page items and a cross-fade via chrome tokens.
- **Anchor offsets** [D15]. Every anchor target gets `scroll-margin-top: var(--anchor-offset)` = `calc(var(--nav-h) + 10vh)`, with `--nav-h` measured at runtime. Anchors that land in the wrong place on the live site are fixed, and the fix is logged.
- **Section/hero spacing** [D26]. A hero's bottom padding is the standard section token; no hero-only spacing token.
- **Card padding** [reference client-signoff #6]. Outlined cards (blog teasers and similar) have real padding inside the border rather than text touching it.
- **Back to top** [D22]. Pill button, fixed bottom-right, appears after about one viewport of scroll. Vanilla custom element; the arrow is the text glyph `↑` in an `aria-hidden` span with the name on `aria-label`; smooth scroll, instant under reduced motion; focus moves to the logo link; hidden from the tab order while away; the footer reserves its height on small screens.
- **Copyright year** [rule 1]. The footer year is derived at build time. Any other footer wording change (e.g. D21's dropped "carbon neutral hosting") needs fresh approval for this site.
- **Form handling** [D9, D29]. reCAPTCHA stays omitted; OpenSendForm with `osf.js` (deferred, only on the page that has the form) handles submission and Turnstile; its status messages come from the service; styling from tokens in `src/styles/osf.css`.
- **Verification**. `npm run build` followed by `npm run verify-text` after every build; the script's EXPECTED list names every deliberate text difference and nothing else.

Not inherited, because they are specific to refindyourway: its colours and gradients, the Training page and its D5/D18/D19/D27/D28 treatments, the terms PDF (D23), the homepage leaf row (D16), the book-cover shadow (D20), the category archive (D2), and its anchor names (`#About`, `#Testimonials`, `#WhatIs`, `#Contact`).

## Key files
- docs/inventory.md: every page URL and how it was found
- docs/media-manifest.md: every image and where it is used
- MISSING-MEDIA.md: images that could not be retrieved
- docs/design-tokens.md and docs/plan.md: written in the planning phase
- docs/alt-text-review.md and docs/client-signoff.md: written during the build, for the client
- reference/: captured HTML, CSS and screenshots of the live site
- ISSUES.md: problems found in the source content
