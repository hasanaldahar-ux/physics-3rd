import { chromium } from 'playwright';
const [url, outDir, ...keys] = process.argv.slice(2);
const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const pg = await br.newPage({ viewport: { width: 820, height: 1200 }, deviceScaleFactor: 1 });
pg.on('console', m => { if (/error|warn/i.test(m.type())) console.log('[page]', m.type(), m.text()); });
pg.on('pageerror', e => console.log('[err]', e.message));
await pg.goto(url); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(800);
const all = await pg.evaluate(() => [...document.querySelectorAll('.pg')].map(p => p.dataset.src));
const want = keys.length ? keys : all;
for (const k of want) { const el = await pg.$(`.pg[data-src="${k}"]`); if (!el) continue; await el.scrollIntoViewIfNeeded(); await pg.waitForTimeout(150); await el.screenshot({ path: `${outDir}/${k.replace('.dc.html','')}.png`, type: 'png' }); }
console.log(all.join(' '));
await br.close();
