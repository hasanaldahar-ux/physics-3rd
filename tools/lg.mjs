import { chromium } from 'playwright';
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const p = await b.newPage();
p.on('requestfailed', r=>console.log('FAIL', r.url().slice(0,80)));
p.on('response', r=>{ if(r.status()>=400) console.log('HTTP', r.status(), r.url().slice(0,100)); });
await p.goto('http://localhost:8765/part1/index.html'); await p.waitForTimeout(800);
await p.evaluate(()=>PHYS.open('static',{mode:'rub'})); await p.waitForTimeout(500);
console.log(await p.evaluate(()=>[...document.querySelectorAll('#ph-ov img')].map(i=>i.className+' '+i.naturalWidth+' '+i.src.length)));
await b.close();
