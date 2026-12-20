# Rebuild plan

Written 2026-12-18; updated the same day with Joel's answers to §6 and then built. Read with CLAUDE.md, which wins where the two disagree; D-numbers below are this site's own. "The reference" is ss_refindyourway at commit 94d40fe. Token values are in docs/design-tokens.md.

## 1. Pages

Every page has the same chrome: top contact bar, logo and tagline band, nav band, footer.

| Page | Sections, top to bottom |
|---|---|
| `/` | Title, then text beside photo. Two service cards (blue, purple) on grey. Purple testimonial band, `id="Testimonials"`: one large quote, then three bordered cards. "Reach Out Today": bubbles image beside heading, text and button |
| `/about/` | Title, then text beside portrait. Row of three professional-body logos. Heading and two white testimonial panels (name and role left, quote right) |
| `/communication/` | Title, then text beside photo. "Eating and Swallowing Difficulties", full width. Four white testimonial panels |
| `/solution-focused-practice/` | Title, then text beside photo. Grey feature band: small heading, very large heading, text, then a white panel running off the left edge with three marked items. One testimonial panel. White training call-out on grey |
| `/contact/` | "Basic Fee Structure". "Get in touch" on grey, plus the new form |
| `/blog/` | "Blog" title, then six cards in three columns |
| `/category/blog/` | "blog" title, then the same cards with a "date \| blog" line. The newsletter band is left out (D30) |
| Post | Blue band with title and date. Body. Previous and next links. "Related Posts": three cards |

No nav item links to an on-page anchor, so there is no scroll-spy (D23). The homepage's `id="Testimonials"` is the only anchor on the site. Nothing links to it, but it is kept (rule 3) with the standard offset.

## 2. Components

**7 REUSE, 18 ADAPT, 7 NEW.** Nine reference components are not needed.

Two rules apply to every copied file and do not count as adaptations: comments that cite the reference's decision numbers are rewritten for this site, and no component contains copy, URLs, colours or this client's name.

### REUSE (unchanged)

`Container`, `Row`, `Col`, `Prose`, `PostTeaserList`, `ContactForm`, `FormField`.

`Prose` underlines links; the live site marks them by colour only. The underline stays because colour alone is not enough for some readers. It goes in client-signoff.md.

### ADAPT

| Component | Changes |
|---|---|
| `StickyHeader` | Custom element renamed from `rfyw-header` to `site-header`. Its `bar` slot holds the top bar **and** the logo band (D31) |
| `BackToTop` | Element renamed to `site-to-top`. Behaviour unchanged |
| `MobileNav` | Element renamed to `site-nav`. Hamburger at the right-hand edge of the nav band, with the contact link beside it (D36). The panel also lists email, phone and location, which the hidden top bar would otherwise take away from phone users |
| `PrimaryNav` | Heading font, 17px, centred, dark idle colour, blue active colour. Keeps the 2px underline. Scroll-spy comments removed |
| `SiteHeader` | Reduced to the grey nav band; the logo moves to `Masthead` |
| `TopContactBar` | Aligned to the 1080px content width instead of the window edge |
| `SiteFooter` | Two columns: a bordered note panel (3/5) and two stacked link lists (2/5). Footer tokens instead of accent. Links underline on hover only. Badge slot removed |
| `Section` | Background list becomes white, subtle, sunken, feature, brand (blue), brand-alt (purple). Gradients removed |
| `SectionHeading` | New `face="title"` (Quicksand, tracked) and colours `brand`, `brand-alt`, `on-accent` |
| `Button` | New `tone`: blue (default), purple |
| `TextImageSection` | Left-aligned heading option, top-aligned image option, rounded image. Opens every brochure page and also builds "Reach Out Today" |
| `PostTeaser` | `outline-soft` gains the small shadow. Titles at 18px, regular weight. Date in link blue. Category optional, since only the archive shows it. Unused variants removed |
| `TestimonialCard` | Optional heading and quote mark. Variants: `band-lead`, `band-card`, `panel-split` (About), `panel-inline`. Attributions get one consistent style; their text is unchanged |
| `TestimonialGrid` | Accepts the new variants. Masonry layout removed |
| `PostNav` | 18px bold links |
| `RelatedPosts` | Heading at 50px rather than the display size, which is 72px here |
| `BaseLayout` | This site's logo, fonts, favicon and theme colour. No scroll-spy, no badges |
| `PostLayout` | Blue title band with date above a plain white body, replacing the card on a grey page |

### NEW

| Component | Purpose |
|---|---|
| `Masthead` | Logo left, two-line tagline right; stacked on phones |
| `ServiceCard` | Bordered card with title, text and button, in blue or purple |
| `Panel` | White rounded box with the large shadow. Used by the testimonial panels and the training call-out |
| `QuoteMark` | Decorative quote mark in three sizes (D28) |
| `LogoRow` | Three logos in a row, stacked on phones |
| `OffsetPanel` | White panel that runs off the left edge inside the grey feature band |
| `FeatureItem` | Marker, title and rich text, for the three items in that panel (D28) |

### Not needed

`Hero` (every page here opens with a title above a text and image row, which `TextImageSection` already does), `NavScrollSpy`, `IconBulletList`, `IconFeatureRow`, `FeatureList`, `CourseCard`, `MediaPromo`, `Pill`, `ProfileCard`.

### Supporting files

Copied unchanged: `global.css`, `osf.css`, `.nojekyll`, `tsconfig.json`. Copied with this site's values: `tokens.css`, `astro.config.mjs`, `deploy.yml`, `lib/posts.ts`, `content.config.ts`, `lib/markdown-fixes.mjs`, `scripts/make-favicon.mjs` (crops the two bubbles from `logo-sp-bubbles.png`), `data/site.ts`, `data/images.ts`.

## 3. Structure

### URLs and files

Same settings as the reference: static output, no `base`, `trailingSlash: 'always'`, `build.format: 'directory'`.

| Live URL | File |
|---|---|
| `/` | `src/pages/index.astro` |
| `/about/` | `src/pages/about.astro` |
| `/communication/` | `src/pages/communication.astro` |
| `/solution-focused-practice/` | `src/pages/solution-focused-practice.astro` |
| `/contact/` | `src/pages/contact.astro` |
| `/blog/` | `src/pages/blog/index.astro` |
| `/category/blog/` | `src/pages/category/blog.astro` |
| `/author/admin/` | Redirect entry in `astro.config.mjs` |
| The six posts | `src/pages/[...post].astro`, from these files under `src/content/blog/`: |
| `/2023/02/09/it-aint-what-you-do-its-the-way-that-you-do-it/` | `2023/02/09/it-aint-what-you-do-its-the-way-that-you-do-it.md` |
| `/2023/03/19/lets-get-loud/` | `2023/03/19/lets-get-loud.md` |
| `/2023/07/25/finding-a-bridge-over-troubled-waters/` | `2023/07/25/finding-a-bridge-over-troubled-waters.md` |
| `/2024/02/13/mind-the-gap-bridging-the-lack-of-communication-therapy-in-oxfordshire-and-beyond/` | `2024/02/13/mind-the-gap-bridging-the-lack-of-communication-therapy-in-oxfordshire-and-beyond.md` |
| `/2024/10/14/dont-worry-be-happy/` | `2024/10/14/dont-worry-be-happy.md` |
| `/2025/06/26/whats-in-a-word/` | `2025/06/26/whats-in-a-word.md` |

The date folders make each post's collection ID its full path, so `postHref` works as in the reference and editing a date can never change a URL.

**Redirect (D17).** Astro's `redirects` setting should produce what D17 asks for in a static build: meta refresh, canonical to `/blog/`, noindex. Check the emitted file at build time; if anything is missing, write the page by hand at `src/pages/author/admin.astro`.

### Blog collection

The reference's schema with one field added and one made unnecessary:

| Field | Type | Notes |
|---|---|---|
| (slug) | from the file path | No field, so nothing can drift |
| `title` | string | As shown in the post heading |
| `navTitle` | string, optional | **New.** "What's in a Word" has a straight apostrophe in its browser title and in the "next" link, but a curly one in its heading |
| `pubDate`, `updatedDate` | date | From each page's structured data |
| `category` | string | "blog" for all six |
| `excerpt` | string | Long version: blog index and archive |
| `excerptShort` | string | Short version: related posts |
| `description` | string, optional | Unused for now: no live page has a meta description |

Order is newest first. The live index places cards column by column in the markup but reads the same way on screen. Related posts are the three newest others, so the reference's route gains a limit of three.

### Footer links (D22)

Six real `<a>` elements with the live text, from `data/site.ts`: About, Speech & Language Therapy (`/communication/`), Solution Focused Practice, Pricing and Contact (`/contact/`), Read the blog (`/blog/`), Upcoming workshops (https://refindyourway.co.uk/training/, D29).

### Headings (D18)

| Page | `<h1>` | Demoted to `<h2>`, same look |
|---|---|---|
| `/communication/` | Communication | Eating and Swallowing Difficulties |
| `/solution-focused-practice/` | Solution Focused Practice | Why Choose Solutions Focused Practice? |
| `/contact/` | Basic Fee Structure | Get in touch |
| `/blog/` | Blog (an `<h2>` today, and the page has no `<h1>`) | none |

### Markdown

- The posts use `<sup>` for ® and "th"; kept as inline HTML. Bold words next to non-breaking spaces need checking after rendering.
- "Don’t Worry, Be Happy" ends with a bare URL that is plain text on the live site. GFM would turn it into a link, so `markdown-fixes.mjs` gets the same narrow unwrap as the reference, for this one URL.
- The broken 15 × 15 image in "What’s in a Word" (ISSUES.md #23) is left out; there is no file.

### Metadata

Browser titles stay exactly as they are ("SLT - Susannah Stobart" and so on). Site name is "Susannah Stobart". Page language is `en-GB`; the live site says `en-US`. No meta descriptions are added, since that would be new copy; client-signoff.md will suggest them.

### Checking the text

`verify-text.mjs` skips `author-admin`. Its EXPECTED list will name: the copyright year and dropped hosting text, "Skip to content", the four form strings, the hidden "Success!", and the newsletter strings (D30).

## 4. Build order

1. Scaffold, tokens, fonts, favicon, `BaseLayout`.
2. Chrome: top bar, masthead, nav, footer, back-to-top.
3. Layout and content components, then Home and About.
4. Communication and Solution Focused Practice.
5. Blog collection, index, archive, posts, redirect.
6. Contact page and form.
7. `npm run build`, `npm run verify-text`, then visual checks at 390, 768, 981 and 1440px.
8. Alt-text review, client sign-off list, deploy workflow, CNAME.

## 5. Risks

- **The footer and purple band will look different.** AA contrast needs darker grounds, not just darker text (D27).
- **Nav at 981px.** The six labels wrap on the live site. The smaller nav text should fit on one line, but this needs checking first.
- **Three post images are missing** (MISSING-MEDIA.md). Without the originals, those two posts ship without pictures, with no placeholder or gap.
- **Feeds and sitemap.** WordPress serves `/feed/` and `/sitemap_index.xml`; the rebuild will not, as on the reference. Search engines find the pages through links.
- **The form cannot be fully tested locally.** OpenSendForm only answers allowed origins, so the real test is on the live domain.
- **Privacy.** The form sends visitor data to OpenSendForm and Cloudflare, and this site has no privacy notice. Raise it in client-signoff.md.

## 6. Decisions from Joel

All eight questions were answered on 2026-12-18. CLAUDE.md holds the binding wording.

| Question | Answer | CLAUDE.md |
|---|---|---|
| Q1. Form heading | No new heading; the form sits under "Get in touch" | D25 |
| Q2. Form placement | Beside the contact details on desktop, below them on mobile | D26 |
| Q3. Contrast on coloured grounds | Accept the darker blue, purple and footer grounds | D27 |
| Q4. Quote marks and arrow circles | Text characters or CSS, no icon library, no drawn SVG | D28 |
| Q5. Dead links to the sister site | Both go to https://refindyourway.co.uk/training/, text unchanged | D29 |
| Q6. Newsletter band on /category/blog/ | Left out; removed text recorded in client-signoff.md | D30 |
| Q7. What stays on screen when scrolling | Only the nav band; top bar and logo slide away together | D31 |
| Q8. Form key and fields | Key ending `1ca9`; sends name, email and message | D32 |

Still useful before launch, if they can be found: the three originals in MISSING-MEDIA.md.

## 7. Differences from this plan in the build

- **`PostTeaserList` was adapted, not reused unchanged.** Its variant list and default named a card style that this site's `PostTeaser` does not have.
- **`global.css` changed in three places.** Body text is weight 500, font smoothing matches the live site, and headings no longer use balanced wrapping, so they break where the live ones do.
- **`--text-nav` has a steeper ramp** (15px at 981px to 17px at 1350px). The proposed ramp gave about 16px at 981px, too wide for six labels on one line.
- **New tokens:** `--space-nav-x`, `--space-nav-y`, `--space-title-gap`, `--size-quote-sm`, `--size-quote-md`, `--size-quote-lg` and `--size-marker`.
- **Quote marks use Quicksand, not the heading font.** Questrial's “ is two slanted bars; Quicksand's is rounded like the live mark.
- **`Panel` and `OffsetPanel` are in `components/layout/`.** `OffsetPanel` takes the position of the live panel but not its extra space below.
- **`excerptShort` is optional** (ISSUES.md #35).
- **Heading levels below `<h1>` run in order.** Service cards and homepage testimonials are `<h2>`, and "Empowering Change Through Solution Focused Conversations" is a paragraph, because it sits above the heading it introduces. The look and text are unchanged.
- **Section spacing is a little tighter than live.** The live site adds 27px of row padding inside each section's 54px; the rebuild uses the 54px token only.
- **TypeScript stays at 6**, as in the reference. Version 7 exists, but `@astrojs/check` does not support it yet.
- **`verify-text` also compares whole paragraphs and browser titles**, so a lost space beside a link fails the check.
