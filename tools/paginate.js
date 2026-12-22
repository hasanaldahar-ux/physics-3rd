// يعمل داخل المتصفح: يحوّل محتوى ملزمة الفصل الأول (#src) إلى كتل بأسلوب القالب، ثم يوزّعها على صفحات 794×1123 ثابتة.
window.BUILD = async function (opt) {
  const src = document.getElementById('src');
  const SK = document.getElementById('skel').innerHTML;
  const $ = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const LABEL = { def: 'تعريف', why: 'علّل', ex: 'مثال', note: 'ملاحظة', law: 'قانون' };

  // ---- وسوم الوزاري: span.wz المتجاورة ← سطر واحد بنمط القالب
  function wz(root) {
    const all = [...root.querySelectorAll('span.wz')];
    const done = new Set();
    all.forEach(s => {
      if (done.has(s)) return;
      const grp = [s]; let n = s.nextSibling;
      while (n) { if (n.nodeType === 3 && !n.textContent.trim()) { n = n.nextSibling; continue; } if (n.nodeType === 1 && n.matches('span.wz')) { grp.push(n); n = n.nextSibling; continue; } break; }
      grp.forEach(g => done.add(g));
      const out = document.createElement('span'); out.className = 'wzl';
      const hot = grp.filter(g => g.classList.contains('hot')), yrs = grp.filter(g => !g.classList.contains('hot'));
      let h = ' ' + hot.map(g => `<span class="hot">${g.textContent.trim()}</span>`).join('');
      // «أول 2012» ← «2012 د1» (رموز طريقة الملزمة)، مرتبة حسب السنة
      const RD = [['أول خاص', 'د1 خاص'], ['ثاني غائبين', 'د2 غائبين'], ['خارج القطر', 'خ'], ['أول', 'د1'], ['ثاني', 'د2'], ['ثالث', 'د3'], ['تمهيدي', 'تمهيدي'], ['نازحين', 'نازحين']];
      const fmt = t => { const y = (t.match(/\d{4}/) || [''])[0]; let r = t.replace(y, '').trim(); if (/نازحين/.test(r)) r = 'نازحين'; else if (/خارج القطر/.test(r)) r = 'خارج القطر'; const m = RD.find(([a]) => r === a); return { y, t: y + ' ' + (m ? m[1] : r) }; };
      const ys = yrs.map(g => fmt(g.textContent.trim())).filter(o => o.y).sort((a, b) => a.y - b.y);
      if (ys.length) h += '<span class="w0">وزاري</span>' + ys.map(o => `<span class="y">${o.t}</span>`).join('<span class="d">·</span><wbr>');
      out.innerHTML = h; s.parentNode.insertBefore(out, s); grp.forEach(g => g.remove());
    });
  }
  function box(el) {
    const kind = ['def', 'why', 'ex', 'note', 'law'].find(k => el.classList.contains(k)) || 'def';
    const b = document.createElement('div'); b.className = 'bx ' + kind;
    const tag = el.querySelector(':scope > .tag');
    let lab = LABEL[kind], title = '';
    if (tag) { const t = tag.cloneNode(true); t.querySelectorAll('.wzl').forEach(x => x.remove()); title = t.textContent.trim(); }
    if (el.dataset.lab) { lab = el.dataset.lab; }
    else if (/^نشاط/.test(title)) lab = 'نشاط'; else if (/^سؤال وزاري/.test(title)) { lab = 'سؤال وزاري'; title = title.replace(/^سؤال وزاري:?\s*/, ''); }
    else if (/^ماذا يحدث/.test(title)) { lab = 'ماذا يحدث'; title = title.replace(/^ماذا يحدث؟?\s*/, ''); }
    else if (/^مثال محلول/.test(title)) { lab = 'مثال محلول'; title = title.replace(/^مثال محلول\s*/, ''); }
    else if (/^(تعريف|علّل|ملاحظة)$/.test(title)) title = '';
    else if (/^(عدّد|اذكر|كيف|ما |وضّح|قارن)/.test(title)) lab = 'سؤال';
    const hd = document.createElement('div'); hd.className = 'hd';
    hd.innerHTML = `<span class="chip">${lab}</span>` + (tag ? [...tag.childNodes].map(n => n.nodeType === 3 ? n.textContent.replace(/^(تعريف|علّل|ملاحظة|مثال محلول|سؤال وزاري:?|ماذا يحدث؟?)\s*/, '') : n.outerHTML).join('') : '');
    if (!title && !(tag && tag.querySelector('.wzl')) && kind !== 'law' && kind !== 'note') hd.querySelector('.chip').style.marginLeft = '0';
    b.appendChild(hd); if (tag) tag.remove();
    [...el.childNodes].forEach(n => { if (n.nodeType === 1) b.appendChild(conv(n, true)); });
    // المسألة والمثال المحلول: «وزاري والسنة والدور» في سطر عنوان المسألة نفسه
    { const w = b.querySelector(':scope > p.wzq'); if (w) { const sp = document.createElement('span'); sp.className = 'hdwz'; sp.innerHTML = w.innerHTML; hd.appendChild(sp); w.remove(); } }
    b.querySelectorAll('p.ans').forEach(p => p.insertAdjacentHTML('afterbegin', '<span class="jm">ج</span>'));
    if (kind === 'why' && b.querySelector('p.q')) b.querySelectorAll(':scope > p:not(.q)').forEach(p => p.insertAdjacentHTML('afterbegin', '<span class="jm">ج</span>'));
    return b;
  }
  function conv(n, inner) {
    const c = n.classList;
    if (n.matches('div.box')) return box(n);
    if (n.matches('table.t')) { n.className = 'tb'; return n; }
    if (n.matches('div.grid2,div.grid3')) { const g = document.createElement('div'); g.className = c.contains('grid2') ? 'g2' : 'g3'; if (n.getAttribute('style')) g.setAttribute('style', n.getAttribute('style')); [...n.children].forEach(k => g.appendChild(conv(k, true))); return g; }
    if (n.matches('div.qa')) { n.querySelector('.aa') && n.querySelector('.aa').insertAdjacentHTML('afterbegin', '<span class="jm">ج</span>'); return n; }
    if (n.matches('span.sec-title')) { const d = document.createElement('div'); d.className = 'st2'; d.innerHTML = n.innerHTML; return d; }
    if (n.matches('h3')) { const d = document.createElement('div'); d.className = 'sh'; d.innerHTML = n.innerHTML; return d; }
    if (n.matches('div.exam')) { const h = n.querySelector('.hd'); if (h) h.className = 'ehd'; n.querySelectorAll('.box').forEach(x => x.replaceWith(box(x))); return n; }
    n.querySelectorAll('div.box').forEach(x => x.replaceWith(box(x))); n.querySelectorAll('table.t').forEach(x => x.className = 'tb');
    return n;
  }
  // ---- الكلمات العربية داخل القوانين: خط عربي واتجاه صحيح حتى لا تتقطع الحروف
  {
    const AR = /[\u0600-\u06FF]+(?:[\s\u00A0]+[\u0600-\u06FF]+)*/g, LAT = /[A-Za-z0-9\u0370-\u03FF\u2080-\u209F=+×÷√]/;
    src.querySelectorAll('.f,.big,.ltr,.line,.it,td.eq,.sd').forEach(el => {
      if (!/[\u0600-\u06FF]/.test(el.textContent)) return;
      if (!LAT.test(el.textContent)) { el.setAttribute('dir', 'rtl'); el.classList.add('arf'); return; }
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const ns = []; while (w.nextNode()) ns.push(w.currentNode);
      ns.forEach(t => { if (!/[\u0600-\u06FF]/.test(t.data) || t.parentElement.closest('.aw')) return; const f = document.createElement('span'); f.innerHTML = t.data.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(AR, m => `<span class="aw">${m}</span>`); t.replaceWith(...f.childNodes); });
    });
  }
  // ---- الكتل بالترتيب
  const blocks = []; // {el, brk, keep, head:[label,title], lesson}
  let head = ['مقدمة', 'مقدّمة الملزمة'];
  const chTitle = opt.chTitle, chLabel = opt.chLabel;
  src.querySelectorAll('section').forEach(sec => {
    if (sec.classList.contains('cover')) return;
    [...sec.children].forEach(n => {
      if (n.matches('h1.chap')) {
        const t = n.textContent.trim();
        if (/^فهرس/.test(t)) { head = null; return; }
        if (/^الفصل [^ ]+\s*[:：]/.test(t) || /^الفصل (الأول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع)/.test(t) && !/^الفصل وحلول/.test(t)) { head = [chLabel, chTitle]; blocks.push({ div: true }); return; }
        if (/^مقدّمة/.test(t)) { head = ['مقدمة', 'مقدّمة الملزمة']; return; }
        if (/^أسئلة الفصل/.test(t)) { head = [chLabel, 'أسئلة الفصل وأجوبتها']; blocks.push({ el: $(`<div class="kn big"><span>أسئلة</span><span>${t}</span></div>`), brk: true, keep: true, head, bank: t }); return; }
        if (/^مسائل الفصل/.test(t)) { head = [chLabel, 'مسائل الفصل وحلولها']; blocks.push({ el: $(`<div class="kn big"><span>مسائل</span><span>${t}</span></div>`), brk: true, keep: true, head, bank: t }); return; }
        head = [chLabel, /^بنك/.test(t) ? 'الأسئلة الوزارية' : /^المسائل/.test(t) ? 'المسائل الوزارية' : /^اختبر/.test(t) ? 'اختبر نفسك' : head ? head[1] : chTitle];
                blocks.push({ el: $(`<div class="kn big"><span>${/^بنك/.test(t) ? 'أسئلة' : /^المسائل/.test(t) ? 'مسائل' : '★'}</span><span>${t}</span></div>`), brk: true, keep: true, head, bank: t });
        return;
      }
      if (!head) return;
      if (n.matches('table.toc,div.opener')) return;
      if (n.matches('h2.lesson')) {
        const num = n.querySelector('.num'), t = num ? num.textContent.trim() : ''; if (num) num.remove();
        const title = n.textContent.trim();
        blocks.push({ el: $(`<div class="kn"><span>${t}</span><span>${title}</span></div>`), keep: true, brk: n.classList.contains('pb'), head, lesson: /\d/.test(t) ? [t, title] : null });
        return;
      }
      wz(n);
      const el = conv(n);
      blocks.push({ el, head, keep: el.matches('.sh,.st2') });
    });
  });

  // ---- التوزيع على الصفحات
  const book = document.getElementById('out'); const pages = [];
  function newPage(h) {
    const pg = $(SK.replace('{{LABEL}}', h[0]).replace('{{TITLE}}', h[1]));
    book.appendChild(pg); const main = pg.querySelector('main'); pages.push({ pg, main, head: h, lessons: [], banks: [] }); return pages[pages.length - 1];
  }
  const fits = m => m.scrollHeight <= m.clientHeight + 1;
  const needs = x => { const w = x.style.whiteSpace; x.style.whiteSpace = 'nowrap'; const h = x.closest('.ln') || x, r = x.scrollWidth > x.clientWidth + 1 || h.scrollWidth > h.clientWidth + 1; x.style.whiteSpace = w; return r; };
  const solBad = el => [...el.querySelectorAll('.sol .line,.sol .it,.sol .pt')].some(needs) || [...el.querySelectorAll('.sol .ln,.sol .g,.sol .c,.sol')].some(x => x.scrollWidth > x.clientWidth + 1);
  let cur = null; const divAt = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.div) { divAt.push(pages.length); cur = null; continue; }
    if (!cur || b.brk || cur.head[1] !== b.head[1] && b.brk) cur = newPage(b.head);
    if (cur.head[1] !== b.head[1] && cur.main.children.length === 0) { cur.pg.remove(); pages.pop(); cur = newPage(b.head); }
    cur.main.appendChild(b.el);
    // فحص الحل: أي سطر رياضي ينكسر أو يخرج من مربعه
    if (b.el.querySelector && b.el.querySelector('.sol')) {
      if (b.el.matches('.g2') && solBad(b.el)) { b.el.remove(); blocks.splice(i, 1, ...[...b.el.children].map(k => ({ el: k, head: b.head, keep: false }))); i--; continue; }
      b.el.querySelectorAll('.gs.n2,.gs.n3').forEach(g => { if (solBad(g)) g.classList.add('one'); });
    }
    if (!fits(cur.main)) {
      b.el.remove();
      // جدول طويل: يُقسم صفوفاً مع تكرار رأسه
      if (b.el.matches('table')) {
        const rows = [...b.el.querySelectorAll('tr')], hdr = rows[0].querySelector('th') ? rows.shift() : null;
        let t = b.el.cloneNode(false); if (hdr) t.appendChild(hdr.cloneNode(true)); cur.main.appendChild(t);
        for (const r of rows) { t.appendChild(r); if (!fits(cur.main)) { r.remove(); const empty = t.querySelectorAll('tr').length <= (hdr ? 1 : 0); if (empty) t.remove(); const carry = []; if (empty) { let k = i - 1; while (k >= 0 && blocks[k].keep && blocks[k].el && blocks[k].el.parentNode === cur.main && cur.main.children.length > carry.length + 1) { carry.unshift(blocks[k]); k--; } carry.forEach(c => c.el.remove()); } cur = newPage(b.head); carry.forEach(c => cur.main.appendChild(c.el)); t = b.el.cloneNode(false); if (hdr) t.appendChild(hdr.cloneNode(true)); cur.main.appendChild(t); t.appendChild(r); } }
        continue;
      }
      // ما يجب أن يبقى مع ما بعده (عنوان الموضوع/العنوان الفرعي) ينتقل معه
      const carry = []; let k = i - 1;
      while (k >= 0 && blocks[k].keep && blocks[k].el && blocks[k].el.parentNode === cur.main && cur.main.children.length > carry.length + 1) { carry.unshift(blocks[k]); k--; }
      carry.forEach(c => c.el.remove());
      const old = cur; cur = newPage(b.head);
      carry.forEach(c => cur.main.appendChild(c.el)); cur.main.appendChild(b.el);
      if (!fits(cur.main)) console.warn('overflow block', i, b.el.textContent.slice(0, 60));
      if (old.main.children.length === 0) { old.pg.remove(); pages.splice(pages.indexOf(old), 1); }
    }
  }
  { const bad = [...book.querySelectorAll('main .sol')].filter(s => solBad(s.parentNode)); if (bad.length) console.warn('SOLWRAP', bad.length, bad.slice(0, 40).map(s => (s.parentNode.querySelector('.q') || s.parentNode).textContent.slice(0, 40)).join(' | ')); }
  // سجل المواضيع والأقسام لكل صفحة (للفهرس)
  pages.forEach((p, i) => { p.main.querySelectorAll('.kn').forEach(k => { const s = k.children; p.lessons.push([s[0].textContent, s[1].textContent]); }); });
  // توزيع الفراغ: إن بقي فراغ كبير في الصفحة تُباعد الكتل قليلاً (كما في القالب)
  pages.forEach(p => { const free = p.main.clientHeight - p.main.scrollHeight, n = p.main.children.length; if (n > 1 && free > 0) p.main.style.gap = Math.min(22, 8 + free / (n - 1)) + 'px'; });
  return { pages: pages.map(p => ({ html: p.pg.outerHTML, head: p.head, lessons: p.lessons, text: p.main.textContent.replace(/\s+/g, ' ') })), divAt };
};
