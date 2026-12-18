import { chromium } from 'playwright';
const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const pg = await br.newPage({ viewport: { width: 1400, height: 860 } });
const errs = []; pg.on('console', m => { if (m.type() !== 'log') errs.push(m.type() + ': ' + m.text()); }); pg.on('pageerror', e => errs.push('ERR ' + e.message));
await pg.goto('http://localhost:8765/part1/index.html'); await pg.waitForTimeout(1000);
console.log('qlinks', await pg.evaluate(() => document.querySelectorAll('.qlink').length));
const L = await pg.evaluate(() => window.BOOK_LINKS);
const seen = new Set();
for (const l of L) {
  const k = JSON.stringify(l.preset); if (seen.has(k)) continue; seen.add(k);
  await pg.evaluate(p => PHYS.open('static', p), l.preset);
  // poke the main buttons for a few seconds
  await pg.waitForTimeout(300);
  await pg.evaluate(() => { const b = [...document.querySelectorAll('#ph-ov .ph-btn')].find(b => /لامِس|ادلك|قرّب|اشحن/.test(b.textContent)); if (b) b.click(); });
  await pg.waitForTimeout(2200);
  const name = l.preset.mode + '_' + (l.preset.act || l.preset.cfg || l.preset.m || l.preset.sign || '');
  await pg.screenshot({ path: '/tmp/lab/' + name + '.png' });
  await pg.evaluate(() => PHYS.close());
}
console.log(errs.slice(0, 20).join('\n'));
await br.close();
