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
- Forms: the live site has **no form**. A new OpenSendForm contact form will be added to the contact/pricing page. `osf.js` handles submission and Cloudflare Turnstile, so the site needs only the form snippet (follow the reference's D29 and its `ContactForm.astro` / `osf.css`). The snippet Joel supplied is saved in `docs/form-snippet.html` (public form key, fields `email`, `message`, honeypot `_osf_hp`, inline starter script; replaced 2026-12-29, see D39). No secret belongs in this repo. The labels and button text in that snippet are not used; the approved wording is in D19.

## Rules
1. Text must be identical to the live site: wording, punctuation, capitalisation, curly quotes, dashes, line breaks. Extract it verbatim from the rendered HTML. Never correct or paraphrase. The only permitted change is updating the footer copyright year to the current year.
2. Typos, grammar issues, broken links and odd behaviour are logged in ISSUES.md, not fixed.
3. Keep every existing URL slug and in-page anchor.
4. Match the look and feel as closely as possible with Tailwind. Mobile first and fully responsive.
5. Images use the original full-size files from wp-content/uploads, stored in src/assets/images/ with their original filenames.
6. read https://opensendform.com/osf-integration.md before touching the form

## Decisions

Decided by Joel and recorded 2026-12-18 in planning. The numbering is this site's own; the matching reference decision is in square brackets. Where a decision is a scoped exception to a rule above, it says so. The questions in docs/plan.md §6 were answered on 2026-12-18 and are recorded as D25 to D32.

### Adopted from ss_refindyourway

- **D1. Type scale** [D1]. One consistent fluid scale using `clamp()`, derived from the live desktop sizes. Nothing overflows at 390px. No heading smaller than body text. Replaces Divi's inconsistent mobile overrides.
- **D2. Clean Markdown** [D3] *(scoped exception to rule 1)*. Content is clean Markdown, not raw HTML. Every word, punctuation mark and quote stays identical. Blank paragraphs and Gutenberg/Divi migration debris are dropped.
- **D3. Alt text** [D4] *(scoped exception to rule 1)*. Write alt text for every meaningful image; decorative images get empty alt. All proposed alt text goes in `docs/alt-text-review.md` (file, page, proposed alt) for client sign-off.
- **D4. Small-text contrast** [D6]. Small text must pass WCAG AA (4.5:1). Where a brand colour fails, keep the original for surfaces, borders and large headings, and use a darker same-hue token for small text. Called out in the build report and ISSUES.md because the client may want it reverted. On this site much of the small text is white on a brand colour, so some surfaces darken too: D27.
- **D5. Site name in metadata** [D10]. Visible text stays verbatim, including inconsistent names. Metadata (title suffix, `og:site_name`, schema) uses "Susannah Stobart".
- **D6. Favicon** [D11]. The live site has none. Derive one from the logo's speech bubbles, with apple-touch-icon and manifest sizes, and log it in ISSUES.md for client review.
- **D7. Sticky nav with revealing contact bar** [D12]. Primary nav sticky; the top bar hides by transform on scroll down and returns on scroll up, near the top, or on focus. No layout shift; stays in the tab order; instant under `prefers-reduced-motion`. The logo band hides with the top bar: D31.
- **D8. Active nav item** [D14, D24]. Current page's nav item underlined from tokens (`--size-nav-underline` at 2px, `--space-nav-underline-offset`, the active nav colour) with `aria-current="page"`.
- **D9. Nav shadow** [D13]. `--shadow-nav` at rest, `--shadow-nav-scrolled` once scrolled.
- **D10. Anchor offsets** [D15]. Every anchor target gets `scroll-margin-top: var(--anchor-offset)` = `calc(var(--nav-h) + 10vh)`, with `--nav-h` measured at runtime. The only live anchor is `#Testimonials` on the homepage; keep it.
- **D11. Section spacing** [D26]. The opening section of a page uses the standard section padding; no hero-only spacing token.
- **D12. Card padding** [reference client-signoff #6]. Outlined cards have real padding inside the border rather than text touching it.
- **D13. Back to top** [D22]. Pill button, fixed bottom-right, appears after about one viewport of scroll. Vanilla custom element; the arrow is the shared CSS-drawn `ArrowCircle` (D35), `aria-hidden`, with the name on `aria-label`; smooth scroll, instant under reduced motion; focus moves to the logo link; hidden from the tab order while away; the footer reserves its height on small screens.
- **D14. Copyright year** [rule 1]. Derived at build time, so it is always the current year.

### Specific to this site

- **D15. Footer wording** *(visible text change, approved)* [D21]. Drop the trailing "| carbon neutral hosting" and its separator. The rest of the line is verbatim.
- **D16. Category archive** [D2]. Rebuild `/category/blog/` at its existing URL, styled as the blog index, without the newsletter band (D30).
- **D17. Author archive.** Do not rebuild `/author/admin/` as a page. Generate a minimal redirect page at that slug: meta refresh to `/blog/`, canonical link to `/blog/`, and noindex.
- **D18. One `<h1>` per page.** Demote the extra `<h1>`s to `<h2>`, styled to look as they do now. Structural only; no text changes. On `/blog/`, which has none, the existing "Blog" heading becomes the `<h1>`.
- **D19. Contact form** *(new visible text, approved)* [D9, D29]. Added to `/contact/`, with the mechanics from `docs/form-snippet.html`. Labels and button match refindyourway: "Name", "Email Address", "Message", "Submit". No reCAPTCHA. `osf.js` (loaded by the inline starter, only on this page: D38) handles submission and Turnstile, and its status messages come from the service. Styling from tokens in `src/styles/osf.css`. Heading and placement: D25 and D26. Key and fields: D32.
- **D20. Typos and inconsistent names** stay verbatim and are logged in ISSUES.md (rules 1 and 2).
- **D21. Unused images.** `susannah-folder-work.webp` and `iasti-1-150x150-1.png` are not used and have been deleted from `src/assets/images/` (noted in docs/media-manifest.md).
- **D22. Footer links.** The footer lists that Divi made clickable with JavaScript become real `<a>` elements with verbatim text.
- **D23. No scroll-spy** [D25, D30]. No nav item on this site links to an on-page anchor, so `NavScrollSpy` is not copied.
- **D24. Verification.** `npm run build` followed by `npm run verify-text` after every build; the script's EXPECTED list names every deliberate text difference and nothing else.

### Answers to the planning questions

Decided by Joel on 2026-12-18 in the build brief, which numbered them D1 to D8. They follow on here because D1 to D8 above were already taken; the brief's number is in square brackets.

- **D25. Form heading** [brief D1]. The form sits under the existing "Get in touch" heading. No new heading.
- **D26. Form placement** [brief D2]. Same section as the contact details: to their right on desktop, below them on mobile.
- **D27. Darker grounds** [brief D3]. The darker blue, purple, feature-band grey and footer backgrounds in docs/design-tokens.md §2 are accepted for WCAG AA. Listed in docs/client-signoff.md.
- **D28. Quote marks and arrow circles** [brief D4] *(scoped exception to rule 1)*. The icon-font glyphs become text characters (“) or CSS (the arrows, see D35), hidden from assistive tech. No icon library, no hand-drawn SVG.
- **D29. Dead links to the sister site** [brief D5] *(scoped exception to rule 2)*. "Upcoming workshops" (footer) and "Find out more" (/solution-focused-practice/) point to https://refindyourway.co.uk/training/. Link text unchanged. Logged in ISSUES.md and docs/client-signoff.md. The same dead address printed as text in "Don’t Worry, Be Happy" stays.
- **D30. Newsletter band** [brief D6] *(visible text removed, approved)*. Left off /category/blog/, because it is wired to a Divi demo Mailchimp account. The removed text is recorded in docs/client-signoff.md.
- **D31. Sticky header** [brief D7]. Only the nav band stays on screen. The top bar and logo slide away together on scroll down and return on scroll up or near the top.
- **D32. Form key and fields** [brief D8]. The key is the one in docs/form-snippet.html (ending 1ca9). The form sends `name`, `email` and `message`.
- **D33. Blog headings in the rounded title face** *(deliberate difference from the live site, requested by Joel 2026-12-18; scoped exception to rule 4)*. The live site sets blog headings (post titles, headings inside posts, post titles in the index, archive and related lists, "Related Posts") in Questrial. Quicksand, `--font-title`, is used for them instead, so they match the page titles. No new font and no new weight: 500, the same as the other `face="title"` headings. Sizes, colours and spacing are unchanged. Listed in docs/client-signoff.md.
- **D34. Reading measure for blog post body text** *(deliberate difference from the live site, requested by Joel 2026-12-18 and narrowed the same day; scoped exception to rule 4)*. Only the post body sits in one column no wider than `--measure-reading` (68ch of the 16px body face, about 622px): paragraphs, lists, quotes, images and the headings inside the post content, which stay within the column, aligned with the text they introduce. The post header (blue title band, title, date) and the previous/next links keep their original full width and alignment, as do the Related Posts. The column is centred, to sit under the centred header. Narrower screens are unchanged. Listed in docs/client-signoff.md.
- **D35. CSS-drawn arrows in circles** *(requested by Joel 2026-12-18; supersedes the text-glyph arrows of D13 and D28)*. Text glyphs cannot be centred reliably because of font metrics, so every arrow in a circle is the shared `src/components/content/ArrowCircle.astro`: a circle (`display: grid; place-items: center`) holding an arrow drawn in CSS from a stem and a chevron (two pseudo-elements, no SVG, no icon font or library). The arrow's box is its ink box. It is drawn pointing up and rotated for `direction` (`up`, `right`, `down`, `left`), so its centre never moves. `size` is `sm` (`--size-marker`, 24px) or `md` (`--size-float`, 48px); `tone` is `accent` or `brand`. Stroke, length, head width and the small optical shift towards the tail (a chevron's ink sits towards its tip) are tokens (`--size-arrow-stroke-sm/md`, `--arrow-length-ratio`, `--arrow-head-ratio`, `--arrow-optical-shift`). The arrow is always `aria-hidden`; the accessible name stays on the control around it, and context recolours the circle through `--arrow-circle-bg` / `--arrow-circle-fg` (the back-to-top hover does this). Uses: back-to-top (up, md) and the three feature items on /solution-focused-practice/ (right, sm). Inline arrows with no circle (the previous/next post links) are text from the source and stay text. `npm run verify-arrows` checks that each arrow's box and painted ink are within 1px of the circle's centre at 390px and 1440px, in all four directions, and writes zoomed screenshots.
- **D36. Mobile header** *(requested by Joel 2026-12-20; supersedes the centred hamburger)*. Below 981px the hamburger sits at the right-hand edge of the nav band, and the contact page's nav item (label unchanged, "Contact and Fees") is always visible just left of it, styled and underlined as on desktop. It is left out of the drawer. Tap targets are at least 44px (`--size-tap`). The hamburger's geometry comes from `--size-burger-w`, `--size-burger-bar` and `--space-burger-gap`.
- **D37. Footer credit link** (Joel, 2026-12-20: footer credit, linked to Joel's LinkedIn). In the footer's copyright line, "Joel Marks" links to https://www.linkedin.com/in/joelbmarks/ (new tab, `rel="noopener noreferrer"`). The wording is unchanged. The link is styled as the other footer links: `text-on-accent`, underlined on hover; its focus outline is `on-accent`, to show on the dark band. Listed in docs/client-signoff.md.
- **D38. openSendForm starter embed** *(requested by Joel 2026-12-27; supersedes the `osf.js` script tag and form `action` of D19)*. The form uses the current embed code, saved unchanged in `docs/form-snippet.html`. Its inline starter is in `ContactForm.astro` with `is:inline` and must stay identical to that file; it loads `osf.js` itself (D39). No `action`, no script tag for `osf.js`, no loader or submit handler of our own. The line "This form needs JavaScript." is part of the embed code and shows only without JavaScript. *Changed by D39.*

Not inherited, because they are specific to refindyourway: its colours and gradients, the Training page treatments (D5, D18, D19, D27, D28), the terms PDF (D23), the homepage leaf row (D16), the book-cover shadow (D20) and its anchor names.
- **D39. Embed code, format 3** *(new visible text, approved; Joel 2026-12-29; changes D38)*. The form uses openSendForm's embed code, format 3 (`data-osf-embed="3"`, `data-osf-turnstile`). `data-osf-load="focus"` replaces connecting when the form comes near: nothing is requested from OSF or Cloudflare until someone uses the form. This no longer waits for a privacy page. `data-osf-theme="light"` is fixed, because the site has no dark mode; the form lies on `--color-surface-sunken`. The code's notice about personal details stands under the fields, without a privacy link. OSF places the Turnstile box and, at the right edge, the button.
- **D40. Visible labels and one placeholder** *(new visible text, approved; Joel 2026-12-29; changes D19)*. The labels "Name", "Email Address" and "Message" show above the fields, and their placeholders are gone. Only the message field has a placeholder: "Please use this form to request contact, don’t disclose personal details." It goes away on focus and comes back if the field is left empty, with CSS only, in `--color-placeholder`.
- **D41. Privacy page** *(new visible text, approved; scoped exception to rule 1; Joel 2026-12-29; changes D15 and D37)*. `/privacy/` (`src/pages/privacy.astro`) is a short policy in Susannah's name; Susannah is responsible for it, not Joel. The footer's copyright line ends " | Privacy", in the credit's style. It is never in the menu. Update the policy whenever the site gains an embed, analytics or browser storage, or the form asks for sensitive details or uses details for something else.

## Git workflow
- All changes are made on a descriptively named branch, never directly on main.
- When the work is done: push the branch, open a pull request with `gh` (a clear title, and a body summarising the changes and how to check them on local), and give Joel the PR link.
- Never merge without Joel's explicit approval in chat ("merge" or similar). Once approved: run `gh pr merge` with `--squash` and `--delete-branch`, check out main, pull, and confirm the deploy workflow run starts (`gh run list`), then report its result.
- If a merge conflicts, stop and report; never force-push main.

## Key files
- docs/inventory.md: every page URL and how it was found
- docs/media-manifest.md: every image and where it is used
- MISSING-MEDIA.md: images that could not be retrieved
- docs/design-tokens.md and docs/plan.md: token values, component plan, URL map and open questions
- docs/alt-text-review.md and docs/client-signoff.md: written during the build, for the client
- reference/: captured HTML, CSS and screenshots of the live site
- ISSUES.md: problems found in the source content
