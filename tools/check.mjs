/**
 * Page checks at every size in the brief: sideways scrolling, small touch
 * targets, accessibility rules (axe), and errors in the console.
 * Start the site first: npm run build && npm run preview
 */
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const base = process.argv[2] ?? 'http://localhost:4321';
const sizes = [[360, 740], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [740, 360], [844, 390], [1024, 1366]];
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
let problems = 0;
const report = (...m) => { problems++; console.log(...m); };
for (const path of ['/', '/404', '/privacy']) for (const calm of [false, true]) for (const [width, height] of sizes) {
  const touch = Math.min(width, height) <= 768 && width <= 1024;
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, reducedMotion: calm ? 'reduce' : 'no-preference' });
  await ctx.addInitScript(() => { try { localStorage.setItem('inkfold-intro', 'seen'); } catch {} });
  const page = await ctx.newPage();
  const where = `${path} ${width}x${height}${calm ? ' calm' : ''}`;
  page.on('pageerror', (e) => report(where, 'error', e.message));
  page.on('console', (m) => m.type() === 'error' && !(path === '/404' && m.text().includes('404')) && report(where, 'console', m.text()));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const r = await page.evaluate(() => {
    const wide = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - innerWidth;
    scrollTo(400, 0); const slid = scrollX; scrollTo(0, 0);
    const small = [...document.querySelectorAll('a, button, input:not([type=hidden]), select, textarea, summary')].filter((e) => {
      const b = e.getBoundingClientRect();
      // Links inside a sentence are exempt, as in WCAG 2.5.8.
      return e.checkVisibility() && b.width && !e.closest('.trap, .skip') && !(e.tagName === 'A' && e.closest('p')) && (b.height < 43.5 || b.width < 43.5);
    }).map((e) => `${e.tagName} "${(e.textContent || e.id).trim().slice(0, 24)}" ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`);
    return { wide, slid, small };
  });
  if (r.slid > 0) report(where, 'scrolls sideways by', r.slid, '(content wider by', r.wide + ')');
  if (r.small.length) report(where, 'small targets:', r.small.join(', '));
  if (calm && [390, 1280].includes(width)) {
    await page.addScriptTag({ path: axe });
    const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map((x) => `${x.id}: ${x.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`));
    v.forEach((x) => report(where, 'axe', x));
  }
  await ctx.close();
}
await browser.close();
console.log(problems ? `${problems} problems` : 'No problems found');
