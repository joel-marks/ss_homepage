# ss_homepage

Astro static rebuild of [susannahstobart.co.uk](https://susannahstobart.co.uk), replacing the
WordPress/Divi site. Not yet scaffolded: this repo currently holds the rules, the captured
reference and the tooling.

Read **CLAUDE.md** first. The reference implementation is
[ss_refindyourway](https://github.com/joel-marks/ss_refindyourway).

## Tooling (dev only)

| Command | What it does |
|---|---|
| `npm install` | Install Playwright and the HTML parser |
| `npx playwright install chromium` | One-off browser download |
| `npm run discover` | Crawl the live site and read its sitemaps; writes `scripts/pages.json` and `docs/inventory.raw.json` |
| `npm run capture` | Save HTML, CSS and 390/768/1440px screenshots of every page into `reference/` |
| `npm run extract-text` | Extract every visible text node from `reference/html/` into `reference/text/` |
| `npm run verify-text` | After a build: diff `dist/` against the captured live text |
