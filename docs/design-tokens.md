# Design tokens

Written 2026-12-18 from `reference/css/`, the captured HTML, and computed styles measured at 390, 768, 980, 981 and 1440px (method at the end). Where CSS and computed style disagree, the computed value wins.

Names follow ss_refindyourway's `src/styles/tokens.css` wherever the role is the same, so copied components keep working and only values change. §7 is the proposed file; §8 counts how close the mapping is.

## 1. Colour: what the live site uses

The site sets no usable palette variables. The customizer file supplies a few defaults and Divi modules override them one by one.

| Live value | Role on the live site | Token |
|---|---|---|
| `#ffffff` | Page, cards | `--color-bg`, `--color-surface` |
| `#474747` | Brochure body text, idle nav, one h2 | `--color-fg`, `--color-heading-alt`, `--color-fg-mobile-nav` |
| `#3c3a47` | Post body, excerpts, some testimonials | `--color-fg` (normalised: the difference is not perceptible) |
| `#0e0c19` | Default heading, card titles | `--color-heading` |
| `#558bbe` | Brand blue: page titles, card border, quote marks, buttons, links, dates, post header band | `--color-brand` (new), plus the darker blues in §2 |
| `#9877b3` | Brand purple: top bar, testimonial band, card border, quote marks, "read more" | `--color-brand-alt` (new), plus the darker purple in §2 |
| `#8f65b2` | Header tagline | `--color-muted-text` |
| `#f4f4f4` | Opening section on inner pages | `--color-surface-subtle` |
| `#f2f2f2` | Training call-out section | `--color-surface-subtle` (normalised) |
| `#ededed` | Home service cards, contact "Get in touch" | `--color-surface-sunken` |
| `#edeeef` | Nav band | `--color-header-mobile` |
| `#7c7e7f` | Feature band on /solution-focused-practice/ | `--color-surface-feature` (new) |
| `#9e9e9e` / `#8e8e8e` / `#7a7a7a` | Footer ground / note panel / bottom strip | `--color-footer`, `--color-footer-panel`, `--color-footer-strong` (new) |
| `#d1d1d1` | Copyright line | `--color-on-footer-muted` (new) |
| `rgba(0,0,0,.08)` | Blog card border, 2px | `--color-border` (same value as the reference) |

There are no gradients on this site.

## 2. Contrast (D4)

On refindyourway only small sage text failed AA, so a darker text token was enough. Here the small text is mostly **white on a brand colour**, so the ground itself has to darken. Only grounds that carry small text change.

| Where | Live | Ratio | Proposed | Ratio |
|---|---|---|---|---|
| White on blue: buttons, post header band | `#558bbe` | 3.61 | `#4279ad` `--color-accent` | 4.60 |
| Blue small text: links, dates, roles, active nav | `#558bbe` | 3.08 to 3.61 | `#3c6e9e` `--color-link` | 4.58 to 5.36 |
| White on purple: top bar, testimonial band, purple button | `#9877b3` | 3.73 | `#8b66a9` `--color-muted` | 4.59 |
| Purple small text on white: "read more", tagline | `#9877b3`, `#8f65b2` | 3.73, 4.49 | `#8b66a9` `--color-muted-text` | 4.59 |
| White on feature band | `#7c7e7f` | 4.08 | `#747677` | 4.56 |
| White on footer | `#9e9e9e` | 2.68 | `#757575` | 4.61 |
| White on footer note panel | `#8e8e8e` | 3.28 | `#666666` | 5.74 |
| Copyright line | `#d1d1d1` on `#7a7a7a` | 2.81 | `#d1d1d1` on `#595959` | 4.59 |

The original brand blue and purple stay for headings of 24px and up (AA for large text is 3:1; the lowest here is 3.08), borders and quote marks. The footer is the most visible change. Approved: CLAUDE.md D27.

## 3. Typography

| Live family | Token | Used for | Weights to fetch |
|---|---|---|---|
| Questrial | `--font-heading` | Most headings, nav, card titles, tagline | 400 (the only weight it has) |
| Noto Sans | `--font-body` | Body, buttons, dates, top bar | 300, 500, 700 |
| Quicksand | `--font-title` (new) | Page titles, service card titles, "Blog" | 500, 600 |

- Body text is weight **500**, not 400. The quotes in the purple band are 300.
- The live site asks for Questrial at 500 and 600. 500 renders as the regular face. 600 (the tagline) is browser-made bold; keep that, because no real bold exists.
- The live site requests every Noto Sans weight plus italics; five files replace them. Subsets: latin and latin-ext.

Desktop sizes, and the fluid scale that replaces Divi's mobile overrides (390px to 1350px):

| Token | Live desktop | Live at 390 | Proposed | Role |
|---|---|---|---|---|
| `--text-display` | 72px / 1.15 | 24px | 36 to 72px | Post title, "blog" archive title, "Why Choose…" |
| `--text-4xl` | 50px / 1.2 | 20px | 30 to 50px | Section headings, "Blog", "Related Posts" |
| `--text-3xl` | 28px / 1.4, 600, 1px tracking | 15px | 24 to 28px | Page titles (Quicksand) |
| `--text-2xl` | 26px / 1.3 | 17px | 24 to 26px | Service card titles (Quicksand) |
| `--text-xl` | 24px / 1.4 | 15px | 20 to 24px | Quote headings, archive post titles, contact email |
| `--text-lg` | 20px / 1.75 | 14px | 18 to 20px | Tagline |
| `--text-base-lg`, `--text-base` | 18px / 1.4 | 14 to 18px | 18px | Footer headings, card titles, feature titles |
| `--text-lead` | 17px / 1.75 | 14px | 17px | Brochure body |
| `--text-body` | 16px / 1.75 | 16px | 16px | Posts, testimonials, footer |
| `--text-sm` | 14px / 1.75 | 14px | 14px | Dates, excerpts; also the top bar and copyright (13px live) |
| `--text-nav` | 17px, uppercase | n/a | 15 to 17px | Nav |
| `--text-button` | 14px, 700 | 14px | 14px | Buttons |

The live mobile page title (15px) is barely larger than its 14px body text, which is what D1 fixes. `--text-2xl` stops at 24px so the brand colours still count as large text. The nav shrinks slightly because at 981px the live menu wraps onto two lines.

## 4. Spacing, widths, breakpoints

| Live | Token | Notes |
|---|---|---|
| 54px section padding (50px at 980px and below) | `--space-section`, `--space-section-sm` | |
| 27px row padding, so 54px between rows | `--space-row-y` | Reference: 40px |
| 5.5% column gap | `--space-col-x` | Same |
| about 30px between modules | `--space-module` | Same |
| 20px testimonial and footer panel padding | `--space-card-pad-sm` | Same. Service cards (22px) and blog cards (19px) normalise to it |
| 27px 30px white panels | `--space-card-pad` | 30px |
| 60px / 42px between archive posts | `--space-card-y`, `--space-card-y-sm` | Same |
| 39px side margin at 390px | `--space-page-x` | Reference: 22px |
| 1080px content (80% of the window below 1350px) | `--width-wide`, `--width-default` | 1158px, because `Container` includes the gutter: 1080 + 2 × 39 |
| 1020px blog grid | `--width-prose` | 1098px on the same basis |
| Logo 510 × 90, 312 × 55 on phones | `--size-logo-w`, `--size-logo-h` | |

Breakpoints are the same Divi set: 480, 768, **981** (nav swap and column stacking) and 1350px.

## 5. Radii

6px default (`--radius`), 4px service cards (`--radius-sm`), 12px feature panel corner (`--radius-lg`), 100px buttons (`--radius-pill`). Photos have rounded corners too.

## 6. Shadows

| Live | Token | Where |
|---|---|---|
| `0 24px 72px -12px rgba(0,0,0,.12)` | `--shadow-card` | White panels, related posts. Identical to the reference |
| `0 12px 18px -6px rgba(0,0,0,.3)` | `--shadow-soft` | Cards in the purple band |
| `0 12px 18px -15px rgba(0,0,0,.3)` | `--shadow-sm` | Blog index cards |
| `0 3px 5px -3px rgba(0,0,0,.3)` | `--shadow-nav` | Nav band at rest, so D9's resting shadow is the live one |
| `0 12px 18px -8px #b4c8e8` | none | One testimonial on /solution-focused-practice/; normalised to `--shadow-card` |

## 7. `src/styles/tokens.css` values

As proposed in planning. `src/styles/tokens.css` is now the source of truth; docs/plan.md §7 lists where it differs. The comments mark names that do not exist in the reference.

```css
@theme {
  /* resets as in the reference: --color-*, --font-*, --text-*, --breakpoint-*, --radius-*, --shadow-* : initial */
  --breakpoint-sm: 480px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 981px;
  --breakpoint-xl: 1350px;

  --font-heading: var(--font-heading-face), ui-sans-serif, system-ui, sans-serif;
  --font-body: var(--font-body-face), ui-sans-serif, system-ui, sans-serif;
  --font-title: var(--font-title-face), ui-sans-serif, system-ui, sans-serif; /* new */
  --default-font-family: var(--font-body);

  --text-display: clamp(36px, 1.3359rem + 3.75vw, 72px);
  --text-display--line-height: 1.15;
  --text-4xl: clamp(30px, 1.3672rem + 2.0833vw, 50px);
  --text-4xl--line-height: 1.2;
  --text-3xl: clamp(24px, 1.3984rem + 0.4167vw, 28px);
  --text-3xl--line-height: 1.4;
  --text-2xl: clamp(24px, 1.4492rem + 0.2083vw, 26px);
  --text-2xl--line-height: 1.3;
  --text-xl: clamp(20px, 1.1484rem + 0.4167vw, 24px);
  --text-xl--line-height: 1.4;
  --text-lg: clamp(18px, 1.0742rem + 0.2083vw, 20px);
  --text-lg--line-height: 1.75;
  --text-base-lg: 18px;
  --text-base-lg--line-height: 1.4;
  --text-base: 18px;
  --text-base--line-height: 1.4;
  --text-lead: 17px;
  --text-lead--line-height: 1.75;
  --text-body: 16px;
  --text-body--line-height: 1.75;
  --text-sm: 14px;
  --text-sm--line-height: 1.75;
  --text-nav: clamp(15px, 0.8867rem + 0.2083vw, 17px);
  --text-nav--line-height: 1;
  --text-button: 14px;
  --text-button--line-height: 1.7;
  --tracking-title: 1px; /* new */

  --color-bg: #ffffff;
  --color-fg: #474747;
  --color-heading: #0e0c19;
  --color-heading-alt: #474747;
  --color-brand: #558bbe; /* new */
  --color-brand-alt: #9877b3; /* new */
  --color-accent: #4279ad;
  --color-accent-strong: #3c6e9e;
  --color-on-accent: #ffffff;
  --color-link: #3c6e9e;
  --color-muted: #8b66a9;
  --color-muted-text: #8b66a9;
  --color-border: rgb(0 0 0 / 0.08);
  --color-border-card: #bcbcb8;

  --color-surface: #ffffff;
  --color-surface-subtle: #f4f4f4;
  --color-surface-sunken: #ededed;
  --color-surface-feature: #747677; /* new */
  --color-surface-translucent: rgb(255 255 255 / 0.76);
  --color-field: rgb(255 255 255 / 0.5);
  --color-header-mobile: #edeeef;
  --color-fg-mobile-nav: #474747;
  --color-footer: #757575; /* new */
  --color-footer-panel: #666666; /* new */
  --color-footer-strong: #595959; /* new */
  --color-on-footer-muted: #d1d1d1; /* new */
  --color-error: #8c001a;

  --spacing: 4px;
  --space-section: 54px;
  --space-section-sm: 50px;
  --space-gutter: 60px;
  --space-row-y: 54px;
  --space-module: 30px;
  --space-col-x: 5.5%;
  --space-card-y: 60px;
  --space-card-y-sm: 42px;
  --space-card-pad: 30px;
  --space-card-pad-sm: 20px;
  --space-page-x: 39px;
  --space-nav-underline-offset: 8px;
  --space-float: 20px;

  --width-wide: 1158px;
  --width-default: 1158px;
  --width-prose: 1098px;
  --size-logo-w: 510px;
  --size-logo-h: 90px;
  --size-nav-underline: 2px;
  --size-float: 48px;

  --radius-sm: 4px;
  --radius: 6px;
  --radius-lg: 12px;
  --radius-pill: 100px;

  --shadow-card: 0 24px 72px -12px rgb(0 0 0 / 0.12);
  --shadow-soft: 0 12px 18px -6px rgb(0 0 0 / 0.3);
  --shadow-sm: 0 12px 18px -15px rgb(0 0 0 / 0.3);
  --shadow-nav: 0 3px 5px -3px rgb(0 0 0 / 0.3);
  --shadow-nav-scrolled: 0 1px 2px rgb(0 0 0 / 0.06), 0 12px 28px -12px rgb(0 0 0 / 0.20);
  --shadow-float: 0 4px 10px -2px rgb(0 0 0 / 0.14), 0 14px 30px -12px rgb(0 0 0 / 0.28);
}

:root {
  --nav-h: 50px; /* no-JS fallback for the nav band only; measured at runtime */
  --topbar-h: 0px;
  --anchor-offset: calc(var(--nav-h) + 10vh);
  --duration-chrome: 250ms;
  --ease-chrome: cubic-bezier(0.4, 0, 0.2, 1);
}
/* @media (min-width: 981px) sets --nav-h: 48px; reduced motion sets --duration-chrome: 0ms */
```

## 8. How close the mapping is

Counting tokens, not their paired line heights:

- This site needs **85** tokens. **76 (89%)** use a reference name: 41 with the same value, 35 with a new one.
- **9** are new: `--font-title`, `--tracking-title`, `--color-brand`, `--color-brand-alt`, `--color-surface-feature`, `--color-footer`, `--color-footer-panel`, `--color-footer-strong`, `--color-on-footer-muted`.
- **16** reference tokens are dropped because nothing here uses them: `--color-border-muted`, `--color-surface-sage`, `--color-surface-contact`, `--color-pill-bg`, `--color-pill-border`, `--gradient-warm`, `--gradient-cool`, `--gradient-sand`, `--gradient-grey`, `--gradient-book`, `--size-profile-photo`, `--size-rule`, `--radius-xl`, `--radius-2xl`, `--radius-3xl`, `--shadow-book`.

So the structure carries over well but the look does not. Nearly every core colour, all the fonts and most of the type scale differ. Two names fit loosely: `--color-muted` is the purple secondary brand colour here, and `--color-header-mobile` colours the nav band at every width. Both keep the copied components working.

## How these were measured

A read-only Playwright pass loaded the captured HTML of eight pages (the six brochure and index pages, the category archive and one post) with scripts removed and styles, fonts and images from the live site. It recorded computed styles at each width. The scripts ran from a temporary folder and are not committed. Colours and spacing were checked by eye against `reference/screenshots/`.
