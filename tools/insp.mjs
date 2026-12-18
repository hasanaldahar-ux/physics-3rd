import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:900,height:1200}});
await p.goto('http://localhost:8765/part1/index.html'); await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>[...document.querySelectorAll('.pg')].slice(0,3).map(g=>{const r=g.getBoundingClientRect();return g.dataset.src+' '+r.width+'x'+r.height+' kids:'+[...g.children].map(c=>c.tagName+'.'+c.className+':'+Math.round(c.getBoundingClientRect().top-r.top)+'/'+Math.round(c.getBoundingClientRect().height)).join(' | ')+' style:'+g.getAttribute('style')})));
await b.close();
