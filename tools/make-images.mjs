/**
 * Builds the favicon set and the social share image from the logo.
 * Run after changing the logo or the headline: npm run images
 */
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
const src = readFileSync('src/config/logo-paths.ts', 'utf8');
const get = (k) => JSON.parse(src.match(new RegExp(`export const ${k} = (".*?");`))[1]);
const [top, bottom, i, f] = ['ringTop', 'ringBottom', 'letterI', 'letterF'].map(get);
const font = (n) => `data:font/woff2;base64,${readFileSync(`src/assets/fonts/${n}.woff2`).toString('base64')}`;

const windowArt = `
  <path d="M108 232V148C108 120 132 106 160 94C188 106 212 120 212 148V232Z" fill="#fbf3e4" stroke="#d9a441" stroke-width="4" stroke-linejoin="round"/>
  <path d="M117 232V154C117 126 141 118 160 106C179 118 203 126 203 154V232" fill="none" stroke="#d9a441" stroke-width="1.2"/>
  <circle cx="160" cy="84" r="6" fill="#d9a441"/><rect x="104" y="232" width="112" height="8" rx="2" fill="#d9a441"/>
  <g fill="#d9a441"><circle cx="146" cy="154" r="3.6"/><circle cx="160" cy="154" r="3.6"/><circle cx="174" cy="154" r="3.6"/></g>
  <path d="M121 164H199" stroke="#1e2b5c" stroke-width="1.6"/><g fill="#1e2b5c"><path d="${i}"/><path d="${f}"/></g>
  <path d="M138 222 160 231 182 222" fill="none" stroke="#d9a441" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const badge = `
  <circle cx="160" cy="160" r="160" fill="#1e2b5c"/><circle cx="160" cy="160" r="150" fill="none" stroke="#d9a441" stroke-width="2.5" stroke-dasharray="0.1 7" stroke-linecap="round"/>
  <path fill="#fbf3e4" d="${top}"/><path fill="#d9a441" d="${bottom}"/><path fill="#d9a441" d="M26 152.9 33.1 160 26 167.1 18.9 160ZM294 152.9 301.1 160 294 167.1 286.9 160Z"/>
  <g fill="none" stroke="#d9a441"><circle cx="160" cy="160" r="110" stroke-width="3"/><circle cx="160" cy="160" r="104" stroke-width="1"/></g>${windowArt}`;
// At tab size the lettering would blur, so the small icon keeps the arch and the "if".
const small = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1e2b5c"/><path d="M12 57V27C12 15 23 10 32 5C41 10 52 15 52 27V57Z" fill="#fbf3e4" stroke="#d9a441" stroke-width="4" stroke-linejoin="round"/><g fill="#1e2b5c" transform="translate(32 36) scale(.86) translate(-163.200 -203)"><path d="${i}"/><path d="${f}"/></g></svg>`.replace('163.200', '163.2');
writeFileSync('public/favicon.svg', small);

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const shot = async (html, w, h, path) => {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(`<style>*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden}svg{display:block}</style>${html}`);
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ path, omitBackground: true });
  await page.close();
  return buf;
};
const icon = (n) => `<body style="background:#1e2b5c"><svg width="${n}" height="${n}" viewBox="-14 -14 348 348">${badge}</svg>`;
await shot(icon(180), 180, 180, 'public/apple-touch-icon.png');
await shot(icon(192), 192, 192, 'public/icon-192.png');
await shot(icon(512), 512, 512, 'public/icon-512.png');

// favicon.ico holds the 16 and 32 px pictures as PNG.
const pngs = [];
for (const n of [16, 32]) pngs.push([n, await shot(`<body>${small.replace('<svg ', `<svg width="${n}" height="${n}" `)}`, n, n)]);
const head = Buffer.alloc(6 + 16 * pngs.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
let offset = head.length;
pngs.forEach(([n, b], k) => { const at = 6 + 16 * k; head[at] = n; head[at + 1] = n; head.writeUInt16LE(1, at + 4); head.writeUInt16LE(32, at + 6); head.writeUInt32LE(b.length, at + 8); head.writeUInt32LE(offset, at + 12); offset += b.length; });
writeFileSync('public/favicon.ico', Buffer.concat([head, ...pngs.map(([, b]) => b)]));

await shot(`<style>
  @font-face{font-family:F;src:url(${font('fraunces-display')});font-weight:300 600}@font-face{font-family:I;src:url(${font('fraunces-italic')});font-weight:300 600;font-style:italic}@font-face{font-family:M;src:url(${font('manrope')});font-weight:400 700}
  body{background:#1e2b5c;color:#fbf3e4;display:grid;grid-template-columns:1fr 470px;align-items:center;padding:0 60px 0 72px;font-family:M}
  h1{font:400 92px/0.98 F;letter-spacing:-.03em}i{font-family:I;letter-spacing:0}p{margin-top:30px;font-size:27px;color:#cdd3ea}</style>
  <div><h1>Every great business starts with an <i>if</i></h1><p>Custom websites and email templates</p></div><svg width="470" height="470" viewBox="0 0 320 320">${badge}</svg>`, 1200, 630, 'public/og.png');
await browser.close();
