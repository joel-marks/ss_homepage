# Page inventory

Discovery run 2026-12-18 with `npm run discover` (scripts/discover.mjs): a recursive Playwright crawl of rendered links (top bar, header menu, footer, body), merged with the Yoast sitemaps (`/sitemap.xml` and `/wp-sitemap.xml` both redirect to `/sitemap_index.xml`, which lists post, page, category and author sitemaps). Raw data: docs/inventory.raw.json. The page list that drives capture and verification is scripts/pages.json.

**14 pages**: 12 found by both, 0 by crawl only, 2 by sitemap only.

**Contact / pricing page: https://susannahstobart.co.uk/contact/** (the live page has the fee structure and a contact block; it has no form).

| URL | Slug | Found via | Notes |
|---|---|---|---|
| / | `home` | Sitemap + crawl; header (12 pages), body (1 pages) | Homepage. |
| /2023/02/09/it-aint-what-you-do-its-the-way-that-you-do-it/ | `2023-02-09-it-aint-what-you-do-its-the-way-that-you-do-it` | Sitemap + crawl; body (2 pages) | Blog post. |
| /2023/03/19/lets-get-loud/ | `2023-03-19-lets-get-loud` | Sitemap + crawl; body (3 pages) | Blog post. |
| /2023/07/25/finding-a-bridge-over-troubled-waters/ | `2023-07-25-finding-a-bridge-over-troubled-waters` | Sitemap + crawl; body (5 pages) | Blog post. |
| /2024/02/13/mind-the-gap-bridging-the-lack-of-communication-therapy-in-oxfordshire-and-beyond/ | `2024-02-13-mind-the-gap-bridging-the-lack-of-communication-therapy-in-oxfordshire-and-beyond` | Sitemap + crawl; body (6 pages) | Blog post. |
| /2024/10/14/dont-worry-be-happy/ | `2024-10-14-dont-worry-be-happy` | Sitemap + crawl; body (6 pages) | Blog post. |
| /2025/06/26/whats-in-a-word/ | `2025-06-26-whats-in-a-word` | Sitemap + crawl; body (6 pages) | Blog post. |
| /about/ | `about` | Sitemap + crawl; header (12 pages), footer-js (12 pages) |  |
| /author/admin/ | `author-admin` | **Sitemap only**; — | Author archive, lists 3 posts. Not linked from any page. |
| /blog/ | `blog` | Sitemap + crawl; header (12 pages), footer-js (12 pages) | Blog index; 6 posts, no pagination (/blog/page/2/ canonicalises to /blog/). |
| /category/blog/ | `category-blog` | **Sitemap only**; — | Category archive, lists the 6 posts. Not linked from any page. |
| /communication/ | `communication` | Sitemap + crawl; header (12 pages), body (2 pages), footer-js (12 pages) | Nav label: "Speech and Language Therapy"; page title "SLT". |
| /contact/ | `contact` | Sitemap + crawl; header (12 pages), body (1 pages), footer-js (12 pages) | **Contact / pricing page** (nav label "Contact and Fees", footer "Pricing and Contact"). Has the fees; the new OpenSendForm form goes here. |
| /solution-focused-practice/ | `solution-focused-practice` | Sitemap + crawl; header (12 pages), body (2 pages), footer-js (12 pages) |  |

## Flagged: found in only one source

- `/category/blog/` and `/author/admin/` are in the sitemap but no page links to them. Both return 200 with their own canonical URL, so they are real pages and are captured. Whether to rebuild them is a planning decision (the reference rebuilt its category archive, D2).
- Nothing was found by crawl only.

## Notes on how links are built

- The header menu holds 6 links (Home, About, Speech and Language Therapy → /communication/, Solution Focused Practice, Blog, Contact and Fees), and is rendered twice on every page (desktop and mobile). The top contact bar holds a mailto, a tel and a Google Maps link, so it adds no pages.
- The footer link lists ("Explore Our Services", "Stay Informed") are **not `<a>` tags**: they are Divi "clickable" text modules whose targets sit in a JS array (`et_link_options_data`). A crawl of anchors alone misses them; the script reads that array too. Logged in ISSUES.md.
- Footer "Upcoming workshops" points off-site to the sister site: https://refindyourway.co.uk/solution-focused-brief-therapy-training/. The homepage also links to https://refindyourway.co.uk/.
- Other external links: https://maps.app.goo.gl/uNKirJ2qkBAXkY3V9, https://www.ucl.ac.uk/pals/study/masters/msc-speech-and-language-sciences, https://www.oxfordhealth.nhs.uk/stroke-rehabilitation-unit-osru/.
- Internal files linked (PDFs and so on): none.
- Rejected as not pages: `/blog/page/2/` (200 but canonical is `/blog/`, no posts), WordPress feeds, `wp-json`, `wp-admin`.
- Post URLs are date-based (`/YYYY/MM/DD/slug/`) and must be kept.
- robots.txt asks for a 60s crawl delay; the crawl used 1s between pages for 14 pages.
