/**
 * Quick screenshots for checking a section.
 * node tools/screenshots.mjs name --sel "#work" --w 390x844,768x1024,1280x800 [--at 0,0.3] [--calm] [--intro ms]
 * --at gives scroll positions through the section, from 0 to 1.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const has = (k) => process.argv.includes('--' + k);
const name = process.argv[2];
const base = arg('url', 'http://localhost:4321');
mkdirSync('shots', { recursive: true });
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
for (const size of arg('w', '390x844,768x1024,1280x800').split(',')) {
  const [width, height] = size.split('x').map(Number);
  const touch = Math.min(width, height) < 800;
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: touch && width < 1100, isMobile: touch && width < 1100, reducedMotion: has('calm') ? 'reduce' : 'no-preference' });
  if (!has('intro')) await ctx.addInitScript(() => { try { localStorage.setItem('inkfold-intro', 'seen'); } catch {} });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && console.log(size, 'console:', m.text()));
  page.on('pageerror', (e) => console.log(size, 'error:', e.message));
  await page.goto(base + arg('path', '/'), { waitUntil: has('intro') ? 'commit' : 'networkidle' });
  if (has('intro')) { for (const ms of arg('intro').split(',')) { await page.evaluate((t) => new Promise((r) => { const go = () => { document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }); requestAnimationFrame(() => requestAnimationFrame(r)); }; document.querySelector('.intro-badge') ? go() : setTimeout(go, 150); }), Number(ms)); await page.screenshot({ path: `shots/${name}-${width}-${ms}.png` }); } await ctx.close(); continue; }
  await page.waitForTimeout(600);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (over > 0) console.log(size, 'OVERFLOW', over);
  for (const at of arg('at', '0').split(',')) {
    if (has('full')) { await page.locator(arg('sel')).screenshot({ path: `shots/${name}-${width}.png` }); continue; }
    await page.evaluate(([sel, p]) => { const el = document.querySelector(sel); const r = el.getBoundingClientRect(); const top = r.top + scrollY; const span = Math.max(0, r.height - innerHeight); scrollTo({ top: top + span * p, behavior: 'instant' }); }, [arg('sel', 'body'), Number(at)]);
    await page.waitForTimeout(Number(arg('wait', '700')));
    await page.screenshot({ path: `shots/${name}-${width}-${at}.png` });
  }
  await ctx.close();
}
await browser.close();
