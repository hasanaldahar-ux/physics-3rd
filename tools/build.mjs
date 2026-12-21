// بناء index.html للملزمة التفاعلية (الثالث المتوسط) من محتوى الملزمة + قالب sharh/app
// الاستعمال: node tools/build.mjs <ch1.html> <مجلد القالب المستخرج>
import fs from 'fs'; import path from 'path'; import { chromium } from 'playwright'; import { execFileSync } from 'child_process';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [SRC, TPL] = process.argv.slice(2);
const rd = f => fs.readFileSync(path.join(TPL, f), 'utf8');
const CH = { label: 'الفصل الأول', title: 'الكهربائية الساكنة', en: 'Static Electricity' };

let head = rd('head.html').replace(/<title>[^<]*<\/title>/, '<title>فيزياء الثالث المتوسط · ملزمة تفاعلية</title>')
  .replace('</head>', `<style>${fs.readFileSync(path.join(ROOT, 'tools/content.css'), 'utf8')}</style></head>`);

// الهيكل: رأس وتذييل القالب نفسه (part1/قالب-الراس-والتذييل.html)
const SKEL = `<div class="pg" data-src="" data-num="0">
<div style="width: 794px; height: 1123px; box-sizing: border-box; direction: rtl; background: #FFFFFF; color: #1E1533; font-family: 'Cairo', 'IBM Plex Sans Arabic', sans-serif; display: flex; flex-direction: column; position: relative; overflow: hidden">
<header style="position: relative; height: 84px; flex-shrink: 0">
<div style="position: absolute; top: 8px; right: 30px; height: 60px; display: flex; align-items: center; gap: 10px">
<img src="assets/logo.png" alt="شعار الأستاذ عبد الحسن الدهر" style="width: 68px; height: 68px; object-fit: contain; margin: -4px -9px -4px 0">
<div style="display: flex; flex-direction: column; gap: 1px">
<span style="font-family: 'El Messiri', 'Alexandria', sans-serif; font-weight: 700; font-size: 21px; line-height: 1.3; color: #2E1065">أ. عبد الحسن الدهر</span>
<span style="font-size: 11.5px; font-weight: 600; line-height: 1.4; color: #A16207">ماجستير فيزياء <span style="color: #C4B1EE; padding: 0 4px">|</span> <span style="color: #6D28D9">كنز الفيزياء</span></span>
</div>
</div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 30px; top: 71px; height: 1.5px; background: #3B1378"></div>
<div style="position: absolute; left: 0; top: 30px; height: 42px; box-sizing: border-box; padding: 0 22px 0 30px; border-radius: 0 21px 0 0; background: #3B1378; border-right: 4px solid #F5A623; display: flex; align-items: center; gap: 10px">
<span style="font-size: 12px; font-weight: 700; line-height: 1.4; color: #F8C56A">{{LABEL}}</span>
<i aria-hidden="true" style="width: 1px; height: 18px; background: #8B6FD1"></i>
<span style="font-family: 'El Messiri', 'Alexandria', sans-serif; font-weight: 700; font-size: 19px; line-height: 1.3; color: #FFFFFF">{{TITLE}}</span>
</div>
</header>
<main class="mz" style="position: relative; flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; gap: 8px; padding: 8px 30px 4px 30px">
</main>
<footer style="position: relative; height: 60px; flex-shrink: 0">
<div aria-hidden="true" style="position: absolute; left: 0; right: 30px; top: 8px; height: 1.5px; background: #3B1378"></div>
<div style="position: absolute; left: 0; top: 8px; height: 36px; min-width: 78px; box-sizing: border-box; padding: 3px 18px 0 30px; border-radius: 0 0 18px 0; background: #3B1378; border-right: 4px solid #F5A623; color: #FFFFFF; font-family: 'El Messiri', 'Alexandria', sans-serif; font-weight: 700; font-size: 21px; line-height: 1; display: flex; align-items: center; justify-content: center">{{NUM}}</div>
<div style="position: absolute; right: 30px; left: 96px; top: 12px; height: 30px; display: flex; align-items: center; justify-content: space-between">
<span style="font-size: 11px; font-weight: 700; color: #5B21B6">جميع الحقوق محفوظة لمدارس الأمراء الأهلية</span>
<div dir="ltr" style="display: flex; align-items: center; gap: 6px; font-family: 'Cairo', sans-serif; font-weight: 700; font-size: 11.5px; color: #3B1378">
<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/></svg>
<span>0770 567 6463</span>
<span aria-hidden="true" style="width: 1px; height: 12px; background: #C4B1EE; margin: 0 5px"></span>
<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>
<span>@ph_aldahar</span>
</div>
</div>
</footer>
<img aria-hidden="true" alt="" src="assets/logo.png" style="position: absolute; left: 197px; top: 380px; width: 400px; height: 400px; opacity: 0.08; z-index: 50; pointer-events: none; mix-blend-mode: multiply">
</div>
</div>`;

// الفصول المتوفرة: content/chN.html
const CHS = [
  { n: 1, label: 'الفصل الأول', title: 'الكهربائية الساكنة', en: 'Static Electricity' },
  { n: 2, label: 'الفصل الثاني', title: 'المغناطيسية', en: 'Magnetism' },
  { n: 3, label: 'الفصل الثالث', title: 'التيار الكهربائي والدوائر', en: 'Electric Current & Circuits' },
  { n: 4, label: 'الفصل الرابع', title: 'البطاريات', en: 'Batteries' },
  { n: 5, label: 'الفصل الخامس', title: 'القدرة والطاقة الكهربائية', en: 'Electric Power & Energy' },
  { n: 6, label: 'الفصل السادس', title: 'الكهرومغناطيسية', en: 'Electromagnetism' },
  { n: 7, label: 'الفصل السابع', title: 'المحولة ونقل الطاقة', en: 'Transformers' },
  { n: 8, label: 'الفصل الثامن', title: 'مصادر الطاقة', en: 'Energy Sources' },
  { n: 9, label: 'الفصل التاسع', title: 'الاتصالات والغلاف الجوي', en: 'Communications & Atmosphere' },
].filter(c => fs.existsSync(path.join(ROOT, `content/ch${c.n}.html`)));
const recolor = h => h.replace(/#13315C/gi, '#3B1378').replace(/#0B2545/gi, '#2E1065').replace(/#C9A227/gi, '#F5A623').replace(/#B3261E/gi, '#BE185D').replace(/font-family="DejaVu Sans"/g, 'font-family="Cairo"').replace(/font-family="Tajawal"/g, 'font-family="Cairo"');
let defs = null;
const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
let num = 0; const out = [], chapPages = [], perCh = [];
for (const C of CHS) {
  const src = fs.readFileSync(path.join(ROOT, `content/ch${C.n}.html`), 'utf8');
  let body = recolor(src.slice(src.indexOf('<body>') + 6, src.lastIndexOf('</body>')));
  const d = body.match(/<svg width="0" height="0"[\s\S]*?<\/svg>/);
  if (d) { if (!defs) defs = d[0]; body = body.replace(d[0], ''); }
  const stage = `${head}<body style="margin:0">${defs}<template id="skel">${SKEL}</template><div id="src" style="position:absolute;left:-9999px;width:794px">${body}</div><div id="out"></div><script src="../tools/paginate.js"></script></body></html>`;
  fs.writeFileSync(path.join(ROOT, 'part1/_stage.html'), stage);
  const pg = await br.newPage({ viewport: { width: 900, height: 1200 } });
  pg.on('console', m => console.log(`[ch${C.n}]`, m.text()));
  await pg.goto('file://' + path.join(ROOT, 'part1/_stage.html'));
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(400);
  const R = await pg.evaluate(o => window.BUILD(o), { chTitle: C.title, chLabel: C.label });
  await pg.close();
  const pages = R.pages.slice(R.divAt[0] || 0);
  num++; const divNum = num; const toc = [];
  const cp = pages.map((p, i) => { num++; const key = `N${C.n}P` + String(i + 1).padStart(2, '0'); p.lessons.forEach(([n, t]) => toc.push([n, t, num])); return { key, num, ch: C.n, html: p.html.replace('data-src=""', `data-src="${key}.dc.html"`).replace('data-num="0"', `data-num="${num}"`).replace('{{NUM}}', num), text: p.text }; });
  perCh.push({ C, divNum, toc, pages: cp });
  chapPages.push(...cp);
}
await br.close();
fs.unlinkSync(path.join(ROOT, 'part1/_stage.html'));
const intro = [];

// رمز QR «امسح الرمز» أعلى كل صفحة (كما في القالب): يفتح الصفحة نفسها في موقع الملزمة
const QRB = 'https://hasanaldahar-ux.github.io/physics-3rd/part1/#';
const QR = JSON.parse(execFileSync('python3', [path.join(ROOT, 'tools/qr.py'), QRB, ...chapPages.map(p => p.key)], { encoding: 'utf8' }));
// QR (شرح المدرّس) في صفحات المسائل فقط — لا حاجة له في الشرح النظري (طلب المستخدم 2026-12-21)
const isProb = p => /font-size: 19px; line-height: 1.3; color: #FFFFFF">مسائل الفصل وحلولها</.test(p.html);
chapPages.forEach(p => { if (!isProb(p)) return; const [d, n] = QR[p.key]; p.html = p.html.replace(/^(<div class="pg"[^>]*>)/, `$1<a class="pgqr" href="${QRB}${p.key}.dc.html" target="_blank" title="شرح الصفحة"><span class="lb"><b>امسح الرمز</b></span><span class="q"><svg viewBox="0 0 ${n} ${n}" class="segno"><path class="qrline" stroke="#2e1a7a" d="${d}"/></svg></span></a>`); });

// صفحات القالب: الغلاف، الشعار، فاصل الفصل، الغلاف الخلفي
const subst = (s, a) => a.reduce((x, [f, t]) => { if (!x.includes(f)) throw new Error('missing: ' + f.slice(0, 50)); return x.split(f).join(t); }, s);
const chip = n => `<div style="display: flex; align-items: center; gap: 12px"><span style="width: 29px; height: 29px; flex-shrink: 0; border-radius: 50%; background: #F0B93C; color: #2E1065; font-weight: 800; font-size: 15px; display: flex; align-items: center; justify-content: center">${n[0]}</span><span style="font-weight: 700; font-size: 18px; line-height: 1.3">${n[1]}</span></div>`;
const chipS = n => CHS.length > 3 ? `<div style="display: flex; align-items: center; gap: 8px"><span style="width: ${CHS.length > 4 ? 20 : 22}px; height: ${CHS.length > 4 ? 20 : 22}px; flex-shrink: 0; border-radius: 50%; background: #F0B93C; color: #2E1065; font-weight: 800; font-size: 12px; display: flex; align-items: center; justify-content: center">${n[0]}</span><span style="font-weight: 700; font-size: ${CHS.length > 4 ? 12.5 : 14}px; line-height: 1.25; white-space: nowrap">${n[1]}</span></div>` : chip(n);
let main = rd('Main.html').replace('assets/cover-bg.png', 'assets/cover-bg.jpg').replace('العام الدراسي 2027', 'الثالث المتوسط، العام الدراسي 2027');
main = main.replace(/>الجزء الأول</, CHS.length > 1 ? '>الفصول ١–' + '٠١٢٣٤٥٦٧٨٩'[CHS.length] + '<' : '>الفصل الأول<').replace(/(<div style="position: absolute; left: 400px; top: 262px;[^>]*>)[\s\S]*?(<\/div>\n<\/div>\n<\/div>)$/, (m, a) => (CHS.length > 4 ? a.replace('display: flex; flex-direction: column; justify-content: center; gap: 7px', 'display: grid; grid-template-columns: 1fr 1fr; align-content: center; column-gap: 10px; row-gap: 8px; padding: 12px 12px') : a) + '\n' + CHS.map(c => chipS([String(c.n), c.title])).join('\n') + '\n</div>\n</div>\n</div>');
main = main.replace(/<\/div>\n<\/div>\n?$/, '<span style="position: absolute; right: 146px; top: 95px; font-family: \'Cairo\', sans-serif; font-weight: 600; font-size: 13.4px; line-height: 1.4; color: #EDE4FB">ملزمة الفيزياء · الثالث المتوسط</span>\n</div>\n</div>');
// الغلاف بهوية مدارس الأمراء الأهلية (بدل صورة الأستاذ واسمه): الشعار من part1/assets/school-logo.png
{
  const hasLogo = fs.existsSync(path.join(ROOT, 'part1/assets/school-logo.png'));
  const lg = (sz) => hasLogo ? `<img src="assets/school-logo.png" alt="شعار مدارس الأمراء الأهلية" style="width: ${sz}px; height: ${sz}px; object-fit: contain">` : `<span style="font-family: 'El Messiri', sans-serif; font-weight: 700; font-size: ${Math.round(sz / 7)}px; color: #6D28D9; text-align: center; line-height: 1.4">شعار<br>المدرسة</span>`;
  const keep = main.match(/<span aria-hidden="true"[\s\S]*?(?=<span style="position: absolute; right: 146px)/)[0];
  main = `<div class="pg" data-src="Main.dc.html" data-num="0">
<div style="width: 794px; height: 1123px; box-sizing: border-box; direction: rtl; background: linear-gradient(160deg, #2A0A5E 0%, #3B0F7A 45%, #5B21B6 100%); position: relative; overflow: hidden; font-family: 'Alexandria', sans-serif; color: #FFFFFF">
<span style="position: absolute; left: -160px; top: 80px; width: 640px; height: 640px; border-radius: 50%; border: 1px solid rgba(240,185,60,0.18)"></span>
<span style="position: absolute; left: -90px; top: 150px; width: 500px; height: 500px; border-radius: 50%; border: 1px solid rgba(240,185,60,0.25)"></span>
<span style="position: absolute; right: -120px; bottom: -140px; width: 460px; height: 460px; border-radius: 50%; background: radial-gradient(circle, rgba(240,185,60,0.16), rgba(240,185,60,0) 70%)"></span>
<div style="position: absolute; left: 40px; right: 40px; top: 36px; height: 84px; box-sizing: border-box; padding: 0 14px; border-radius: 42px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14); display: flex; align-items: center; gap: 14px">
<span style="width: 68px; height: 68px; flex-shrink: 0; display: flex; align-items: center; justify-content: center">${lg(68)}</span>
<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-family: 'El Messiri', sans-serif; font-weight: 700; font-size: 25px; line-height: 1.2">مدارس الأمراء الأهلية</span><span style="font-family: 'Cairo', sans-serif; font-weight: 600; font-size: 13.4px; line-height: 1.3; color: #EDE4FB">ملزمة الفيزياء · الثالث المتوسط</span></div>
</div>
<div style="position: absolute; left: 30px; top: 160px; width: 350px; height: 372px; display: flex; align-items: center; justify-content: center; filter: drop-shadow(0 22px 40px rgba(10,0,40,0.55))">${lg(350)}</div>
${keep}<svg viewBox="0 0 348 34" style="position: absolute; left: 400px; top: 452px; width: 348px; height: 34px"><path d="M2 17 Q 23 1 44 17 T 87 17 T 130 17 T 173 17 T 216 17 T 259 17 T 302 17 T 346 17" fill="none" stroke="#F0B93C" stroke-width="3" stroke-linecap="round"/></svg>
<div style="position: absolute; left: 400px; top: 498px; width: 348px; font-weight: 600; font-size: 15px; line-height: 1.8; color: #E9DDFB">شرح مكثّف · أمثلة ومسائل الكتاب · الأسئلة الوزارية الكلامية والمسائل</div>
<span style="position: absolute; right: 46px; top: 640px; font-weight: 700; font-size: 17px; color: #E9DDFB">العام الدراسي</span>
<span style="position: absolute; right: 40px; top: 664px; font-weight: 800; font-size: 132px; line-height: 1; direction: ltr; background: linear-gradient(180deg, #FFE08A, #F0B93C 55%, #D08A12); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 6px 10px rgba(20,6,50,0.45))">2027</span>
<span style="position: absolute; left: 40px; right: 40px; top: 842px; height: 1px; background: linear-gradient(90deg, rgba(240,185,60,0), rgba(240,185,60,0.8), rgba(240,185,60,0))"></span>
<span style="position: absolute; left: 0; right: 0; top: 858px; text-align: center; font-weight: 600; font-size: 15px; color: #E9DDFB">إعداد</span>
<span style="position: absolute; left: 0; right: 0; top: 880px; text-align: center; font-family: 'El Messiri', sans-serif; font-weight: 700; font-size: 62px; line-height: 1.25; color: #F5C04A; text-shadow: 0 4px 12px rgba(20,6,50,0.45)">مدارس الأمراء الأهلية</span>
<span style="position: absolute; left: 0; right: 0; top: 968px; display: flex; justify-content: center"><span style="padding: 4px 22px; border-radius: 18px; border: 1.5px solid rgba(240,185,60,0.8); background: rgba(255,255,255,0.07); font-weight: 700; font-size: 16px">ملزمة الفيزياء</span></span>
<div style="position: absolute; left: 40px; right: 40px; top: 1040px; height: 50px; box-sizing: border-box; padding: 0 22px; border-radius: 25px; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between; font-family: 'Cairo', sans-serif; font-weight: 700; font-size: 14px"><span>جميع الحقوق محفوظة لمدارس الأمراء الأهلية</span><span style="direction: ltr">0770 567 6463</span></div>
</div>
</div>`;
}
const logo = rd('N1Logo.html');
const ORD = ['', '01', '02', '03', '04', '05', '06', '07', '08', '09'];
const row = (n, t, p, hl) => `<div class="toc-row${hl ? ' toc-hl' : ''}" style="height: ${hl ? 38 : 38}px"><span class="toc-n">${n}</span><span class="toc-t">${t}</span><span class="toc-l"></span><span class="toc-p">${p}</span></div>`;
const divs = {};
perCh.forEach(({ C, divNum, toc, pages }) => {
  let div = rd('Div1.html').replace('data-src="Div1.dc.html"', `data-src="Div${C.n}.dc.html"`).replace('data-num="0"', `data-num="${divNum}"`);
  div = subst(div, [['>الجزء الأول<', '>الثالث المتوسط<'], ['>الفصل الأول<', `>${C.label}<`], ['>المتسعات</h1>', `>${C.title}</h1>`], ['>Capacitors<', `>${C.en}<`], ['>01<', `>${ORD[C.n]}<`]]);
  if (C.title.length > 12) div = div.replace('font-size: 68px; line-height: 1.2; color: #FFFFFF; white-space: nowrap">' + C.title, 'font-size: 50px; line-height: 1.2; color: #FFFFFF; white-space: nowrap">' + C.title);
  const probP = pages.find(p => p.text.includes('مسائل الفصل وحلولها'));
  let rows = toc.filter(([n]) => /^\d/.test(n)).map(([n, t, p]) => row(n, t, p));
  const sum = toc.find(([n, t]) => /^خلاصة/.test(t)); if (sum) rows.push(row('★', sum[1], sum[2], 1));
  const qP = pages.find(p => p.text.includes('أسئلة الفصل وأجوبتها'));
  if (qP) rows.push(row('أسئلة', 'أسئلة الفصل وأجوبتها', qP.num, 1));
  if (probP) rows.push(row('مسائل', 'مسائل الفصل وحلولها', probP.num, 1));
  if (rows.length > 14) div = div.replace('top: 506px; display: flex; flex-direction: column">', 'top: 506px; display: flex; flex-direction: column; zoom: ' + (14 / rows.length).toFixed(3) + '">');
  div = div.replace(/(<div style="position: absolute; left: 56px; right: 56px; top: 506px; display: flex; flex-direction: column[^>]*>)[\s\S]*?(\n<\/div>\n<span)/, (m, a, b) => a + '\n' + rows.join('\n') + b);
  divs[C.n] = { html: div, probP };
});
let back = rd('Back1.html');
back = subst(back, [['ملزمة الفيزياء · السادس العلمي · العام الدراسي 2027', 'ملزمة الفيزياء · الثالث المتوسط · العام الدراسي 2027'], ['يضم الجزء الأول', 'يضم هذا الإصدار'], ['يليه الجزء الثاني: الفصول من الخامس إلى التاسع', CHS.length >= 9 ? 'فصول المنهج التسعة كاملة مع الأسئلة الوزارية لكل الأدوار' : 'تليه بقية فصول المنهج']]);
back = back.replace('>مكتبة مدارس الامراء الأهلية - البصرة - قضاء الصادق</span>', '></span>');
back = back.replace('left: 322px; top: 110px; width: 150px; height: 150px;', 'left: 322px; top: 58px; width: 150px; height: 150px;')
  .replace('<span style="position: absolute; left: 0; right: 0; top: 290px;', '<span style="position: absolute; left: 0; right: 0; top: 220px; text-align: center; font-weight: 700; font-size: 14px; line-height: 1.6; color: #F0B93C">جميع الحقوق محفوظة لمدارس الأمراء الأهلية</span>\n<span style="position: absolute; left: 0; right: 0; top: 244px; text-align: center; font-weight: 500; font-size: 12.5px; line-height: 1.6; color: #CDB8F5">يُمنع النسخ أو الطبع أو النشر دون إذن خطي</span>\n<span style="position: absolute; left: 0; right: 0; top: 290px;');
const big = CHS.length > 6;
const pill = C => `<span style="height: ${big ? 30 : 38}px; white-space: nowrap; box-sizing: border-box; padding: 0 ${big ? 11 : 16}px; border-radius: 19px; border: 1.5px solid rgba(240,185,60,0.7); background: rgba(255,255,255,0.06); font-weight: 700; font-size: ${big ? 13 : 15}px; display: flex; align-items: center; gap: 8px"><b style="color: #F0B93C">${C.n}</b>${C.title}</span>`;
back = back.replace(/(<div style="position: absolute; left: 87px; top: 500px;[^>]*>)[\s\S]*?(<\/div>\n<span style="position: absolute; left: 0; right: 0; top: 626px)/, (m, a, b) => a + '\n' + CHS.map(pill).join('\n') + '\n' + b);

// ---- روابط المحاكاة 🔬 (فقط عند الأسئلة والأنشطة التي تحتاج تجربة)
const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/links.json'), 'utf8'));
const links = [], miss = [];
const ch1P = chapPages.filter(p => p.ch === 1);
L.links.forEach(l => { const p = ch1P.find(p => p.text.includes(l.text)); if (!p) { miss.push(l.text); return; } links.push({ page: p.key, text: l.text, lab: 'static', preset: l.preset, all: false }); });
const sims = {};
L.pages.forEach(s => { const p = ch1P.find(p => p.text.includes(s.at)); if (!p) { miss.push(s.at); return; } (sims[p.key] = sims[p.key] || []).push({ kind: 'phys', name: 'static', preset: s.preset, label: s.label }); });
if (miss.length) console.warn('NOT FOUND:', miss);

const opts = perCh.map(({ C }) => `<option value="Div${C.n}.dc.html">${C.label}: ${C.title}</option>` + (divs[C.n].probP ? `<option value="${divs[C.n].probP.key}.dc.html">&nbsp;&nbsp;مسائل ${C.label}</option>` : '')).join('');
const topbar = `<body>
<div class="topbar"><span>فيزياء الثالث المتوسط</span><span class="navs"><select id="chsel"><option value="">انتقل إلى…</option>${opts}</select><select id="tpsel"><option value="">مواضيع الفصل…</option></select></span><small>🔬 = افتح المحاكاة</small></div>\n`;
let tail = rd('tail.html');
tail = tail.slice(tail.indexOf('<script src="lab3d.js">'));
tail = tail.replace(/<script src="lab3d.js"><\/script>.*?<script src="sabora-book.js\?v=1215a"><\/script>/, '<script src="phys.js"></script><script src="static.js"></script><script src="book.js"></script><script src="sabora-book.js?v=1215a"></script>');
const data = `<script>window.BOOK_LINKS=${JSON.stringify(links)};window.BOOK_FIGS={};window.PAGE_SIMS=${JSON.stringify(sims)};window.BOOK_FIGT=[];</script>\n`;
// الصفحة الرئيسية خارج المنصة: زر «الرئيسية» يعود إلى ../index.html
// هوية مدارس الأمراء الأهلية في كل الصفحات (بدل اسم الأستاذ وشعاره وحساباته)
const brand = h => h
  .split('assets/logo.png').join('assets/school-logo.png')
  .split('شعار الأستاذ عبد الحسن الدهر').join('شعار مدارس الأمراء الأهلية')
  .split('أ. عبد الحسن الدهر').join('مدارس الأمراء الأهلية')
  .replace(/ماجستير فيزياء (<span style="color: #C4B1EE; padding: 0 4px">\|<\/span> <span style="color: #6D28D9">)كنز الفيزياء<\/span>/g, 'ملزمة الفيزياء $1الثالث المتوسط</span>')
  .replace(/<span aria-hidden="true" style="width: 1px; height: 12px; background: #C4B1EE; margin: 0 5px"><\/span>\n<svg[^\n]*<\/svg>\n<span>@ph_aldahar<\/span>\n/g, '')
  .replace('font-weight: 800; font-size: 46px; line-height: 1.2">كنز الفيزياء</span>', 'font-weight: 800; font-size: 46px; line-height: 1.2">ملزمة الفيزياء</span>')
  .replace(/<img src="assets\/calli-gold.png"[^>]*>/, '<span style="position: absolute; left: 0; right: 0; top: 728px; text-align: center; font-family: \'El Messiri\', sans-serif; font-weight: 700; font-size: 60px; line-height: 1.6; color: #F5C04A">مدارس الأمراء الأهلية</span>')
  .replace(/<div style="position: absolute; left: 56px; right: 56px; top: 930px;[\s\S]*?\n<\/div>\n(?=<span style="position: absolute; left: 0; right: 0; top: 1040px)/, '<div style="position: absolute; left: 0; right: 0; top: 940px; display: flex; justify-content: center"><span style="height: 50px; box-sizing: border-box; padding: 0 30px; border-radius: 25px; background: rgba(255,255,255,0.09); display: flex; align-items: center; font-family: \'Cairo\', sans-serif; font-weight: 700; font-size: 18px; direction: ltr">0770 567 6463</span></div>\n')
  .split('>ماجستير فيزياء<').join('>ملزمة الفيزياء<').split('كنز الفيزياء · مدارس الأمراء الأهلية · ماجستير فيزياء').join('مدارس الأمراء الأهلية · ملزمة الفيزياء')
  .replace('left: 317px; top: 846px; width: 160px', 'left: 277px; top: 846px; width: 240px')
  .replace('<head>', '<head><script>window.DAHR_LOGO="assets/school-logo.png"</script>');
const html = brand(head + topbar + defs + '\n<div id="book">' + main + logo.replace('N1Logo', 'N1Logo') + perCh.map(({ C, pages }) => divs[C.n].html + pages.map(p => p.html).join('')).join('') + back + '</div>\n' + data + tail);
fs.mkdirSync(path.join(ROOT, 'part1'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'part1/index.html'), html);
console.log('chapters', CHS.map(c => c.n).join(','), 'pages:', chapPages.length, 'links', links.length, 'sims', Object.keys(sims).length, 'bytes', html.length);
fs.writeFileSync(path.join(ROOT, 'tools/pages.txt'), chapPages.map(p => p.key + ' ' + p.text.slice(0, 160)).join('\n'));
