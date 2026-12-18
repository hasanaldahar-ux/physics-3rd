(function(){var st=document.createElement('style');st.textContent='html{-webkit-text-size-adjust:100%;text-size-adjust:100%}.pgsims{top:12px!important;left:338px!important}.pgsims .tog{width:34px;height:34px;padding:0!important;font-size:17px!important;display:grid;place-items:center;border-radius:50%!important}@keyframes fdmv{from{offset-distance:0%}to{offset-distance:100%}}.flowdot{offset-rotate:0deg;animation-name:fdmv;animation-timing-function:linear;animation-iteration-count:infinite;animation-fill-mode:both}.pgsims:not(.closed){background:rgba(255,255,255,.96);padding:6px;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.25)}@media(max-width:820px){.ph-view{height:50vh!important}.ph-cap{font-size:12.5px!important;line-height:1.55!important;padding:5px 9px!important}}';document.head.appendChild(st)})();
/* BIGZ */(function(){function z(){var w=innerWidth,h=innerHeight,k=Math.max(1,Math.min(3,Math.min(w/1500,h/850)));document.documentElement.style.setProperty('--z',k.toFixed(3))}z();addEventListener('resize',z)})();
// Interactive malzama viewer (full part): fit pages, chapter jump, question -> 3D lab links, per-page 2D/3D simulation chips
(function () {
  const W0 = 794, book = document.getElementById('book');
  function fit() { const vw = Math.min(window.innerWidth, document.documentElement.clientWidth || 1e9, (screen && screen.width) || 1e9); const z = Math.min(1.9, (vw - 12) / W0); book.style.zoom = z; }
  fit(); addEventListener('resize', fit);
  const sel = document.getElementById('chsel');
  if (sel) sel.onchange = () => { const m0 = /^N(\d)/.exec(sel.value); if (m0 && window.__fillTopics) window.__fillTopics(true, m0[1]); const p = document.querySelector('.pg[data-src="' + sel.value + '"]'); if (p) p.scrollIntoView({behavior: 'smooth'}); sel.value = ''; };
  // فتح فصل مباشرة من رابط مثل part1/#N2P03.dc.html (تستعمله منصة الفيزياء)
  const h0 = decodeURIComponent(location.hash.slice(1)); if (sel && /^N\d/.test(h0) && sel.querySelector('option[value="' + h0 + '"]')) setTimeout(() => { sel.value = h0; sel.onchange(); }, 400);
  const norm = s => s.replace(/\s+/g, ' ').trim();
  // ---- chapter topics menu ----
  const tp = document.getElementById('tpsel'), TOP = [];
  document.querySelectorAll('.pg').forEach(pg => {
    const m = /^N(\d)/.exec(pg.dataset.src || ''); if (!m) return;
    pg.querySelectorAll('span').forEach(sp => {
      const t = norm(sp.textContent); if (!/^\d+(-\d+){1,2}$/.test(t) || sp.children.length) return;
      const nx = sp.nextElementSibling; const title = nx ? norm(nx.textContent) : '';
      if (!title || title.length < 3 || title.length > 120) return;
      TOP.push({ ch: m[1], num: t, title, el: sp.parentElement || sp });
    });
  });
  let curCh = null;
  const ORDS = {1:'الأول',2:'الثاني',3:'الثالث',4:'الرابع',5:'الخامس',6:'السادس',7:'السابع',8:'الثامن',9:'التاسع'};
  function chapterInView() {
    const y = (document.querySelector('.topbar') || {offsetHeight: 40}).offsetHeight + 4;
    for (const pg of document.querySelectorAll('.pg')) { const r = pg.getBoundingClientRect(); if (r.bottom > y) { const m = /^N(\d)/.exec(pg.dataset.src || ''); if (m) return m[1]; } }
    return null;
  }
  function fillTopics(force, cc) {
    if (!cc && !force && Date.now() < lockT) return; const c = cc || chapterInView() || (TOP[0] && TOP[0].ch); if (!tp || (!force && c === curCh)) return; curCh = c;
    const list = TOP.filter(t => t.ch === c);
    tp.innerHTML = '<option value="">مواضيع الفصل ' + (ORDS[c] || '') + '…</option>' + list.map((t, i) => '<option value="' + TOP.indexOf(t) + '">' + t.num + '  ' + t.title + '</option>').join('');
  }
  let lockT = 0; window.__fillTopics = (f, c) => { lockT = Date.now() + 2500; fillTopics(f, c); };
  if (tp) {
    fillTopics(true);
    if (sel) sel.addEventListener('change', () => {}, true);
    tp.addEventListener('focus', () => fillTopics(false)); tp.addEventListener('pointerdown', () => fillTopics(false));
    let tmr = 0; addEventListener('scroll', () => { clearTimeout(tmr); tmr = setTimeout(() => fillTopics(false), 200); }, { passive: true });
    tp.onchange = () => { const t = TOP[+tp.value]; if (t) { t.el.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => scrollBy(0, -((document.querySelector('.topbar') || {offsetHeight: 0}).offsetHeight + 8)), 700); } tp.value = ''; };
  }
  function deepest(root, snip) {
    const out = [];
    root.querySelectorAll('*').forEach(e => { if (!norm(e.textContent).includes(snip)) return; for (const c of e.children) if (norm(c.textContent).includes(snip)) return; out.push(e); });
    return out.filter(e => !out.some(o => o !== e && e.contains(o)));
  }
  function topIn(el, inner) { let y = 0, e = el; while (e && e !== inner) { y += e.offsetTop; e = e.offsetParent; } return y; }
  function blockOf(e) { while (e && e.parentElement && getComputedStyle(e).display === 'inline') e = e.parentElement; return e; }
  function openLab(lab, preset) { if (window.PHYS && PHYS.has(lab)) PHYS.open(lab, preset || null); else LAB3D.open(lab, preset || undefined); }
  // 2D sim overlay
  const ov = document.createElement('div'); ov.id = 'sim2d';
  ov.innerHTML = '<div class="box"><div class="hd"><span class="t"></span><button class="x">✕ إغلاق</button></div><div class="host"></div><p class="cap"></p></div>';
  document.body.appendChild(ov);
  const close = () => { ov.classList.remove('on'); ov.querySelector('.host').innerHTML = ''; };
  ov.querySelector('.x').onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
  function runS(s) { s.kind === 'phys' ? openLab(s.name, s.preset) : s.kind === 'lab' ? openLab(s.name) : open2d(s); }
  function open2d(s) {
    ov.querySelector('.t').textContent = '🔬 ' + s.label; ov.querySelector('.cap').textContent = s.cap;
    const host = ov.querySelector('.host'); host.innerHTML = '';
    const d = document.createElement('div'); d.className = 'sim'; d.dataset.sim = s.name; if (s.mode) d.dataset.mode = s.mode; host.appendChild(d);
    ov.classList.add('on'); if (window.initSims) initSims(); if (window.DAHR_WM && !host.querySelector('.dahr-wm')) { host.style.position = 'relative'; host.appendChild(DAHR_WM('tr', true)); }
  }
  const LINKS = window.BOOK_LINKS || [], PS = window.PAGE_SIMS || {}, FIGS = window.BOOK_FIGS || {};
  function setup(pg) {
    if (pg._done) return; pg._done = 1;
    const src = pg.dataset.src || '', key = src.slice(0, 5), inner = pg.querySelector(':scope > :not(.pgqr)') || pg.firstElementChild;
    LINKS.filter(l => src.startsWith(l.page)).forEach(l => {
      const els = deepest(pg, l.text); if (!els.length) { console.warn('no match', l.page, l.text); return; }
      (l.all ? els : els.slice(0, 1)).forEach(el => {
        const b = blockOf(el), btn = document.createElement('button'); btn.className = 'qlink'; btn.title = 'افتح المحاكاة'; btn.innerHTML = '<span>🔬</span>';
        btn.style.top = Math.max(2, topIn(b, inner) - 2) + 'px'; btn.onclick = ev => { ev.stopPropagation(); openLab(l.lab, l.preset); };
        inner.appendChild(btn);
      });
    });
    if (PS[key]) {
      const box = document.createElement('div'); box.className = 'pgsims closed';
      const tg = document.createElement('button'); tg.className = 'tog'; tg.textContent = '🔬'; tg.title = 'محاكاة الصفحة (' + PS[key].length + ')';
      tg.onclick = ev => { ev.stopPropagation(); box.classList.toggle('closed'); }; box.appendChild(tg);
      PS[key].forEach(s => { const b = document.createElement('button'); b.textContent = '🔬 ' + s.label;
        b.onclick = ev => { ev.stopPropagation(); box.classList.add('closed'); runS(s); }; box.appendChild(b); });
      inner.appendChild(box);
    }
    pg.querySelectorAll('span').forEach(sp => {
      const m = /^الشكل\s*\(([^)]+)\)$/.exec(norm(sp.textContent)); if (!m) return;
      const fig = sp.previousElementSibling; if (!fig || fig.classList.contains('livefig')) return;
      const f = FIGS[key + ':' + m[1]], ps = PS[key] && PS[key][0] && PS[key][0].kind !== 'phys' ? PS[key][0] : null;
      fig.classList.add('livefig'); fig.style.position = 'relative';
      const badge = document.createElement('div'); badge.className = 'figbadge'; fig.appendChild(badge);
      const svg0 = fig.querySelector('svg'); if (svg0 && !(f && f.live)) flow(svg0);
      if (f) { badge.textContent = '▶ محاكاة'; fig.onclick = () => openLab(f.lab, f.preset); }
      else if (ps) { badge.textContent = '▶ محاكاة'; fig.onclick = () => runS(ps); }
      else if (svg0) { badge.textContent = '▶ تحريك'; badge.classList.add('anim'); fig.onclick = () => figView(svg0, 'الشكل (' + m[1] + ')'); }
      if (!f) return;
      if (f.live && window.MINI && MINI[f.live]) { const svg = fig.querySelector('svg'); if (svg) MINI[f.live](fig, svg); }
    });
    // sub-figures without a «الشكل (n)» caption (e.g. fig 3 a/b/c): matched by the svg's aria-label
    (window.BOOK_FIGT || []).filter(t => t.page === key).forEach(t => {
      pg.querySelectorAll('svg[aria-label]').forEach(svg => {
        if (!norm(svg.getAttribute('aria-label')).startsWith(t.text)) return;
        if (svg.parentElement && svg.parentElement.classList.contains('livefig')) return;
        const box = document.createElement('div'); box.className = 'livefig'; box.style.cssText = 'position:relative;cursor:pointer;display:inline-block;line-height:0';
        svg.parentNode.insertBefore(box, svg); box.appendChild(svg); if (window.getComputedStyle(svg).flexShrink === '0') box.style.flexShrink = '0';
        const badge = document.createElement('div'); badge.className = 'figbadge'; badge.textContent = '▶ محاكاة'; box.appendChild(badge);
        box.onclick = ev => { ev.stopPropagation(); openLab(t.lab, t.preset); };
      });
    });
  }
  // ---- generic live figures: particles flowing along arrows, and a build-up viewer ----
  const NS = 'http://www.w3.org/2000/svg';
  function flow(svg) {
    let n = 0;
    svg.querySelectorAll('[marker-end],[marker-start]').forEach(el => {
      if (n > 8) return; let d = null; const t = el.tagName.toLowerCase();
      if (t === 'path') d = el.getAttribute('d');
      else if (t === 'line') d = `M${el.getAttribute('x1')||0} ${el.getAttribute('y1')||0}L${el.getAttribute('x2')||0} ${el.getAttribute('y2')||0}`;
      else if (t === 'polyline') { const a = (el.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number); const q = []; for (let k = 0; k + 1 < a.length; k += 2) q.push(a[k] + ' ' + a[k + 1]); d = 'M' + q.join(' L'); }
      if (!d) return;

      if (!d) return;
      const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '2.6'); c.setAttribute('class', 'flowdot');
      const col = el.getAttribute('stroke') || getComputedStyle(el).stroke; c.setAttribute('fill', col && col !== 'none' ? col : '#f59e0b');
      // CSS motion path (not SMIL): it can be paused, so the page is still while the teacher writes
      c.style.offsetPath = 'path("' + d.replace(/"/g, '') + '")'; c.style.animationDuration = (1.6 + (n % 3) * 0.3) + 's'; c.style.animationDelay = (n * 0.25) + 's';
      el.parentNode.insertBefore(c, el.nextSibling); n++;
    });
  }
  const fv = document.createElement('div'); fv.id = 'figview';
  fv.innerHTML = '<div class="box"><div class="hd"><span class="t"></span><span><button class="rp">▶ أعد الرسم خطوة خطوة</button> <button class="x">✕ إغلاق</button></span></div><div class="host"></div><p class="cap">يُرسم الشكل جزءاً بعد جزء. المس الشكل لإيقافه أو متابعته.</p></div>';
  document.body.appendChild(fv);
  let fvT = null; const fvClose = () => { clearInterval(fvT); fv.classList.remove('on'); fv.querySelector('.host').innerHTML = ''; };
  fv.querySelector('.x').onclick = fvClose; fv.onclick = e => { if (e.target === fv) fvClose(); };
  function build(svg) {
    clearInterval(fvT);
    const els = [...svg.querySelectorAll('path,line,rect,circle,ellipse,polygon,polyline,text,image')].filter(e => !e.closest('defs,marker,clipPath,pattern') && !e.classList.contains('flowdot'));
    els.forEach(e => { e.style.transition = 'none'; e.style.opacity = 0; });
    let i = 0, paused = false; svg.onclick = () => { paused = !paused; };
    fvT = setInterval(() => {
      if (paused) return; if (i >= els.length) { clearInterval(fvT); return; }
      const e = els[i++]; e.style.transition = 'opacity .35s'; e.style.opacity = 1;
      if (e.getTotalLength && e.tagName !== 'text' && (e.getAttribute('stroke') || '') !== 'none') {
        try { const L = e.getTotalLength(); if (L > 30) { e.style.strokeDasharray = L; e.style.strokeDashoffset = L; e.getBoundingClientRect(); e.style.transition = 'opacity .2s, stroke-dashoffset .7s'; e.style.strokeDashoffset = 0; setTimeout(() => { e.style.strokeDasharray = ''; e.style.strokeDashoffset = ''; }, 800); } } catch (_) {}
      }
    }, Math.max(60, Math.min(260, 9000 / Math.max(1, els.length))));
  }
  function figView(svg, title) {
    const host = fv.querySelector('.host'); host.innerHTML = '';
    const c = svg.cloneNode(true); c.querySelectorAll('.flowdot').forEach(d => d.remove()); c.removeAttribute('width'); c.removeAttribute('height'); c.style.width = '100%'; c.style.height = '100%';
    host.appendChild(c); flow(c); if (window.DAHR_WM) { host.style.position = 'relative'; host.appendChild(DAHR_WM('tr', true)); } fv.querySelector('.t').textContent = title; fv.classList.add('on');
    fv.querySelector('.rp').onclick = () => build(c); build(c);
  }
  const want = new Set([...LINKS.map(l => l.page), ...Object.keys(PS), ...Object.keys(FIGS).map(k => k.slice(0, 5))]);
  document.querySelectorAll('.pg').forEach(pg => setup(pg));
})();
/* WM2: teacher logo only, as a faint centred watermark (no frame, no name) in every lab/sim window */
(function () {
  const css = '.dahr-wm.wm2{position:absolute!important;inset:0!important;top:0!important;left:0!important;right:0!important;bottom:0!important;display:grid!important;place-items:center;pointer-events:none;z-index:1;background:none!important;padding:0!important;border:0!important;box-shadow:none!important;font-size:0!important}.dahr-wm.wm2 img{width:min(36%,340px)!important;height:auto!important;max-height:62%;object-fit:contain;opacity:.10;filter:brightness(0) invert(1);border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}.dahr-wm.wm2.dark img{opacity:.08;filter:none}.dahr-wm.wm2 span,.dahr-wm.wm2 b,.dahr-wm.wm2 small{display:none!important}';
  let done = false;
  window.DAHR_WM = function (pos, dark) {
    if (!done) { const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); done = true; }
    const d = document.createElement('div'); d.className = 'dahr-wm wm2' + (dark ? ' dark' : '');
    const i = document.createElement('img'); i.alt = ''; i.src = window.DAHR_LOGO || ''; d.appendChild(i); return d;
  };
})();
