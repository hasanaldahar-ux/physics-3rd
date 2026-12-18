/* phys.js — إطار المحاكيات من قالب الملزمة التفاعلية: نافذة المختبر، أدوات اللوحة، الثيم، العدادات، اللمس. محاكيات الثالث المتوسط في static.js */
// watermark (logo + rights), never blocks interaction
(function(){if(window.DAHR_WM)return;const L='data:image/png;base64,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';
const css='.dahr-wm{position:absolute;z-index:4;display:flex;align-items:center;gap:5px;pointer-events:none;user-select:none;opacity:.72;font:700 11px Cairo,system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7);direction:rtl}.dahr-wm img{width:36px;height:36px;background:rgba(255,255,255,.92);border-radius:50%;padding:2px;box-shadow:0 1px 4px rgba(0,0,0,.4)}.dahr-wm.tl{top:8px;left:10px}.dahr-wm.tr{top:8px;right:10px}.dahr-wm.br{bottom:8px;right:10px}.dahr-wm.bl{bottom:8px;left:10px}.dahr-wm.dark{color:#2e1065;text-shadow:none}';
window.DAHR_LOGO=window.DAHR_LOGO||L;let done=false;window.DAHR_WM=function(pos,dark){if(!done){const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);done=true}const d=document.createElement('div');d.className='dahr-wm '+(pos||'tr')+(dark?' dark':'');d.innerHTML='<img alt="" src="'+L+'"><span>© أ. عبد الحسن الدهر</span>';return d};})();
// PHYS: real 2D physics simulators (canvas) with a control panel. Each sim is driven by an actual physical model.
(function () {
  const CSS = `
#ph-ov{position:fixed;inset:0;z-index:10000;background:rgba(5,8,20,.9);display:none;padding:8px;overflow:auto;font-family:'Cairo',system-ui,sans-serif}
#ph-ov.on{display:block}
.ph{direction:rtl;background:#0d1226;color:#e8ecff;border-radius:14px;max-width:1500px;margin:0 auto;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,.5)}
.ph *{box-sizing:border-box}
.ph-top{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#131a35;border-bottom:1px solid #222b52;flex-wrap:wrap}
.ph-title{font-weight:800;font-size:17px;flex:1}
.ph-title small{display:block;font-weight:500;font-size:12px;color:#7fb2ff}
.ph-top button{font-family:inherit;border:0;border-radius:8px;background:#222b52;color:#cdd6ff;font-size:13px;font-weight:700;padding:7px 12px;cursor:pointer}
.ph-top button.x{background:#fff;color:#1e1b4b}
.ph-tabs{display:flex;gap:6px;padding:6px 10px;background:#0f1530;overflow-x:auto}
.ph-tabs button{flex:none;font-family:inherit;border:1px solid #2c3870;background:#141c3d;color:#aab6e8;border-radius:999px;padding:5px 14px;font-size:13px;font-weight:700;cursor:pointer}
.ph-tabs button.on{background:#1d4ed8;border-color:#3b82f6;color:#fff}
.ph-main{display:grid;grid-template-columns:1fr 300px;height:calc(100vh - 116px);min-height:480px}
@media(max-width:820px){.ph-main{grid-template-columns:1fr;height:auto}.ph-view{height:62vh}.ph-cap{font-size:12.5px!important;line-height:1.55!important;padding:5px 9px!important}}
.ph-view{position:relative;background:radial-gradient(ellipse at 50% 30%,#1c2550 0%,#0b1022 80%);touch-action:none}
.ph-view canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.ph-cap{position:absolute;left:10px;right:10px;bottom:10px;background:rgba(10,14,35,.9);border:1px solid #3346a0;border-radius:12px;padding:8px 12px;font-size:15px;line-height:1.75;color:#f1f5ff;pointer-events:none}
.ph-cap b{color:#facc15}
.ph-panel{background:#111833;padding:10px;display:flex;flex-direction:column;gap:8px;overflow:auto;border-right:1px solid #222b52}
.ph-row{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.ph-btn{font-family:inherit;border:0;border-radius:10px;background:#1a2349;color:#cfd8ff;font-weight:700;font-size:13px;padding:9px 4px;cursor:pointer;min-height:44px}
.ph-btn.on{background:#2563eb;color:#fff}.ph-btn.warn{background:#b91c1c;color:#fff}.ph-btn.go{background:#16a34a;color:#fff}.ph-btn.gold{background:#eab308;color:#1a1a1a}
.ph-btn.wide{grid-column:span 2}
.ph-sl{background:#151d40;border-radius:10px;padding:6px 10px;font-size:13px}
.ph-sl div{display:flex;justify-content:space-between;color:#aab6e8}
.ph-sl b{color:#7fb2ff;direction:ltr}
.ph-sl input{width:100%;accent-color:#3b82f6;direction:ltr;height:26px}
.ph-sel{background:#151d40;border-radius:10px;padding:6px 10px;font-size:13px;color:#aab6e8;display:flex;justify-content:space-between;align-items:center;gap:6px}
.ph-sel select{font-family:inherit;font-size:13px;background:#0b1023;color:#fff;border:1px solid #2c3870;border-radius:6px;padding:3px}
.ph-meters{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.ph-m{background:#06091a;border:1px solid #23306a;border-radius:10px;padding:6px;text-align:center}
.ph-m span{display:block;font-size:11px;color:#8b97c9}
.ph-m b{font-family:'Courier New',monospace;font-size:19px;color:#4ade80;direction:ltr;display:block}
.ph-m.wide{grid-column:span 2}
.ph-graph{background:#0b1023;border-radius:10px;padding:4px}
.ph-graph canvas{width:100%;height:160px;display:block}
.ph-note{font-size:12.5px;line-height:1.7;color:#c7d2fe;background:#151d40;border-radius:10px;padding:8px}
.ph-note b{color:#facc15}
`;
  let ov, cur = null, raf = 0;
  function ensure() {
    if (ov) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    ov = document.createElement('div'); ov.id = 'ph-ov'; document.body.appendChild(ov);
  }
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // UI helpers handed to sims
  function makeUI(panel) {
    return {
      slider(label, min, max, step, val, fmt, on) {
        const w = el('div', 'ph-sl'); const h = el('div'); const t = el('span', '', label); const v = el('b'); h.append(t, v);
        const i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = val;
        const upd = () => { v.textContent = fmt(+i.value); on(+i.value); };
        i.oninput = upd; w.append(h, i); panel.appendChild(w); upd();
        return { set(x) { i.value = x; upd(); }, get: () => +i.value, el: w, input: i };
      },
      select(label, opts, val, on) {
        const w = el('div', 'ph-sel'); w.append(el('span', '', label)); const s = el('select');
        opts.forEach(([k, t]) => { const o = el('option', '', t); o.value = k; s.appendChild(o); }); s.value = val;
        s.onchange = () => on(s.value); w.appendChild(s); panel.appendChild(w); on(val);
        return { set(x) { s.value = x; on(x); }, el: w };
      },
      row() { const r = el('div', 'ph-row'); panel.appendChild(r); return r; },
      button(parent, text, cls, on) { const b = el('button', 'ph-btn ' + (cls || ''), text); b.onclick = on; (parent || panel).appendChild(b); return b; },
      meters(list) {
        const w = el('div', 'ph-meters'); const out = {};
        list.forEach(([k, label, wide]) => { const m = el('div', 'ph-m' + (wide ? ' wide' : ''), `<span>${label}</span><b>—</b>`); w.appendChild(m); out[k] = m.querySelector('b'); });
        panel.appendChild(w); return out;
      },
      graph() { const w = el('div', 'ph-graph'); const c = el('canvas'); w.appendChild(c); panel.appendChild(w); return c; },
      note(html) { const n = el('div', 'ph-note', html); panel.appendChild(n); return n; },
    };
  }

  function fitCanvas(c) {
    const r = c.getBoundingClientRect(), ow = c.offsetWidth || r.width, oh = c.offsetHeight || r.height;
    const d = Math.min(4, (window.devicePixelRatio || 1) * Math.max(1, r.width / (ow || 1)));
    const w = Math.max(10, Math.round(ow * d)), h = Math.max(10, Math.round(oh * d));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    return { w: ow, h: oh, d };
  }

  const SIMS = {};
  function open(name, preset) {
    ensure(); close();
    const S = SIMS[name]; if (!S) { console.warn('no sim', name); return; }
    const root = el('div', 'ph');
    const only = preset && preset.only; // open one mode as a standalone lab (no mode tabs)
    const top = el('div', 'ph-top', `<div class="ph-title">${(only && preset.title) || S.title}<small>${(only && preset.sub) || S.sub || ''}</small></div>`);
    const bReset = el('button', '', '↺ إعادة'); const bPause = el('button', '', '⏸ إيقاف'); const bX = el('button', 'x', '✕ إغلاق');
    top.append(bReset, bPause, bX);
    const tabs = el('div', 'ph-tabs');
    const main = el('div', 'ph-main'); const view = el('div', 'ph-view'); const cv = el('canvas'); const cap = el('div', 'ph-cap'); view.append(cv, cap); if (window.DAHR_WM) view.appendChild(DAHR_WM('tr'));
    const panel = el('div', 'ph-panel'); main.append(view, panel);
    root.append(top); if (S.modes && !only) root.append(tabs); root.append(main);
    ov.innerHTML = ''; ov.appendChild(root); ov.classList.add('on');
    let paused = false;
    const ctx = cv.getContext('2d');
    const api = { canvas: cv, ctx, view, cap(html) { cap.innerHTML = html; cap.style.display = html ? '' : 'none'; }, fit: () => fitCanvas(cv) };
    let inst = null, mode = null;
    function start(m) {
      mode = m; panel.innerHTML = '';
      [...tabs.children].forEach(b => b.classList.toggle('on', b.dataset.m === m));
      inst = S.create(api, makeUI(panel), m, preset); preset = null;
    }
    if (S.modes) S.modes.forEach(([k, t]) => { const b = el('button', '', t); b.dataset.m = k; b.onclick = () => start(k); tabs.appendChild(b); });
    bX.onclick = close; bReset.onclick = () => start(mode);
    bPause.onclick = () => { paused = !paused; bPause.textContent = paused ? '▶ متابعة' : '⏸ إيقاف'; };
    const m0 = (preset && preset.mode) || (S.modes ? S.modes[0][0] : null);
    start(m0);
    let last = performance.now();
    cur = { stop() { cancelAnimationFrame(raf); } };
    const loop = t => {
      const dt = Math.max(0, Math.min(0.05, (t - last) / 1000)); last = Math.max(last, t);
      const f = fitCanvas(cv), VW = 820, sc = f.w < VW ? f.w / VW : 1; ctx.setTransform(f.d * sc, 0, 0, f.d * sc, 0, 0);
      if (inst) { if (!paused) inst.step(dt); inst.draw(ctx, f.w / sc, f.h / sc); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const esc = e => { if (e.key === 'Escape') close(); }; addEventListener('keydown', esc); cur.esc = esc;
  }
  function close() { if (cur) { cur.stop(); removeEventListener('keydown', cur.esc); cur = null; } if (ov) { ov.classList.remove('on'); ov.innerHTML = ''; } }

  // drawing helpers
  const H = {
    wlColor(nm) { // visible spectrum -> rgb; UV shown violet-grey, IR dark red
      let r = 0, g = 0, b = 0;
      if (nm < 380) return 'rgb(170,120,255)';
      if (nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
      else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else if (nm <= 780) { r = 1; } else return 'rgb(140,30,30)';
      const f = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (780 - nm) / 80 : 1;
      return `rgb(${Math.round(255 * Math.pow(r * f, .8))},${Math.round(255 * Math.pow(g * f, .8))},${Math.round(255 * Math.pow(b * f, .8))})`;
    },
    text(ctx, s, x, y, o = {}) { ctx.save(); ctx.font = `${o.w || 700} ${o.s || 13}px Cairo,system-ui,sans-serif`; ctx.fillStyle = o.c || '#e8ecff'; ctx.textAlign = o.a || 'center'; ctx.textBaseline = o.b || 'middle'; ctx.direction = o.dir || 'rtl'; ctx.fillText(s, x, y); ctx.restore(); },
    rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); },
    arrow(ctx, x1, y1, x2, y2, c, w = 2, hs = 8) { ctx.save(); ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hs * Math.cos(a - .4), y2 - hs * Math.sin(a - .4)); ctx.lineTo(x2 - hs * Math.cos(a + .4), y2 - hs * Math.sin(a + .4)); ctx.fill(); ctx.restore(); },
    // graph: axes with labels; returns mapping
    plot(c, o) {
      const f = fitCanvas(c), g = c.getContext('2d'); g.setTransform(f.d, 0, 0, f.d, 0, 0); g.clearRect(0, 0, f.w, f.h);
      const L = 34, R = 8, T = 16, B = 22, W = f.w - L - R, Hh = f.h - T - B;
      const X = x => L + (x - o.x0) / (o.x1 - o.x0) * W, Y = y => T + Hh - (y - o.y0) / (o.y1 - o.y0) * Hh;
      g.strokeStyle = '#2a355f'; g.lineWidth = 1; g.beginPath();
      for (let i = 0; i <= 4; i++) { const yy = T + Hh * i / 4; g.moveTo(L, yy); g.lineTo(L + W, yy); }
      g.stroke(); g.strokeStyle = '#8b97c9'; g.lineWidth = 1.4; g.beginPath();
      const zx = o.x0 < 0 && o.x1 > 0 ? X(0) : L, zy = o.y0 < 0 && o.y1 > 0 ? Y(0) : T + Hh;
      g.moveTo(L, zy); g.lineTo(L + W, zy); g.moveTo(zx, T); g.lineTo(zx, T + Hh); g.stroke();
      H.text(g, o.xl, L + W - 2, f.h - 8, { s: 11, a: 'right', c: '#aab6e8', dir: 'ltr' });
      H.text(g, o.yl, zx + 4, T - 7, { s: 11, a: 'left', c: '#aab6e8', dir: 'ltr' });
      (o.xt || []).forEach(v => H.text(g, String(v), X(v), zy + 9, { s: 10, c: '#7f8bbd', dir: 'ltr' }));
      return { g, X, Y, f };
    },
  };
  window.PHYS = { register(name, def) { SIMS[name] = def; }, open, close, H, has: n => !!SIMS[n] };
})();
/* PHYS_MZ_THEME: simulation screen in the malzama template (light paper, purple band, gold) + teacher logo on the lab wall */
(function () {
  if (!window.PHYS || PHYS.__mz) return; PHYS.__mz = 1;
  const css = `
html #ph-ov{background:rgba(46,16,101,.55);backdrop-filter:blur(3px)}
#ph-ov .ph{background:#F4F0FC;color:#1E1533;border-radius:18px;box-shadow:0 10px 40px rgba(46,16,101,.45);font-family:'Cairo','IBM Plex Sans Arabic',system-ui,sans-serif}
#ph-ov .ph-top{background:#fff;border-bottom:0;box-shadow:inset 0 -2px 0 #3B1378;padding:8px 14px;position:relative}
#ph-ov .ph-logo{width:46px;height:46px;object-fit:contain;flex:none;margin-left:2px}
#ph-ov .ph-title{font-family:'El Messiri','Alexandria','Cairo',sans-serif;color:#2E1065;font-size:20px}
#ph-ov .ph-title small{color:#A16207;font-family:'Cairo',sans-serif;font-weight:600}
#ph-ov .ph-top button{background:#EDE3FF;color:#4C1D95;border:1px solid #D9C8FF;border-radius:999px}
#ph-ov .ph-top button.x{background:#3B1378;color:#fff;border-color:#3B1378}
#ph-ov .ph-tabs{background:linear-gradient(135deg,#2E1065 0%,#5B21B6 70%,#7C3AED 100%);box-shadow:0 3px 0 #F5A623;padding:8px 12px;margin-bottom:3px}
#ph-ov .ph-tabs button{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);color:#fff;font-family:'El Messiri','Cairo',sans-serif;font-size:14px}
#ph-ov .ph-tabs button.on{background:linear-gradient(#FFD27A,#F5A623);border-color:#F5A623;color:#2E1065;font-weight:800}
#ph-ov .ph-view{background:radial-gradient(ellipse at 50% 28%,#4A1D96 0%,#2E1065 48%,#1A0840 100%);overflow:hidden}
#ph-ov .ph-view::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.025) 0 1px,transparent 1px 120px),repeating-linear-gradient(0deg,rgba(255,255,255,.02) 0 1px,transparent 1px 120px);pointer-events:none}
#ph-ov .ph-wall{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:0;pointer-events:none}
#ph-ov .ph-wall img{display:block;width:min(38vw,360px);height:auto;max-height:60%;object-fit:contain;opacity:.10;filter:brightness(0) invert(1)}
#ph-ov .ph-view .dahr-wm{display:none}
#ph-ov .ph-view canvas{z-index:1}
#ph-ov .ph-cap{z-index:2}
#ph-ov .ph-cap{background:#fff;border:1px solid #E4D9F2;border-right:5px solid #6D28D9;color:#1E1533;box-shadow:0 4px 14px rgba(46,16,101,.25);font-weight:600}
#ph-ov .ph-cap b{color:#BE185D}
#ph-ov .ph-panel{background:#fff;border-right:1px solid #E4D9F2}
#ph-ov .ph-btn{background:#EDE3FF;color:#4C1D95;border:1px solid #D9C8FF;font-family:'Cairo',sans-serif}
#ph-ov .ph-btn.on{background:#6D28D9;border-color:#6D28D9;color:#fff}
#ph-ov .ph-btn.go{background:#047857;border-color:#047857;color:#fff}
#ph-ov .ph-btn.warn{background:#BE185D;border-color:#BE185D;color:#fff}
#ph-ov .ph-btn.gold{background:linear-gradient(#FFD27A,#F5A623);border-color:#F5A623;color:#2E1065}
#ph-ov .ph-sl,#ph-ov .ph-sel{background:#FBF8FF;border:1px solid #E4D9F2;color:#2E1065}
#ph-ov .ph-sl div{color:#2E1065;font-weight:700}
#ph-ov .ph-sl b{color:#A16207}
#ph-ov .ph-sl input{accent-color:#6D28D9}
#ph-ov .ph-sel select{background:#fff;color:#2E1065;border:1px solid #D9C8FF}
#ph-ov .ph-m{background:#FFFBEE;border:1px solid #EBD9A8;border-right:4px solid #F5A623}
#ph-ov .ph-m span{color:#A16207;font-weight:700}
#ph-ov .ph-m b{color:#3B0F7A;font-family:'Cambria Math','Noto Sans Math','Courier New',monospace}
#ph-ov .ph-m.wide b{font-family:'Cairo',sans-serif;font-size:15px;line-height:1.6;direction:rtl}
#ph-ov .ph-graph{background:#1E0B45;border:2px solid #3B1378}
#ph-ov .ph-note{background:#FFFBEE;border:1px solid #EBD9A8;color:#3B0F7A}
#ph-ov .ph-note b{color:#BE185D}
`;
  const st = document.createElement('style'); st.id = 'ph-mz'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  const open0 = PHYS.open;
  PHYS.open = function (n, p) {
    const r = open0.apply(this, arguments);
    const ov = document.getElementById('ph-ov'); if (!ov) return r;
    const v = ov.querySelector('.ph-view'), wm = v && v.querySelector('.dahr-wm img'), src = wm ? wm.src : '';
    if (v && src && !v.querySelector('.ph-wall')) { const w = document.createElement('div'); w.className = 'ph-wall'; w.innerHTML = '<img alt="" src="' + src + '">'; v.insertBefore(w, v.firstChild); }
    const t = ov.querySelector('.ph-top'); if (t && src && !t.querySelector('.ph-logo')) { const i = document.createElement('img'); i.className = 'ph-logo'; i.src = src; t.insertBefore(i, t.firstChild); }
    return r;
  };
})();
/* PHYS_KIT: shared lab instruments (analog meters + circuit symbols). Use from any sim: PHYS.H.dial(...) etc. */
(function () {
  if (!window.PHYS || PHYS.H.dial) return; const H = PHYS.H;
  // Analog meter with numbered scale and a needle that deflects with the value.
  // o: {type:'A'|'V'|'G'|'mA'|'µA'..., max, min (default 0; pass center:true for zero-centre galvanometer),
  //     unit (text under the letter), label (caption under the meter), digits (decimals of numbers), color}
  H.dial = function (g, cx, cy, r, val, o) {
    o = o || {}; const max = o.max || 1, min = o.center ? -max : (o.min || 0), col = o.color || (o.type === 'V' ? '#1D4ED8' : o.type === 'G' ? '#047857' : '#B91C1C');
    const a0 = Math.PI * 1.17, a1 = Math.PI * 1.83, cl = Math.max(min - (max - min) * .04, Math.min(max + (max - min) * .04, val)), A = v => a0 + (v - min) / (max - min) * (a1 - a0);
    g.save();
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 10; g.fillStyle = '#FFFDF5'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.shadowBlur = 0;
    g.lineWidth = Math.max(2.5, r * .09); g.strokeStyle = '#E9B04A'; g.stroke(); g.lineWidth = 1; g.strokeStyle = '#7C5A12'; g.beginPath(); g.arc(cx, cy, r + g.lineWidth, 0, 7); g.stroke();
    const py = cy + r * .5, R1 = r * 1.08, n = o.ticks || 4;
    g.strokeStyle = '#1F2937'; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, py, R1, a0, a1); g.stroke();
    for (let i = 0; i <= n * 5; i++) { const v = min + (max - min) * i / (n * 5), a = A(v), big = i % 5 === 0, l = big ? r * .13 : r * .07; g.lineWidth = big ? 1.6 : .8; g.beginPath(); g.moveTo(cx + Math.cos(a) * R1, py + Math.sin(a) * R1); g.lineTo(cx + Math.cos(a) * (R1 - l), py + Math.sin(a) * (R1 - l)); g.stroke();
      if (big) { const d = o.digits != null ? o.digits : (max < 1 ? 2 : max < 10 ? 1 : 0); g.font = '700 ' + Math.max(7, r * .145) + 'px Cairo,system-ui,sans-serif'; g.fillStyle = '#111827'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((+v.toFixed(d)).toString(), cx + Math.cos(a) * (R1 - l - r * .13), py + Math.sin(a) * (R1 - l - r * .13)); } }
    g.font = '900 ' + r * .3 + 'px Cairo,system-ui,sans-serif'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.type || 'A', cx, cy + r * .08);
    const a = A(cl); g.strokeStyle = '#DC2626'; g.lineWidth = Math.max(1.6, r * .045); g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, py); g.lineTo(cx + Math.cos(a) * (R1 - r * .05), py + Math.sin(a) * (R1 - r * .05)); g.stroke();
    g.fillStyle = '#374151'; g.beginPath(); g.arc(cx, py, r * .09, 0, 7); g.fill();
    
    if (o.unit) { g.font = '700 ' + Math.max(7, r * .15) + 'px Cairo,system-ui,sans-serif'; g.fillStyle = '#6B7280'; g.fillText(o.unit, cx, cy + r * .82); }
    g.restore();
    if (o.label) H.text(g, o.label, cx, cy + r + 13, { s: 11, c: o.lc || '#FDE68A' });
  };
  // filament lamp; b = brightness 0..1
  H.lamp = function (g, cx, cy, r, b) { b = Math.max(0, Math.min(1, b || 0)); g.save(); if (b > .02) { const q = g.createRadialGradient(cx, cy, r * .2, cx, cy, r * (1.6 + 2.2 * b)); q.addColorStop(0, 'rgba(255,236,150,' + (.35 + .6 * b) + ')'); q.addColorStop(1, 'rgba(255,236,150,0)'); g.fillStyle = q; g.beginPath(); g.arc(cx, cy, r * (1.6 + 2.2 * b), 0, 7); g.fill(); }
    g.fillStyle = b > .02 ? 'rgba(255,' + Math.round(225 + 25 * b) + ',' + Math.round(120 + 90 * b) + ',' + (.5 + .5 * b) + ')' : 'rgba(210,220,255,.16)'; g.strokeStyle = '#E5E7EB'; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = b > .02 ? '#B45309' : '#9CA3AF'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(cx - r * .6, cy + r * .6); g.lineTo(cx + r * .6, cy - r * .6); g.moveTo(cx - r * .6, cy - r * .6); g.lineTo(cx + r * .6, cy + r * .6); g.stroke(); g.restore(); };
  // zig-zag resistor between two points on a horizontal or vertical wire
  H.resistor = function (g, x1, y1, x2, y2, c) { const n = 6, dx = (x2 - x1) / (n * 2), dy = (y2 - y1) / (n * 2), L = Math.hypot(x2 - x1, y2 - y1), px = -(y2 - y1) / L * 7, pz = (x2 - x1) / L * 7; g.save(); g.strokeStyle = c || '#FDE68A'; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x1, y1); for (let i = 0; i < n * 2; i++) { const s = i % 2 ? -1 : 1; g.lineTo(x1 + dx * (i + .5) + px * s, y1 + dy * (i + .5) + pz * s); } g.lineTo(x2, y2); g.stroke(); g.restore(); };
  // inductor (row of loops) between two points; core=true draws a soft-iron core bar inside (cf = 0..1 inserted fraction)
  H.coil = function (g, x1, y1, x2, y2, c, core, cf) { const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), n = Math.max(4, Math.round(L / 14)), w = L / n; g.save(); g.translate(x1, y1); g.rotate(a);
    if (core) { const f = cf == null ? 1 : cf; g.fillStyle = '#9CA3AF'; g.strokeStyle = '#4B5563'; g.lineWidth = 1; H.rr(g, -L * (1 - f) - 6, -5, L + 12, 10, 3); g.fill(); g.stroke(); }
    g.strokeStyle = c || '#F59E0B'; g.lineWidth = 2.6; g.beginPath(); for (let i = 0; i < n; i++) g.arc(w * (i + .5), 0, w / 2, Math.PI, 0); g.stroke(); g.restore(); };
  // capacitor symbol across a gap centred at (cx,cy); horiz=true when the wire is horizontal
  H.capSym = function (g, cx, cy, horiz, c) { g.save(); g.strokeStyle = c || '#93C5FD'; g.lineWidth = 3.4; g.beginPath(); if (horiz) { g.moveTo(cx - 5, cy - 14); g.lineTo(cx - 5, cy + 14); g.moveTo(cx + 5, cy - 14); g.lineTo(cx + 5, cy + 14); } else { g.moveTo(cx - 14, cy - 5); g.lineTo(cx + 14, cy - 5); g.moveTo(cx - 14, cy + 5); g.lineTo(cx + 14, cy + 5); } g.stroke(); g.restore(); };
  // AC source (circle with sine) / DC battery (long + short plate)
  H.acSrc = function (g, cx, cy, r, c) { g.save(); g.fillStyle = '#1E0B45'; g.strokeStyle = c || '#F0ABFC'; g.lineWidth = 2.4; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke(); g.beginPath(); for (let i = 0; i <= 20; i++) { const x = cx - r * .6 + r * 1.2 * i / 20, y = cy - Math.sin(i / 20 * 2 * Math.PI) * r * .38; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); };
  H.battery = function (g, cx, cy, horiz, c) { g.save(); g.strokeStyle = c || '#FCA5A5'; g.lineCap = 'butt'; if (horiz) { g.lineWidth = 2.2; g.beginPath(); g.moveTo(cx - 4, cy - 15); g.lineTo(cx - 4, cy + 15); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(cx + 4, cy - 8); g.lineTo(cx + 4, cy + 8); g.stroke(); } else { g.lineWidth = 2.2; g.beginPath(); g.moveTo(cx - 15, cy - 4); g.lineTo(cx + 15, cy - 4); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 8, cy + 4); g.lineTo(cx + 8, cy + 4); g.stroke(); } g.restore(); };
})();
/* PHYS_TOUCH: direct touch on parts of the experiment. In create(): const T = PHYS.H.touch(api);
   every frame: T.begin(); ... T.zone(g,'sw', x,y,w,h, {tap(){...}, drag(dx,dy,x,y){...}, hint:true, round:true}); (coordinates in the CURRENT canvas transform, so call it where you draw the part)
   tap = finger/mouse press+release without moving; drag = called while the finger moves (dx,dy and x,y in the same local coordinates). hint draws a soft pulsing ring + 👆 so the student knows it can be touched. */
(function () {
  if (!window.PHYS || PHYS.H.touch) return; const H = PHYS.H;
  H.touch = function (api) {
    const cv = api.canvas; if (cv.__touch) { cv.__touch.zones = []; return cv.__touch; }
    const T = { zones: [], act: null, t0: performance.now() };
    const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const find = (x, y) => { for (let i = T.zones.length - 1; i >= 0; i--) { const z = T.zones[i], p = z.inv.transformPoint(new DOMPoint(x * z.d, y * z.d)); if (p.x >= z.x - 6 && p.x <= z.x + z.w + 6 && p.y >= z.y - 6 && p.y <= z.y + z.h + 6) return [z, p]; } return null; };
    T.begin = () => { T.zones = []; };
    T.zone = (g, id, x, y, w, h, o) => {
      o = o || {}; const m = g.getTransform(), d = cv.width / Math.max(1, cv.getBoundingClientRect().width);
      T.zones.push({ id, x, y, w, h, o, inv: m.inverse(), d });
      if (o.hint !== false && !(T.act && T.act.id === id)) { const k = (performance.now() - T.t0) / 1000, a = .35 + .3 * Math.sin(k * 3.2); g.save(); g.strokeStyle = 'rgba(253,224,71,' + a + ')'; g.lineWidth = 2; g.setLineDash([5, 4]);
        if (o.round) { g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w / 2 + 4, h / 2 + 4, 0, 0, 7); g.stroke(); } else { H.rr(g, x - 4, y - 4, w + 8, h + 8, 8); g.stroke(); }
        g.setLineDash([]); if (o.icon !== false) { g.font = '15px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.globalAlpha = .55 + a * .6; g.fillText(o.drag ? '✋' : '👆', x + w + 2, y + h + 4); } g.restore(); }
    };
    cv.addEventListener('pointerdown', e => { const [x, y] = pt(e), f = find(x, y); if (!f) return; const [z, p] = f; T.act = { id: z.id, z, lx: p.x, ly: p.y, moved: 0, pid: e.pointerId }; try { cv.setPointerCapture(e.pointerId); } catch (_) { } e.preventDefault(); e.stopImmediatePropagation(); }, true);
    cv.addEventListener('pointermove', e => { const [x, y] = pt(e); if (!T.act) { const f = find(x, y); cv.style.cursor = f ? (f[0].o.drag ? 'grab' : 'pointer') : cv.style.cursor === 'pointer' || cv.style.cursor === 'grab' ? '' : cv.style.cursor; return; }
      const z = T.zones.find(q => q.id === T.act.id) || T.act.z, p = z.inv.transformPoint(new DOMPoint(x * z.d, y * z.d)), dx = p.x - T.act.lx, dy = p.y - T.act.ly; T.act.moved += Math.abs(dx) + Math.abs(dy); T.act.lx = p.x; T.act.ly = p.y; if (z.o.drag) z.o.drag(dx, dy, p.x, p.y); e.preventDefault(); e.stopImmediatePropagation(); }, true);
    const up = e => { if (!T.act) return; const a = T.act; T.act = null; const z = T.zones.find(q => q.id === a.id) || a.z; if (a.moved < 8 && z.o.tap) z.o.tap(); else if (z.o.drop) z.o.drop(); e.stopImmediatePropagation(); };
    cv.addEventListener('pointerup', up, true); cv.addEventListener('pointercancel', up, true); cv.style.touchAction = 'none';
    cv.__touch = T; return T;
  };
})();

