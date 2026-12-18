# Rebuild plan

Written 2026-12-18. Nothing has been scaffolded or built. Read with CLAUDE.md, which wins where the two disagree; D-numbers below are this site's own. "The reference" is ss_refindyourway at commit 94d40fe. Token values are in docs/design-tokens.md.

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
| `/category/blog/` | "blog" title, then the same cards with a "date \| blog" line. Newsletter band (Q6) |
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
| `StickyHeader` | Custom element renamed from `rfyw-header` to `site-header`. Its `bar` slot holds the top bar **and** the logo band (Q7) |
| `BackToTop` | Element renamed to `site-to-top`. Behaviour unchanged |
| `MobileNav` | Element renamed to `site-nav`. Hamburger centred in the nav band. The panel also lists email, phone and location, which the hidden top bar would otherwise take away from phone users |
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
| `QuoteMark` | Decorative quote mark in three sizes (Q4) |
| `LogoRow` | Three logos in a row, stacked on phones |
| `OffsetPanel` | White panel that runs off the left edge inside the grey feature band |
| `FeatureItem` | Marker, title and rich text, for the three items in that panel (Q4) |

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

Six real `<a>` elements with the live text, from `data/site.ts`: About, Speech & Language Therapy (`/communication/`), Solution Focused Practice, Pricing and Contact (`/contact/`), Read the blog (`/blog/`), Upcoming workshops (Q5).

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

`verify-text.mjs` skips `author-admin`. Its EXPECTED list will name: the copyright year and dropped hosting text, "Skip to content", the four form strings, the hidden "Success!", and the newsletter strings if Q6 is approved.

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

- **The footer and purple band will look different.** AA contrast needs darker grounds, not just darker text (Q3).
- **Nav at 981px.** The six labels wrap on the live site. The smaller nav text should fit on one line, but this needs checking first.
- **Three post images are missing** (MISSING-MEDIA.md). Without the originals, those two posts ship without pictures.
- **Feeds and sitemap.** WordPress serves `/feed/` and `/sitemap_index.xml`; the rebuild will not, as on the reference. Search engines find the pages through links.
- **The form cannot be fully tested locally.** OpenSendForm only answers allowed origins, so the real test is on the live domain.
- **Privacy.** The form sends visitor data to OpenSendForm and Cloudflare, and this site has no privacy notice. Raise it in client-signoff.md.

## 6. Decisions needed from Joel

1. **Form heading.** Recommendation: add no new heading. The existing "Get in touch" sits above both the contact details and the form, and labels the form for screen readers. If you want one, I suggest "Send a message".
2. **Form placement.** Recommendation: inside the "Get in touch" section, which is half empty on desktop. Contact details on the left (2/5), form on the right (3/5); on phones the form goes below the details.
3. **Contrast on coloured backgrounds.** Recommendation: accept the darker grounds in design-tokens.md §2. Blue and purple shift slightly; the footer goes from light to mid grey. The alternative is to exempt the footer or the purple band and log it.
4. **Quote marks and arrow circles.** The live site draws these with the Font Awesome icon font. Recommendation: no icon library. Use a large “ character in the heading font, and a → character in a CSS circle. They will look close, not identical.
5. **Dead link to the sister site.** "Upcoming workshops" (footer, every page) and "Find out more" (Solution Focused Practice) go to a page that now returns 404. Recommendation: point both to https://refindyourway.co.uk/training/ and keep the link text. The same address printed in the text of "Don’t Worry, Be Happy" stays as it is.
6. **Newsletter band on /category/blog/.** Its form is wired to a Divi demo Mailchimp account, so sign-ups never reach Susannah. Recommendation: leave the band out. This removes visible text, so it needs your approval; otherwise I reproduce it inert, as on refindyourway.
7. **What stays on screen when scrolling.** This header has three bands, about 190px tall on desktop. Recommendation: only the nav band (about 50px) stays; the top bar and logo band slide away together on scroll down and return on scroll up.
8. **Form key and fields.** `docs/form-snippet.html` already holds a key ending `1ca9`, different from refindyourway's, but with only `email` and `message` fields. Is that the final key, and will the form accept a `name` field too? Recommendation: keep the key if it is this site's own, and add `name` in OpenSendForm before the build.

Also needed before launch, if you can find them: the three originals in MISSING-MEDIA.md.
