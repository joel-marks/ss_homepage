// Checks that every arrow-in-circle (ArrowCircle) is centred in its circle at
// 390px and 1440px: the arrow element's box, and the ink actually painted
// (found from a zoomed screenshot), each within 1px of the circle centre.
// Writes the zoomed screenshots to ARROW_DIR (default /tmp/ss-homepage-arrow-shots).
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, statSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../dist', import.meta.url));
const OUT = process.env.ARROW_DIR || "/tmp/ss-homepage-arrow-shots";
const ZOOM = 8;
const TOLERANCE = 1;
mkdirSync(OUT, { recursive: true });

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!existsSync(p)) { res.writeHead(404); res.end('nf'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const PORT = server.address().port;

const USES = [
  { name: 'back-to-top', route: '/', pick: 'site-to-top button', reveal: true },
  { name: 'feature-1', route: '/solution-focused-practice/', pick: '[data-direction]', nth: 0 },
  { name: 'feature-2', route: '/solution-focused-practice/', pick: '[data-direction]', nth: 1 },
  { name: 'feature-3', route: '/solution-focused-practice/', pick: '[data-direction]', nth: 2 },
];

// The component supports all four directions; the site uses up and right.
// Each variant is checked by turning the live circle to that direction.
for (const base of USES.slice(0, 2)) {
  for (const dir of ['up', 'right', 'down', 'left']) {
    if (dir === (base.name === 'back-to-top' ? 'up' : 'right')) continue;
    USES.push({ ...base, name: `${base.name}-${dir}`, dir });
  }
}

const browser = await chromium.launch();
let failed = 0;
for (const width of [390, 1440]) {
  for (const use of USES) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: ZOOM });
    const page = await ctx.newPage();
    await page.goto(`http://localhost:${PORT}${use.route}`, { waitUntil: 'networkidle' });
    if (use.reveal) {
      await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 1.5, behavior: 'instant' }));
      await page.waitForTimeout(600);
    } else {
      await page.locator(use.pick).nth(use.nth).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await page.waitForTimeout(800);
    }
    if (use.dir) {
      await page.locator('[data-direction]').nth(use.nth ?? 0).evaluate((c, d) => { c.dataset.direction = d; }, use.dir);
    }
    const circleSel = use.reveal ? `${use.pick} [data-direction]` : use.pick;
    const circle = page.locator(circleSel).nth(use.nth ?? 0);
    const rects = await circle.evaluate((c) => {
      const a = c.querySelector('.arrow').getBoundingClientRect();
      const r = c.getBoundingClientRect();
      return { c: { x: r.x, y: r.y, w: r.width, h: r.height }, a: { x: a.x, y: a.y, w: a.width, h: a.height },
        dir: c.dataset.direction };
    });
    const box = rects.c;
    // Whole-pixel clip, so the circle's true (fractional) centre can be
    // located inside it exactly.
    const clip = { x: Math.floor(box.x) - 6, y: Math.floor(box.y) - 6, width: Math.ceil(box.w) + 14, height: Math.ceil(box.h) + 14 };
    const shot = await page.screenshot({ clip });
    const centre = { x: box.x + box.w / 2 - clip.x, y: box.y + box.h / 2 - clip.y };
    const file = `${OUT}/${use.name}-${width}.png`;
    (await import('node:fs')).writeFileSync(file, shot);

    // Ink: near-white pixels well inside the circle, read back through a canvas.
    const ink = await page.evaluate(async ({ b64, zoom, centre, size }) => {
      const img = new Image();
      img.src = 'data:image/png;base64,' + b64;
      await img.decode();
      const cv = document.createElement('canvas');
      cv.width = img.width; cv.height = img.height;
      const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, cv.width, cv.height).data;
      const R = (size * zoom) / 2, cx = centre.x * zoom, cy = centre.y * zoom;
      let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
      for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) {
        if (Math.hypot(x - cx, y - cy) > R * 0.85) continue;
        const i = (y * cv.width + x) * 4;
        if (d[i] > 160 && d[i + 1] > 160 && d[i + 2] > 160) {
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
      }
      return { cx: ((x0 + x1 + 1) / 2 - cx) / zoom, cy: ((y0 + y1 + 1) / 2 - cy) / zoom,
        w: (x1 - x0 + 1) / zoom, h: (y1 - y0 + 1) / zoom };
    }, { b64: shot.toString('base64'), zoom: ZOOM, centre, size: box.w });

    const domDx = rects.a.x + rects.a.w / 2 - (box.x + box.w / 2);
    const domDy = rects.a.y + rects.a.h / 2 - (box.y + box.h / 2);
    const ok = [domDx, domDy, ink.cx, ink.cy].every((v) => Math.abs(v) <= TOLERANCE);
    if (!ok) failed++;
    const f = (v) => v.toFixed(2).padStart(6);
    console.log(`${ok ? '✓' : '✗'} ${String(width).padStart(4)}px ${use.name.padEnd(12)} ${rects.dir.padEnd(5)} circle ${box.w}px  box offset (${f(domDx)},${f(domDy)})  ink offset (${f(ink.cx)},${f(ink.cy)})  ink ${ink.w.toFixed(1)}x${ink.h.toFixed(1)}`);
    await ctx.close();
  }
}
await browser.close();
server.close();
console.log(failed ? `\n${failed} arrow(s) off-centre by more than ${TOLERANCE}px` : `\nAll arrows centred within ${TOLERANCE}px. Screenshots: ${OUT}`);
process.exit(failed ? 1 : 0);
