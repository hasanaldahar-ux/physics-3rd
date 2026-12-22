// يطبع صفحات الملزمة (794×1123) إلى PDF للمعاينة
import { chromium } from 'playwright';
const [url, out] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200);
await p.evaluate(() => {
  const pages = [...document.querySelectorAll('.pg')].map(pg => { const c = pg.cloneNode(true); c.querySelectorAll('.qlink,.pgsims,.pgqr').forEach(x => x.style.display = x.matches('.pgqr') ? '' : 'none'); return c; });
  const defs = [...document.querySelectorAll('svg')].filter(v => v.getAttribute('width') === '0').map(v => v.cloneNode(true)); document.body.innerHTML = ''; defs.forEach(d => { d.setAttribute('height', '0'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; document.body.appendChild(d); }); document.body.style.cssText = 'margin:0!important;padding:0!important;background:#fff';
  const st = document.createElement('style'); st.textContent = '@page{size:794px 1123px;margin:0}.sheet{width:794px;height:1123px;overflow:hidden;break-after:page;position:relative}.sheet>.pg{position:absolute!important;left:0!important;top:0!important;width:794px;height:1123px;zoom:1!important;transform:none!important;margin:0!important}'; document.head.appendChild(st);
  pages.forEach(c => { const w = document.createElement('div'); w.className = 'sheet'; w.appendChild(c); document.body.appendChild(w); });
});
await p.waitForTimeout(800);
await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
const bad = await p.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.getAttribute('src')));
if (bad.length) { console.error('صور غير محمّلة:', bad.join(' , ')); await b.close(); process.exit(2); }
await p.pdf({ path: out, width: '794px', height: '1123px', printBackground: true });
await b.close();
