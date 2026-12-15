// Offline test: serves www/, opens the app in Chromium (phone size), checks there are no errors,
// then cuts the network (and stops the server) and checks the app still opens and works.
// Run: npm install && npx playwright install chromium && npm test
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const root = new URL('../www/', import.meta.url).pathname;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = normalize(join(root, p));
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  try { const body = await readFile(file); res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }).end(body); }
  catch { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
await mkdir('test-results', { recursive: true });

const fails = [];
const check = (ok, what) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}`); if (!ok) fails.push(what); };
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'th-TH', serviceWorkers: 'allow' });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
const outside = [];
page.on('request', (r) => { if (!r.url().startsWith(base) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) outside.push(r.url()); });

const appReady = async () => {
  await page.waitForFunction(() => document.querySelectorAll('#nav a').length === 4 && !/กำลังเปิดสมุด/.test(document.querySelector('#view').textContent), null, { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
};
// load one Thai face (Mitr) and one English face (Fredoka) from the bundled files; offline this must come from the cache
const fontsOk = () => page.evaluate(async () => {
  try {
    const th = await document.fonts.load('500 16px "Mitr"', 'สวัสดี');
    const en = await document.fonts.load('500 16px "Fredoka"', 'Pink');
    return th.length > 0 && en.length > 0 && [...th, ...en].every((f) => f.status === 'loaded');
  } catch { return false; }
});

// 1. online, first visit
await page.goto(base);
await appReady();
check(await page.title() === 'Pink Book สมุดสุขภาพลูก', 'page opens with its title');
check(await fontsOk(), 'Thai and English fonts load from the bundle');
await page.evaluate(async () => { await navigator.serviceWorker.ready; });
if (!(await page.evaluate(() => !!navigator.serviceWorker.controller))) { await page.reload(); await appReady(); }
check(await page.evaluate(() => !!navigator.serviceWorker.controller), 'service worker installed and in control');
const cached = await page.evaluate(async () => { const keys = await caches.keys(); let n = 0; for (const k of keys) n += (await (await caches.open(k)).keys()).length; return n; });
check(cached >= 30, `every app file saved for offline use (${cached} files in the cache)`);
const manifest = await page.evaluate(async () => (await fetch(document.querySelector('link[rel=manifest]').href)).json());
check(manifest.icons.length >= 3 && manifest.display === 'standalone', 'web app manifest is valid for installing');
await page.screenshot({ path: 'test-results/online.png' });

// 2. offline: no network at all, server stopped
await ctx.setOffline(true);
await new Promise((r) => server.close(r));
for (const hash of ['', '#vaccines', '#growth', '#guide']) {
  await page.goto(base + hash);
  await appReady();
  check(true, `offline: opens ${hash || 'home'}`);
}
check(await fontsOk(), 'offline: fonts still load');
// use the app offline: switch the language to English, reload, and check the choice was kept on the device
await page.goto(base);
await appReady();
// the language buttons are in the Settings sheet (gear button in the top bar)
await page.locator('[data-act="settings"]').first().click();
await page.locator('[data-act="lang"][data-l="en"]:visible').first().click();
await page.waitForFunction(() => /Vaccines/.test(document.querySelector('#nav').textContent));
await page.reload();
await appReady();
check(/Vaccines/.test(await page.locator('#nav').textContent()), 'offline: a change made in the app is kept after reload');
await page.screenshot({ path: 'test-results/offline.png' });
check(errors.length === 0, `no errors in the console${errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''}`);
check(outside.length === 0, `no requests to other sites${outside.length ? ': ' + [...new Set(outside)].slice(0, 5).join(' ') : ''}`);

await browser.close();
if (fails.length) { console.error(`\n${fails.length} check(s) failed`); process.exit(1); }
console.log('\nAll offline checks passed. Screenshots in test-results/.');
