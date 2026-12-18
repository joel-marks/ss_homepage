# ss_homepage

Astro static rebuild of [susannahstobart.co.uk](https://susannahstobart.co.uk), replacing the
WordPress/Divi site. Astro 7, Tailwind CSS 4, static output, GitHub Pages.

Read **CLAUDE.md** first. The reference implementation is
[ss_refindyourway](https://github.com/joel-marks/ss_refindyourway).

## Site

| Command | What it does |
|---|---|
| `npm install` | Install everything |
| `npm run dev` | Local development server |
| `npm run build` | Build to `dist/` |
| `npm run check` | Type-check the Astro files |
| `npm run verify-text` | After a build: prove `dist/` says the same as the live site |
| `npm run make-favicon` | Regenerate the icons in `public/` from the logo artwork |

A push to `main` runs `.github/workflows/deploy.yml`.

## Capture tooling (dev only)

| Command | What it does |
|---|---|
| `npx playwright install chromium` | One-off browser download |
| `npm run discover` | Crawl the live site and read its sitemaps; writes `scripts/pages.json` and `docs/inventory.raw.json` |
| `npm run capture` | Save HTML, CSS and 390/768/1440px screenshots of every page into `reference/` |
| `npm run extract-text` | Extract every visible text node from `reference/html/` into `reference/text/` |
