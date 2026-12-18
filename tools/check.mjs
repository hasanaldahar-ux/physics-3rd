// فحص سريع: أخطاء الصفحة، عدد أزرار 🔬، فتح محاكاة من زاوية صفحة
import { chromium } from 'playwright';
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const p = await b.newPage({viewport:{width:900,height:1200}});
const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/part1/index.html'); await p.waitForTimeout(1500);
await p.evaluate(async()=>{for(const pg of document.querySelectorAll('.pg')){pg.scrollIntoView();await new Promise(r=>setTimeout(r,30))}});
await p.waitForTimeout(500);
console.log('qlinks', await p.$$eval('.qlink',a=>a.length), 'pgsims', await p.$$eval('.pgsims',a=>a.length), 'tpsel', await p.$$eval('#tpsel option',a=>a.length), 'chsel', await p.$$eval('#chsel option',a=>a.map(o=>o.textContent).join('|')));
console.log('errs', errs);
await b.close();
