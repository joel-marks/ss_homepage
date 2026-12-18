# Media manifest

Written 2026-12-18. Images were found by scanning `<img>` src/srcset/data-src, `<source>`, inline and linked CSS `url()` backgrounds, favicon links and `og:image` across all 14 captured pages (`node scripts/list-media.mjs`, raw output in docs/media.raw.json), then cross-checked against the WordPress REST media library (`/wp-json/wp/v2/media`), which lists 10 attachments. `/image-sitemap-1.xml` does not exist (404).

## Where the live HTML points

- Almost every `<img src>` uses a **staging host baked into production**: `https://susannahstobart.co.uk.joelmarks.se/wp-content/uploads/...` (the `srcset` attributes, by contrast, use the correct host). Same migration bug as on refindyourway.co.uk. Logged in ISSUES.md.
- The three blog-post images go through Jetpack's CDN: `https://i0.wp.com/susannahstobart.co.uk/wp-content/uploads/...?resize=...`.
- For every file below the original was fetched directly from `https://susannahstobart.co.uk/wp-content/uploads/YYYY/MM/<name>`, with the wrapper, query string and `-WIDTHxHEIGHT` suffix removed.
- No image has a footer position (the footer has no logos), no CSS background images from uploads, and no working favicon (see below).

## Retrieved: `src/assets/images/`

| Filename | Original URL | Size | Used on | Context |
|---|---|---|---|---|
| `susannah-logo.png` | https://susannahstobart.co.uk/wp-content/uploads/2025/06/susannah-logo.png | 768 × 136 | All 14 pages | Header logo. Live `alt=""`. Served at 480 wide in srcset. |
| `susannah-in-practice.webp` | .../2025/06/susannah-in-practice.webp | 1340 × 1340 | Home | Image in the "Oxfordshire based Speech and Language Therapy" intro. Live `alt=""`. |
| `logo-sp-bubbles.png` | .../2025/06/logo-sp-bubbles.png | 500 × 355 | Home | Beside the "Reach Out Today" call to action. Live `alt=""`. |
| `susannah-wall-background.jpeg` | .../2025/06/susannah-wall-background.jpeg | 1512 × 2016 | About | Photo in the "Oxfordshire based Speech and Language Therapy" section. Live `alt=""`. |
| `logos-asltip.png` | .../2025/06/logos-asltip.png | 700 × 500 | About | Professional-body logo row. Live `alt=""`. |
| `logos-hcpc.png` | .../2025/06/logos-hcpc.png | 700 × 500 | About | Professional-body logo row. Live `alt=""`. |
| `logos-r-coll.png` | .../2025/06/logos-r-coll.png | 700 × 500 | About | Professional-body logo row. Live `alt=""`. |
| `susannah-tablet-work.webp` | .../2025/06/susannah-tablet-work.webp | 1536 × 2049 | Communication, Solution Focused Practice | Same photo on both pages, in the hero section. Live `alt=""`. |

None of these is identical to a file in ss_refindyourway (checked by MD5 against all 15 files in its `src/assets/images/`). The logo and photos are different artwork.

## Deleted: in the media library but unused

Both were on no captured page. Joel decided on 2026-12-18 not to use them, and they were deleted from `src/assets/images/` (CLAUDE.md D21). They remain in git history (commit 732a8f2) and, until WordPress is switched off, at their original URLs.

| Filename | Original URL | Size |
|---|---|---|
| `susannah-folder-work.webp` | https://susannahstobart.co.uk/wp-content/uploads/2025/06/susannah-folder-work.webp | 1536 × 1955 |
| `iasti-1-150x150-1.png` | https://susannahstobart.co.uk/wp-content/uploads/2025/06/iasti-1-150x150-1.png | 150 × 150 |

## Not an uploaded file, not retrieved

- **Gravatar** (`secure.gravatar.com/avatar/b31e...?s=500&d=mm&r=g`): `og:image` and the avatar on the author archive. A third-party default ("mystery man") avatar, not site content. Not needed.
- **Favicon**: the live site has none. `/favicon.ico` returns 200 with an empty body, and no `<link rel="icon">` is in the page head. Per CLAUDE.md D6, one is derived from `logo-sp-bubbles.png` by `scripts/make-favicon.mjs` and logged (ISSUES.md #36).
- **`blob:` image** on /2025/06/26/whats-in-a-word/. Corrected 2026-12-18: this is not a runtime artefact but a broken content image. The post has a 15 × 15 `<img>` with `alt="Wave Gesture outline"` whose `src` is a `blob:` URL pasted in from the editor, so it has never loaded for a visitor and there is no file to retrieve. Logged in ISSUES.md #23.

## Not retrievable

Three blog-post images. See MISSING-MEDIA.md.
