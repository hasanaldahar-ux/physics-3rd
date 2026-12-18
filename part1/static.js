// الفصل الأول: الكهربائية الساكنة — محاكيات المختبر (تُسجَّل في إطار PHYS من phys.js).
// النموذج: كل موصل مجموعة أيونات موجبة ثابتة وإلكترونات حرة تتحرك داخله بقوى كولوم الحقيقية (تنافر/تجاذب ∝ 1/r²)
// من بقية الشحنات ومن الأجسام المشحونة القريبة؛ فيظهر الحث وتوزّع الشحنة على السطح من النموذج نفسه لا من رسم جاهز.
// التأريض: يتصل الموصل بالأرض فتنساب الإلكترونات منه أو إليه حتى يصير جهده صفراً.
// العوازل (الساق، الحرير، الصوف): شحنتها ثابتة في مكانها لا تنتقل داخلها.
// الأنماط: rub الدلك · forces التجاذب والتنافر · contact التماس · induct الحث · scope الكشاف · cond الموصلات والعوازل · coulomb قانون كولوم · field المجال
(function () {
  if (!window.PHYS) return; const H = PHYS.H;
  const K = 5200, SOFT = 6, NUM = ['①', '②', '③', '④', '⑤'];
  const C = { pos: '#FB7185', neg: '#60A5FA', gold: '#F5C542', ink: '#F4F0FC', dim: '#C4B5FD', glass: 'rgba(186,230,253,.35)', metal: '#CBD5E1' };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- conductor engine: الموصل سطح متساوي الجهد ----------
  // الموصل نقاط (مواقع) شحنتها q_i تُحسب بحل معادلات الجهد: Σ P_ij q_j + φ_خارجي(i) = V (ثابت على الموصل كله)
  // مع Σ q_i = Q (الشحنة الكلية بوحدة شحنة الإلكترون)، أو V = 0 عند التأريض. فالحث وتوزّع الشحنة على السطح ناتجان من الحل.
  function Body(shapes, step) {
    const b = { shapes, ions: [], Q: 0, q: [], gq: 0 };
    const st = step || 15;
    shapes.forEach(s => {
      const x0 = s.t === 'c' ? s.x - s.r : s.x, y0 = s.t === 'c' ? s.y - s.r : s.y, x1 = s.t === 'c' ? s.x + s.r : s.x + s.w, y1 = s.t === 'c' ? s.y + s.r : s.y + s.h;
      for (let y = y0 + st / 2; y < y1; y += st) for (let x = x0 + st / 2; x < x1; x += st) if (inShape(s, x, y, 2) && !b.ions.some(i => Math.hypot(i.x - x, i.y - y) < st * .7)) b.ions.push({ x, y });
    });
    const n = b.ions.length, a = st * .55; b.q = new Array(n).fill(0);
    b.P = b.ions.map(i => b.ions.map(j => 1 / Math.sqrt((i.x - j.x) ** 2 + (i.y - j.y) ** 2 + a * a)));
    return b;
  }
  function inShape(s, x, y, m = 0) { return s.t === 'c' ? Math.hypot(x - s.x, y - s.y) <= s.r - m : x >= s.x + m && x <= s.x + s.w - m && y >= s.y + m && y <= s.y + s.h - m; }
  function phiExt(x, y, ext) { let v = 0; ext.forEach(c => v += c.q / Math.sqrt((c.x - x) ** 2 + (c.y - y) ** 2 + 36)); return v; }
  function gauss(A, r) { const n = r.length; for (let i = 0; i < n; i++) { let m = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k; [A[i], A[m]] = [A[m], A[i]]; [r[i], r[m]] = [r[m], r[i]];
      for (let k = i + 1; k < n; k++) { const f = A[k][i] / A[i][i]; if (!f) continue; for (let j = i; j < n; j++) A[k][j] -= f * A[i][j]; r[k] -= f * r[i]; } }
    const x = new Array(n); for (let i = n - 1; i >= 0; i--) { let t = r[i]; for (let j = i + 1; j < n; j++) t -= A[i][j] * x[j]; x[i] = t / A[i][i]; } return x; }
  // grounded=true: V = 0 (الشحنة الكلية حرة)؛ وإلا Σq = Q
  function solve(b, ext, grounded) {
    const n = b.ions.length, fe = b.ions.map(i => phiExt(i.x, i.y, ext));
    if (grounded) return gauss(b.P.map(r => r.slice()), fe.map(v => -v));
    const A = b.P.map(r => r.concat([-1])); A.push(new Array(n).fill(1).concat([0]));
    return gauss(A, fe.map(v => -v).concat([b.Q])).slice(0, n);
  }
  function relax(bodies, ext, dt) { bodies.forEach(b => { const t = solve(b, ext, false), k = Math.min(1, dt * 7); b.q = b.q.map((v, i) => v + (t[i] - v) * k); b.gq = solve(b, ext, true).reduce((a, v) => a + v, 0); }); }
  const net = b => b.Q;
  // خطوة تأريض: إلكترون واحد يصعد من الأرض أو ينزل إليها حتى تبلغ الشحنة قيمة الجهد الصفري. يرجع 'up' أو 'down' أو null
  function groundStep(b) { const t = Math.round(b.gq); if (b.Q > t) { b.Q--; return 'up'; } if (b.Q < t) { b.Q++; return 'down'; } return null; }
  function drawNet(g, b) { b.ions.forEach((i, k) => { const q = b.q[k]; if (Math.abs(q) > .2) sign(g, i.x, i.y, q, Math.min(1, .35 + Math.abs(q))); }); }
  function sign(g, x, y, q, a) {
    g.save(); g.globalAlpha = a; g.fillStyle = q > 0 ? C.pos : C.neg; g.beginPath(); g.arc(x, y, 6.2, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x - 3.4, y); g.lineTo(x + 3.4, y); if (q > 0) { g.moveTo(x, y - 3.4); g.lineTo(x, y + 3.4); } g.stroke(); g.restore();
  }
  function shapePath(g, b) { g.beginPath(); b.shapes.forEach(s => { if (s.t === 'c') { g.moveTo(s.x + s.r, s.y); g.arc(s.x, s.y, s.r, 0, 7); } else g.rect(s.x, s.y, s.w, s.h); }); }
  function drawMetal(g, b) {
    g.save(); shapePath(g, b); const gr = g.createLinearGradient(0, b.shapes[0].y - 60, 0, b.shapes[0].y + 60); gr.addColorStop(0, '#E2E8F0'); gr.addColorStop(1, '#94A3B8');
    g.fillStyle = gr; g.globalAlpha = .9; g.fill(); g.globalAlpha = 1; g.strokeStyle = '#F8FAFC'; g.lineWidth = 1.4; g.stroke(); g.restore();
  }
  // insulating rod with fixed surface charges. o: {x,y,len,ang,kind:'glass'|'rubber'|'plastic'|'metal'|'wood', q:[{u,q}]} u = 0..1 along the rod
  function rodCharges(r) { const ca = Math.cos(r.ang), sa = Math.sin(r.ang); return r.q.map(c => ({ x: r.x + ca * r.len * c.u, y: r.y + sa * r.len * c.u + (c.v || 0), q: c.q })); }
  function drawRod(g, r, label) {
    const ca = Math.cos(r.ang), sa = Math.sin(r.ang), col = { glass: 'rgba(186,230,253,.55)', rubber: '#3F3F46', plastic: '#F59E0B', metal: '#CBD5E1', wood: '#A16207' }[r.kind] || '#999';
    g.save(); g.translate(r.x, r.y); g.rotate(r.ang); g.fillStyle = col; g.strokeStyle = r.kind === 'glass' ? '#E0F2FE' : 'rgba(255,255,255,.5)'; g.lineWidth = 1.5;
    H.rr(g, 0, -11, r.len, 22, 11); g.fill(); g.stroke(); if (r.kind === 'glass') { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(8, -7, r.len - 20, 3); }
    g.restore(); rodCharges(r).forEach(c => sign(g, c.x, c.y, c.q, 1));
    if (label) H.text(g, label, r.x + ca * r.len * .5, r.y + sa * r.len * .5 - 24, { s: 13, c: C.gold });
  }
  function hand(g, x, y) { g.save(); g.font = '34px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('☝️', x, y); g.restore(); }
  function groundSym(g, x, y) { g.save(); g.strokeStyle = '#A7F3D0'; g.lineWidth = 2.4; g.beginPath(); for (let i = 0; i < 3; i++) { const w = 22 - i * 7; g.moveTo(x - w, y + i * 6); g.lineTo(x + w, y + i * 6); } g.stroke(); g.restore(); H.text(g, 'الأرض', x, y + 28, { s: 12, c: '#A7F3D0' }); }
  function stand(g, x, y, h) { g.save(); g.fillStyle = '#7C2D12'; g.fillRect(x - 5, y, 10, h); g.fillStyle = '#451A03'; H.rr(g, x - 40, y + h, 80, 12, 4); g.fill(); g.restore(); H.text(g, 'حامل عازل', x + 52, y + h - 4, { s: 11, c: C.dim, a: 'left' }); }
  function steps(g, list, cur, x, y) { list.forEach((t, i) => { const on = i === cur, done = i < cur; g.save(); g.globalAlpha = on ? 1 : done ? .75 : .45; H.text(g, (done ? '✔ ' : NUM[i] + ' ') + t, x, y + i * 22, { s: 13.5, a: 'right', c: on ? C.gold : C.ink, w: on ? 800 : 600 }); g.restore(); }); }
  // gold «الجواب الوزاري» button when the preset carries the book answer
  function answer(api, ui, html) {
    if (!html) return; const b = ui.button(null, '📜 الجواب الوزاري', 'gold wide', () => { let d = api.view.querySelector('.fl-ans'); if (d) { d.remove(); return; }
      d = document.createElement('div'); d.className = 'fl-ans'; d.style.cssText = 'position:absolute;top:8px;right:8px;z-index:5;width:min(600px,74%);max-height:74%;overflow:auto;background:rgba(255,251,235,.985);color:#1f2937;border:3px solid #eab308;border-radius:14px;padding:10px 14px;font:600 15px/1.9 Cairo,sans-serif;direction:rtl;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer';
      d.innerHTML = '<div style="font-weight:900;color:#92400e;border-bottom:2px solid #fde68a;margin-bottom:4px">📜 الجواب الوزاري<span style="float:left;font-size:12px">✕ اضغط للإغلاق</span></div>' + html; d.onclick = () => d.remove(); api.view.appendChild(d); });
    b.parentNode.insertBefore(b, b.parentNode.firstChild);
  }
  function rowBtns(ui, list) { const r = ui.row(); return list.map(([t, cls, f]) => ui.button(r, t, cls, f)); }

  // ======================= 1) الشحن بالدلك
  function rub(api, ui, pre) {
    const PAIRS = { glass: { rod: 'glass', rodN: 'ساق زجاج', cloth: 'الحرير', clothC: '#F9A8D4', rodSign: 1 }, rubber: { rod: 'rubber', rodN: 'ساق مطاط (أبونايت)', cloth: 'الصوف (الفرو)', clothC: '#E7D7B6', rodSign: -1 }, plastic: { rod: 'plastic', rodN: 'مسطرة بلاستيك', cloth: 'الصوف', clothC: '#E7D7B6', rodSign: -1 } };
    const S = { pair: pre.pair || 'glass', n: 0, cloth: 0, dir: 1, auto: 0, papers: [], near: false, t: 0 };
    const reset = () => { S.n = 0; S.cloth = 0; S.rq = []; S.cq = []; S.papers = Array.from({ length: 14 }, (_, i) => ({ x: 470 + (i % 7) * 34 + Math.random() * 10, y: 520 - Math.floor(i / 7) * 14, vx: 0, vy: 0, a: Math.random() * 3 })); S.near = false; };
    reset();
    ui.select('الجسمان المتدالكان', [['glass', 'ساق زجاج + حرير'], ['rubber', 'ساق مطاط + صوف'], ['plastic', 'مسطرة بلاستيك + صوف']], S.pair, v => { S.pair = v; reset(); });
    rowBtns(ui, [['🧽 ادلك الساق', 'go', () => S.auto = 1.6], ['📄 قرّب من الورق', '', () => { S.near = !S.near; }]]);
    const M = ui.meters([['r', 'شحنة الساق (e)'], ['c', 'شحنة القماش (e)'], ['sum', 'المجموع (حفظ الشحنة)', true]]);
    ui.note('<b>الذي ينتقل هو الإلكترونات فقط</b>؛ البروتونات مرتبطة بالنواة. الجسم الذي يفقد إلكترونات يصبح <b>موجباً</b>، والذي يكتسبها <b>سالباً</b> بالمقدار نفسه.');
    answer(api, ui, pre.ans);
    const T = H.touch(api);
    function transfer() {
      if (S.n >= 10) return; const P = PAIRS[S.pair]; S.n++;
      const u = .25 + Math.random() * .7, v = (Math.random() - .5) * 10;
      (S.rq).push({ u, v, q: P.rodSign }); S.cq.push({ k: Math.random(), q: -P.rodSign });
      S.flash = { u, t: .5, toRod: P.rodSign < 0 };
    }
    return {
      step(dt) {
        S.t += dt; if (S.auto > 0) { S.auto -= dt; S.cloth += S.dir * dt * 3.2; if (S.cloth > 1 || S.cloth < 0) { S.dir *= -1; S.cloth = clamp(S.cloth, 0, 1); transfer(); } }
        if (S.flash) S.flash.t -= dt;
        const rod = this.rod; if (!rod) return; const rc = rodCharges(rod), q = rc.reduce((a, c) => a + c.q, 0);
        S.papers.forEach(p => { let fx = 0, fy = 0; if (S.near && q) rc.forEach(c => { const dx = c.x - p.x, dy = c.y - p.y, r = Math.hypot(dx, dy) + 20; const f = 2.6e5 / (r * r * r) * Math.abs(c.q); fx += f * dx / r; fy += f * dy / r; }); fy += p.y < 520 ? 160 : 0; p.vx = (p.vx + fx * dt) * .9; p.vy = (p.vy + fy * dt) * .9; p.x += p.vx * dt; p.y += p.vy * dt; if (p.y > 520) { p.y = 520; p.vy = 0; } p.a += p.vx * dt * .02;
          const top = rod.y + 14; if (p.y < top) { p.y = top; p.vy = 0; } });
      },
      draw(g, w, h) {
        T.begin(); const P = PAIRS[S.pair], near = S.near;
        const rod = this.rod = { x: near ? 470 : 150, y: near ? 380 : 230, len: 300, ang: 0, kind: P.rod, q: S.rq };
        drawRod(g, rod, P.rodN);
        if (!near) { // cloth over the rod
          const cx = 170 + S.cloth * 220; g.save(); g.fillStyle = P.clothC; g.globalAlpha = .92; H.rr(g, cx, 205, 70, 50, 12); g.fill(); g.restore();
          S.cq.forEach((c, i) => sign(g, cx + 10 + (i % 5) * 12, 215 + Math.floor(i / 5) * 14 + 8, c.q, 1)); H.text(g, P.cloth, cx + 35, 272, { s: 13, c: C.gold });
          T.zone(g, 'cloth', cx, 205, 70, 50, { drag: dx => { const o = S.cloth; S.cloth = clamp(S.cloth + dx / 220, 0, 1); if ((o < .98 && S.cloth >= .98) || (o > .02 && S.cloth <= .02)) transfer(); } });
          if (S.flash && S.flash.t > 0) { const x = 150 + S.flash.u * 300, k = 1 - S.flash.t / .5, y = S.flash.toRod ? 245 - k * 10 : 230 + k * 10; sign(g, x, y, -1, .9); H.arrow(g, x, S.flash.toRod ? 262 : 222, x, S.flash.toRod ? 246 : 238, C.neg, 2, 6); }
        }
        // papers
        S.papers.forEach(p => { g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = '#FEF3C7'; g.fillRect(-7, -4, 14, 8); g.restore(); });
        g.save(); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(430, 526, 300, 6); g.restore(); H.text(g, 'قصاصات ورق', 580, 548, { s: 12, c: C.dim });
        const qr = S.rq.reduce((a, c) => a + c.q, 0), qc = S.cq.reduce((a, c) => a + c.q, 0);
        M.r.textContent = (qr > 0 ? '+' : '') + qr; M.c.textContent = (qc > 0 ? '+' : '') + qc; M.sum.textContent = (qr + qc) + ' (لا تفنى ولا تُستحدث)';
        let cap;
        if (!S.n) cap = `اسحب <b>${P.cloth}</b> على <b>${P.rodN}</b> بإصبعك أو اضغط «ادلك الساق». قبل الدلك كلاهما <b>متعادل</b>.`;
        else if (!near) cap = `انتقلت <b>${S.n}</b> إلكترونات من ${P.rodSign > 0 ? P.rodN + ' إلى ' + P.cloth : P.cloth + ' إلى ' + P.rodN}: ${P.rodN} صار <b>${P.rodSign > 0 ? 'موجباً' : 'سالباً'}</b> و${P.cloth} <b>${P.rodSign > 0 ? 'سالباً' : 'موجباً'}</b> بالمقدار نفسه.`;
        else cap = qr ? `الساق المشحون <b>يجذب</b> قصاصات الورق المتعادلة: يحثّ فيها شحنة مخالفة في الجهة القريبة فتغلب قوة التجاذب على التنافر مع الجهة البعيدة.` : 'الساق غير مشحون فلا يجذب الورق. ادلكه أولاً.';
        api.cap(cap);
      },
    };
  }

  // ======================= 2) التجاذب والتنافر
  function forces(api, ui, pre) {
    const S = { a: pre.a || 'glass', b: pre.b || 'rubber', th: 0, w: 0, d: 1 };
    const KIND = { glass: ['ساق زجاج مدلوك بالحرير', 1, 'glass'], rubber: ['ساق مطاط مدلوك بالصوف', -1, 'rubber'], neutral: ['ساق غير مدلوك (متعادل)', 0, 'plastic'] };
    ui.select('الساق المعلّق', [['glass', 'زجاج (+)'], ['rubber', 'مطاط (−)']], S.a, v => { S.a = v; });
    ui.select('الساق المقرّب', [['glass', 'زجاج (+)'], ['rubber', 'مطاط (−)'], ['neutral', 'غير مشحون']], S.b, v => { S.b = v; });
    const sl = ui.slider('بُعد الساق المقرّب', 0.2, 1, 0.01, S.d, v => Math.round(v * 100) + '%', v => S.d = v);
    const M = ui.meters([['f', 'القوة'], ['r', 'الدوران']]);
    ui.note('<b>الشحنات المتشابهة تتنافر والشحنات المختلفة تتجاذب.</b> وكلما قلّت المسافة زادت القوة.');
    answer(api, ui, pre.ans);
    const T = H.touch(api);
    return {
      step(dt) { const qa = KIND[S.a][1], qb = KIND[S.b][1], r = 60 + S.d * 220, F = qb ? -qa * qb * 9e4 / (r * r) : 0; S.F = F; S.w = (S.w + (F * 0.02 - S.th * 4) * dt) * .97; S.th = clamp(S.th + S.w * dt, -.9, .9); },
      draw(g, w, h) {
        T.begin(); const px = 330, py = 120;
        g.save(); g.strokeStyle = '#E5E7EB'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px, 40); g.lineTo(px, py); g.stroke(); g.fillStyle = '#9CA3AF'; g.fillRect(px - 80, 30, 160, 10); g.restore();
        H.text(g, 'خيط حريري', px + 10, 80, { s: 11, c: C.dim, a: 'left' });
        const qa = KIND[S.a][1], qb = KIND[S.b][1];
        const ra = { x: px, y: py, len: 260, ang: S.th, kind: KIND[S.a][2], q: [.6, .7, .8, .9, .97].map(u => ({ u, q: qa })) };
        g.save(); g.translate(px, py); g.rotate(S.th); g.translate(-px, -py); g.restore();
        // hanging rod pivots at its middle: draw from px-130
        const ra2 = { x: px - Math.cos(S.th) * 130, y: py - Math.sin(S.th) * 130, len: 260, ang: S.th, kind: ra.kind, q: [.7, .78, .86, .94].map(u => ({ u, q: qa })) };
        drawRod(g, ra2, KIND[S.a][0]);
        const tipx = ra2.x + Math.cos(S.th) * 260, tipy = ra2.y + Math.sin(S.th) * 260;
        const bx = tipx + 40 + S.d * 220, by = py + 70;
        const rb = { x: bx, y: by, len: 230, ang: -0.35, kind: KIND[S.b][2], q: qb ? [.02, .1, .18, .26].map(u => ({ u, q: qb })) : [] };
        drawRod(g, rb, KIND[S.b][0]);
        T.zone(g, 'b', bx, by - 60, 200, 60, { drag: dx => sl.set(clamp(S.d + dx / 220, .2, 1)) });
        if (Math.abs(S.F) > .5) { const s = S.F > 0 ? -1 : 1; H.arrow(g, tipx, tipy + 30, tipx + s * 50, tipy + 30, S.F > 0 ? C.pos : '#4ADE80', 3, 9); }
        M.f.textContent = !qb ? '0' : S.F > 0 ? 'تنافر' : 'تجاذب'; M.r.textContent = Math.abs(S.th) < .02 ? '—' : S.th > 0 ? 'نحو الأسفل' : 'نحو الأعلى';
        api.cap(!qb ? 'الساق المقرّب <b>غير مشحون</b> بالدلك، فلا تنافر بينهما (قد يحدث تجاذب ضعيف بالحث فقط).' : qa === qb ? `شحنتان <b>متشابهتان</b> (${qa > 0 ? 'موجبة وموجبة' : 'سالبة وسالبة'}) ⇐ <b>تنافر</b>: يبتعد طرف الساق المعلّق.` : 'شحنتان <b>مختلفتان</b> (موجبة وسالبة) ⇐ <b>تجاذب</b>: يقترب طرف الساق المعلّق من الساق الآخر.');
      },
    };
  }

  // ======================= 3) الشحن بالتماس — كرة موصلة معزولة
  function contact(api, ui, pre) {
    const S = { sign: pre.sign === '+' ? 1 : -1, x: 0, touched: 0, all: false, t: 0 };
    let B, rq;
    const reset = () => { B = Body([{ t: 'c', x: 520, y: 260, r: 78 }], 17); rq = [.02, .06, .1, .14, .18, .22, .26, .3].map((u, i) => ({ u, q: S.sign, v: (i % 2 ? 6 : -6) })); S.x = 0; S.touched = 0; S.moved = 0; };
    reset();
    ui.select('شحنة الساق', [['-', 'سالبة (مطاط مدلوك بالصوف)'], ['+', 'موجبة (زجاج مدلوك بالحرير)']], S.sign > 0 ? '+' : '-', v => { S.sign = v === '+' ? 1 : -1; reset(); });
    const sl = ui.slider('موضع الساق', 0, 1, .01, 0, v => v >= .99 ? 'تلامس' : Math.round(v * 100) + '%', v => S.x = v);
    rowBtns(ui, [['👉 لامِس الكرة', 'go', () => sl.set(1)], ['👈 أبعد الساق', '', () => sl.set(0)]]);
    const M = ui.meters([['b', 'شحنة الكرة (e)'], ['r', 'شحنة الساق (e)']]);
    ui.note('عند التلامس <b>تنتقل الإلكترونات</b> بين الساق والموصل، فيُشحن الموصل بشحنة <b>من نوع شحنة الجسم الملامس نفسها</b>.');
    answer(api, ui, pre.ans);
    const T = H.touch(api);
    let rod = null;
    return {
      step(dt) {
        S.t += dt; if (!rod) return; const ext = rodCharges(rod); relax([B], ext, dt);
        const tip = { x: rod.x + rod.len, y: rod.y };
        if (S.x >= .99) { S.tt = (S.tt || 0) + dt; if (S.tt > .12 && rq.length > 4) { S.tt = 0; // one electron crosses at the contact point
            if (S.sign < 0) { rq.sort((a, b) => b.u - a.u); rq.shift(); B.Q--; }
            else { B.Q++; rq.sort((a, b) => b.u - a.u); rq.shift(); }
            S.moved++; } }
      },
      draw(g, w, h) {
        T.begin(); stand(g, 520, 338, 160);
        rod = { x: 60 + S.x * 98 + 18, y: 260, len: 290, ang: 0, kind: S.sign > 0 ? 'glass' : 'rubber', q: rq.map(c => ({ u: 1 - c.u, q: c.q, v: c.v })) };
        drawMetal(g, B); drawNet(g, B); drawRod(g, rod, S.sign > 0 ? 'ساق زجاج (+)' : 'ساق مطاط (−)');
        T.zone(g, 'rod', rod.x, rod.y - 14, rod.len, 28, { drag: dx => sl.set(clamp(S.x + dx / 98, 0, 1)) });
        const q = net(B), qr = rq.reduce((a, c) => a + c.q, 0); M.b.textContent = (q > 0 ? '+' : '') + q; M.r.textContent = (qr > 0 ? '+' : '') + qr;
        let cap;
        if (!S.moved) cap = S.x > .05 ? `الساق يقترب: <b>تتوزع</b> شحنات الكرة (حث مؤقت) لكن شحنتها الكلية ما زالت <b>صفراً</b>. قرّبه حتى يلامس.` : 'كرة موصلة <b>متعادلة</b> على حامل عازل، وساق مشحون. قرّب الساق حتى يلامس الكرة.';
        else if (S.x >= .99) cap = S.sign < 0 ? `تلامس: تنتقل <b>إلكترونات من الساق إلى الكرة</b> (انتقل ${S.moved}).` : `تلامس: تنتقل <b>إلكترونات من الكرة إلى الساق</b> الموجب (انتقل ${S.moved}).`;
        else cap = `بعد الإبعاد بقيت الكرة مشحونة بشحنة <b>${q > 0 ? 'موجبة' : 'سالبة'}</b> — من نوع شحنة الساق نفسها — وتتوزّع على <b>سطحها الخارجي</b>.`;
        api.cap(cap);
      },
    };
  }

  // ======================= 4) الشحن بالحث — موصل (كرة) معزول
  function induct(api, ui, pre) {
    const S = { sign: pre.sign === '+' ? 1 : -1, x: 0, gnd: false, stage: 0, all: false, wrong: false, fly: [] };
    let B;
    const reset = () => { B = Body([{ t: 'c', x: 520, y: 250, r: 80 }], 17); S.x = 0; S.gnd = false; S.stage = 0; S.wrong = false; S.fly = []; S.hadGnd = false; };
    reset();
    ui.select('شحنة الساق المؤثّر', [['-', 'سالبة (مطاط)'], ['+', 'موجبة (زجاج)']], S.sign > 0 ? '+' : '-', v => { S.sign = v === '+' ? 1 : -1; reset(); });
    const sl = ui.slider('قرب الساق (دون تلامس)', 0, 1, .01, 0, v => Math.round(v * 100) + '%', v => S.x = v);
    const [b1, b2] = rowBtns(ui, [['① قرّب الساق', '', () => sl.set(1)], ['② المس بالإصبع (أرض)', '', () => { S.gnd = !S.gnd; if (S.gnd) S.hadGnd = true; }]]);
    rowBtns(ui, [['③ ارفع الإصبع', '', () => S.gnd = false], ['④ أبعد الساق', '', () => sl.set(0)]]);
    const M = ui.meters([['q', 'الشحنة الكلية للموصل (e)'], ['g', 'الاتصال بالأرض']]);
    ui.note('يُشحن الموصل بالحث بشحنة <b>مخالفة</b> لشحنة الجسم المؤثّر. <b>نقطع الاتصال بالأرض أولاً ثم نبعد الساق</b>؛ وإلا عادت الإلكترونات وصار متعادلاً.');
    answer(api, ui, pre.ans);
    const T = H.touch(api);
    let rod = null; const G = { x: 600, y: 190 };
    return {
      step(dt) {
        if (!rod) return; const ext = rodCharges(rod); relax([B], ext, dt);
        S.fly = S.fly.filter(f => (f.t -= dt) > 0);
        if (S.gnd) { S.tt = (S.tt || 0) + dt; if (S.tt > .07) { S.tt = 0; const r = groundStep(B); if (r) S.fly.push({ t: .8, up: r === 'up' }); } }
        const q = net(B); if (!S.gnd && S.x < .05 && S.hadGnd && Math.abs(q) > 2) S.stage = 4;
      },
      draw(g, w, h) {
        T.begin(); stand(g, 520, 330, 170);
        rod = { x: 40 + S.x * 120, y: 250, len: 290, ang: 0, kind: S.sign > 0 ? 'glass' : 'rubber', q: [.7, .76, .82, .88, .94, 1].flatMap((u, i) => [{ u, q: S.sign, v: -6 }, { u, q: S.sign, v: 6 }]) };
        drawMetal(g, B); drawNet(g, B); drawRod(g, rod, S.sign > 0 ? 'ساق زجاج (+)' : 'ساق مطاط (−)');
        T.zone(g, 'rod', rod.x, rod.y - 14, rod.len, 28, { drag: dx => sl.set(clamp(S.x + dx / 120, 0, 1)) });
        // finger / ground wire
        if (S.gnd) { g.save(); g.strokeStyle = '#A7F3D0'; g.lineWidth = 3; g.beginPath(); g.moveTo(G.x, G.y); g.lineTo(700, 120); g.lineTo(700, 500); g.stroke(); g.restore(); hand(g, G.x + 12, G.y - 18); groundSym(g, 700, 505);
          S.fly.forEach(f => { const k = 1 - f.t / .8, y = f.up ? 500 - k * 300 : 140 + k * 360; sign(g, 700, y, -1, 1); }); }
        T.zone(g, 'gnd', G.x - 10, G.y - 40, 50, 50, { tap: () => { S.gnd = !S.gnd; if (S.gnd) S.hadGnd = true; }, round: true });
        const q = net(B); M.q.textContent = (q > 0 ? '+' : '') + q; M.g.textContent = S.gnd ? 'متصل' : 'مقطوع';
        const near = S.x > .5, st = !near && !S.hadGnd ? 0 : near && !S.hadGnd ? 1 : near && S.gnd ? 2 : near && !S.gnd ? 3 : 4;
        if (S.x < .05 && S.gnd && S.hadGnd) S.wrong = true;
        steps(g, ['قرّب الساق', 'المس الموصل (تأريض)', 'ارفع الإصبع أولاً', 'ثم أبعد الساق'], st, 790, 40);
        let cap;
        if (S.wrong) cap = '⚠ أبعدتَ الساق <b>قبل</b> قطع الأرض: عادت الإلكترونات من الأرض (أو إليها) فصار الموصل <b>متعادلاً</b>. أعد المحاولة بالترتيب.';
        else if (st === 0) cap = 'موصل <b>متعادل</b> معزول. قرّب الساق المشحون منه <b>دون أن يلامسه</b>.';
        else if (st === 1) cap = S.sign < 0 ? 'الساق السالب <b>يدفع الإلكترونات الحرة</b> إلى الطرف البعيد (سالب) ويبقى الطرف القريب <b>موجباً</b>. الشحنة الكلية ما زالت صفراً.' : 'الساق الموجب <b>يجذب الإلكترونات</b> إلى الطرف القريب (سالب) ويبقى الطرف البعيد <b>موجباً</b>. الشحنة الكلية صفر.';
        else if (st === 2) cap = S.sign < 0 ? 'لمس الموصل يصله بالأرض: <b>تتسرّب الإلكترونات المتنافرة إلى الأرض</b>.' : 'لمس الموصل يصله بالأرض: <b>تصعد إلكترونات من الأرض</b> إلى الموصل.';
        else if (st === 3) cap = `قُطع الاتصال بالأرض والساق ما زال قريباً: الموصل صار مشحوناً بشحنة <b>${q > 0 ? 'موجبة' : 'سالبة'}</b>. الآن أبعد الساق.`;
        else cap = `النتيجة: الموصل مشحون بشحنة <b>${q > 0 ? 'موجبة' : 'سالبة'}</b> — <b>مخالفة</b> لشحنة الساق — وتتوزّع على سطحه كله.`;
        api.cap(cap);
      },
    };
  }

  // ======================= 5) الكشاف الكهربائي
  function scope(api, ui, pre) {
    // act: 'contact' شحن بالتماس | 'induct' شحن بالحث | 'detect' الكشف عن نوع الشحنة | 'parts' مكونات
    const S = { act: pre.act || 'contact', sign: pre.sign === '+' ? 1 : -1, x: 0, gnd: false, all: false, th: 0, hadGnd: false, fly: [], pre: pre.charge || 1, tt: 0 };
    let B, rq;
    const DX = 470;
    function reset() {
      B = Body([{ t: 'r', x: DX - 60, y: 150, w: 120, h: 16 }, { t: 'r', x: DX - 7, y: 166, w: 14, h: 190 }, { t: 'r', x: DX - 14, y: 330, w: 28, h: 44 }], 13);
      rq = [.04, .1, .16, .22, .28, .34].flatMap(u => [{ u, q: S.sign, v: -6 }, { u, q: S.sign, v: 6 }]); S.x = 0; S.gnd = false; S.hadGnd = false; S.fly = []; S.touch = 0; S.wrong = false;
      if (S.act === 'detect') { B.Q = S.pre > 0 ? 6 : -6; relax([B], [], 1); }
    }
    reset();
    ui.select('التجربة', [['parts', 'مكوّنات الكشاف'], ['contact', 'شحن الكشاف بالتماس'], ['induct', 'شحن الكشاف بالحث'], ['detect', 'الكشف عن نوع شحنة جسم']], S.act, v => { if (v === S.act) return; S.act = v; reset(); bld(); });
    const box = document.createElement('div'); box.style.cssText = 'display:flex;flex-direction:column;gap:8px'; const panel = ui.row().parentNode; panel.lastChild.remove(); panel.appendChild(box);
    const M = ui.meters([['q', 'شحنة الكشاف (e)'], ['a', 'انفراج الورقتين']]);
    answer(api, ui, pre.ans);
    let sl;
    function bld() {
      box.innerHTML = ''; const sub = { slider: (...a) => { const r = ui.slider(...a); box.appendChild(r.el); return r; }, select: (...a) => { const r = ui.select(...a); box.appendChild(r.el); return r; }, row: () => { const r = ui.row(); box.appendChild(r); return r; } };
      if (S.act === 'parts') { const n = ui.note('اضغط على أي جزء في الرسم لمعرفة اسمه ووظيفته.'); box.appendChild(n); return; }
      if (S.act === 'detect') sub.select('شحنة الكشاف مسبقاً', [['1', 'موجبة (+)'], ['-1', 'سالبة (−)']], String(S.pre), v => { if (+v !== S.pre) { S.pre = +v; reset(); } });
      sub.select(S.act === 'detect' ? 'شحنة الجسم المجهول' : 'شحنة الساق', [['-', 'سالبة (مطاط)'], ['+', 'موجبة (زجاج)']], S.sign > 0 ? '+' : '-', v => { const s = v === '+' ? 1 : -1; if (s !== S.sign) { S.sign = s; reset(); } });
      sl = sub.slider(S.act === 'contact' ? 'موضع الساق' : 'قرب الساق (دون تلامس)', 0, 1, .01, 0, v => S.act === 'contact' && v >= .99 ? 'تلامس' : Math.round(v * 100) + '%', v => S.x = v);
      const r = sub.row();
      if (S.act === 'contact') { ui.button(r, '👉 لامِس القرص', 'go', () => sl.set(1)); ui.button(r, '👈 أبعد الساق', '', () => sl.set(0)); }
      else if (S.act === 'induct') { ui.button(r, '① قرّب', '', () => sl.set(.85)); ui.button(r, '② المس القرص', '', () => { S.gnd = true; S.hadGnd = true; }); const r2 = sub.row(); ui.button(r2, '③ ارفع الإصبع', '', () => S.gnd = false); ui.button(r2, '④ أبعد الساق', '', () => sl.set(0)); }
      else { ui.button(r, '👉 قرّب الجسم', 'go', () => sl.set(.85)); ui.button(r, '👈 أبعده', '', () => sl.set(0)); }
      const r3 = sub.row(); ui.button(r3, '↺ تفريغ الكشاف', 'warn', () => reset());
    }
    bld();
    const T = H.touch(api); let rod = null; const G = { x: DX + 40, y: 138 };
    const leafQ = () => B.ions.reduce((a, i, k) => a + (i.y > 330 ? B.q[k] : 0), 0);
    return {
      step(dt) {
        const ext = rod && S.act !== 'parts' ? rodCharges(rod) : []; relax([B], ext, dt);
        const target = clamp(Math.sqrt(Math.abs(leafQ())) * .34, 0, 1.05); S.th += (target - S.th) * Math.min(1, dt * 5);
        S.fly = S.fly.filter(f => (f.t -= dt) > 0);
        if (S.act === 'contact' && S.x >= .99 && rq.length > 6) { S.tt += dt; if (S.tt > .12) { S.tt = 0; const tip = { x: rod.x + rod.len, y: rod.y };
            if (S.sign < 0) { rq.sort((a, b) => a.u - b.u); rq.shift(); B.Q--; }
            else { B.Q++; rq.sort((a, b) => a.u - b.u); rq.shift(); }
            S.touch++; } }
        if (S.gnd) { S.tt += dt; if (S.tt > .07) { S.tt = 0; const r = groundStep(B); if (r) S.fly.push({ t: .8, up: r === 'up' }); } }
      },
      draw(g, w, h) {
        T.begin();
        // jar
        g.save(); g.fillStyle = C.glass; g.strokeStyle = '#E0F2FE'; g.lineWidth = 2; H.rr(g, DX - 120, 230, 240, 230, 26); g.fill(); g.stroke(); g.fillStyle = '#78350F'; H.rr(g, DX - 26, 215, 52, 26, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(DX - 108, 250, 8, 180); g.restore();
        drawMetal(g, B);
        // leaves
        const a = S.th; g.save(); g.fillStyle = '#FBBF24'; g.strokeStyle = '#92400E'; g.lineWidth = 1;
        [-1, 1].forEach(s => { g.save(); g.translate(DX + s * 6, 345); g.rotate(-s * a); g.beginPath(); g.moveTo(-4, 0); g.lineTo(4, 0); g.lineTo(3, 78); g.lineTo(-3, 78); g.closePath(); g.fill(); g.stroke(); g.restore(); }); g.restore();
        drawNet(g, B);
        if (S.act !== 'parts') {
          const contactX = DX - 60 - 300; rod = S.act === 'contact' ? { x: contactX - 150 + S.x * 150 + 2, y: 158 - 22, len: 300, ang: 0, kind: S.sign > 0 ? 'glass' : 'rubber', q: rq.map(c => ({ u: 1 - c.u, q: c.q, v: c.v })) }
            : { x: DX - 140 - 310 + S.x * 220, y: 110, len: 310, ang: .12, kind: S.sign > 0 ? 'glass' : 'rubber', q: rq.map(c => ({ u: 1 - c.u, q: c.q, v: c.v })) };
          drawRod(g, rod, S.act === 'detect' ? 'جسم شحنته مجهولة' : S.sign > 0 ? 'ساق زجاج (+)' : 'ساق مطاط (−)');
          T.zone(g, 'rod', rod.x, rod.y - 18, rod.len, 36, { drag: dx => sl && sl.set(clamp(S.x + dx / (S.act === 'contact' ? 150 : 220), 0, 1)) });
        }
        if (S.act === 'induct') { if (S.gnd) { g.save(); g.strokeStyle = '#A7F3D0'; g.lineWidth = 3; g.beginPath(); g.moveTo(G.x, G.y + 10); g.lineTo(720, 100); g.lineTo(720, 500); g.stroke(); g.restore(); hand(g, G.x + 6, G.y - 8); groundSym(g, 720, 505); S.fly.forEach(f => { const k = 1 - f.t / .8; sign(g, 720, f.up ? 500 - k * 390 : 110 + k * 390, -1, 1); }); }
          T.zone(g, 'gnd', G.x - 14, G.y - 30, 40, 40, { tap: () => { S.gnd = !S.gnd; if (S.gnd) S.hadGnd = true; }, round: true }); }
        const q = net(B); M.q.textContent = (q > 0 ? '+' : '') + q; M.a.textContent = Math.round(S.th * 57) + '°';
        let cap = '';
        if (S.act === 'parts') {
          const P = [['القرص المعدني', DX, 158, 'يُلامَس أو يُقرَّب منه الجسم المراد فحصه.'], ['الساق المعدنية', DX + 40, 285, 'توصل الشحنة من القرص إلى الورقتين.'], ['الورقتان الرقيقتان (ذهب أو ألمنيوم)', DX + 70, 400, 'تنفرجان عند شحنهما بشحنة متشابهة لأنهما تتنافران.'], ['السدادة العازلة', DX - 90, 228, 'تعزل الساق عن الوعاء فلا تتسرّب الشحنة.'], ['الوعاء الزجاجي', DX - 160, 440, 'يحمي الورقتين من تيارات الهواء.']];
          P.forEach(([n, x, y], i) => { H.text(g, NUM[i] + ' ' + n, x + (x > DX ? 20 : -20), y, { s: 13, a: x > DX ? 'left' : 'right', c: C.gold }); T.zone(g, 'p' + i, x - 30, y - 16, 60, 32, { tap: () => S.pick = i, hint: false }); });
          cap = S.pick != null ? `<b>${P[S.pick][0]}</b>: ${P[S.pick][3]}` : 'الكشاف الكهربائي: جهاز يُستعمل <b>للكشف عن وجود الشحنة</b> على الأجسام ومعرفة <b>نوعها</b>. اضغط على أي جزء.';
        } else if (S.act === 'contact') {
          cap = !S.touch ? (S.x > .05 ? 'يقترب الساق: تنفرج الورقتان قليلاً بالحث قبل التلامس.' : 'كشاف <b>متعادل</b>: الورقتان منطبقتان. لامِس القرص بالساق المشحون.')
            : S.x >= .99 ? `تلامس: ${S.sign > 0 ? 'تنتقل إلكترونات من الكشاف إلى الساق الموجب' : 'تنتقل إلكترونات من الساق إلى الكشاف'}، فتنفرج الورقتان.`
            : `بعد إبعاد الساق <b>يبقى الانفراج</b>: الكشاف مشحون بشحنة <b>${q > 0 ? 'موجبة' : 'سالبة'}</b> من نوع شحنة الساق نفسها.`;
        } else if (S.act === 'induct') {
          const near = S.x > .5; if (S.x < .05 && S.gnd && S.hadGnd) S.wrong = true;
          const st = !near && !S.hadGnd ? 0 : near && !S.hadGnd ? 1 : near && S.gnd ? 2 : near ? 3 : 4;
          steps(g, ['قرّب الساق دون تلامس', 'المس القرص بالإصبع', 'ارفع الإصبع أولاً', 'ثم أبعد الساق'], st, 800, 40);
          cap = S.wrong ? '⚠ أبعدت الساق قبل رفع الإصبع فعادت الشحنة وصار الكشاف <b>متعادلاً</b>.' : st === 0 ? 'كشاف متعادل. قرّب الساق من القرص <b>دون أن يلامسه</b>.' : st === 1 ? (S.sign < 0 ? 'تتنافر الإلكترونات الحرة إلى الورقتين فتنفرجان، ويظهر على القرص شحنة <b>موجبة</b>.' : 'تنجذب الإلكترونات إلى القرص فيصبح سالباً، وتبقى الورقتان <b>موجبتين</b> فتنفرجان.') : st === 2 ? (S.sign < 0 ? 'تتسرّب الإلكترونات المتنافرة <b>إلى الأرض</b> فتنطبق الورقتان.' : 'تصعد إلكترونات <b>من الأرض</b> فتتعادل الورقتان وتنطبقان.') : st === 3 ? 'رفعت الإصبع والساق قريب: الشحنة محبوسة في القرص. الآن أبعد الساق.' : `تتوزّع الشحنة على الكشاف كله فتنفرج الورقتان: الكشاف مشحون بشحنة <b>${q > 0 ? 'موجبة' : 'سالبة'}</b> مخالفة لشحنة الساق.`;
        } else {
          const same = S.sign === S.pre, near = S.x > .3;
          cap = !near ? `كشاف مشحون مسبقاً بشحنة <b>${S.pre > 0 ? 'موجبة' : 'سالبة'}</b>. قرّب الجسم المجهول من القرص دون تلامس وراقب الورقتين.` : same ? '<b>ازداد</b> انفراج الورقتين ⇐ شحنة الجسم <b>من نوع</b> شحنة الكشاف.' : '<b>قلّ</b> انفراج الورقتين ⇐ شحنة الجسم <b>مخالفة</b> لشحنة الكشاف (وقد تنطبقان ثم تنفرجان إن كانت شحنته كبيرة).';
        }
        api.cap(cap);
      },
    };
  }

  // ======================= 6) الموصلات والعوازل
  function cond(api, ui, pre) {
    const MAT = { metal: ['ساق نحاس (موصل)', 'metal', true], plastic: ['ساق بلاستيك (عازل)', 'plastic', false], wood: ['خشب جاف (عازل)', 'wood', false], glass: ['زجاج (عازل)', 'glass', false], body: ['جسم الإنسان (موصل)', 'body', true] };
    const S = { m: pre.m || 'metal', x: 0, th: .9, q: 12 };
    ui.select('المادة', Object.entries(MAT).map(([k, v]) => [k, v[0]]), S.m, v => { S.m = v; S.q = 12; S.th = .9; });
    const sl = ui.slider('موضع المادة', 0, 1, .01, 0, v => v >= .99 ? 'تلامس' : Math.round(v * 100) + '%', v => S.x = v);
    rowBtns(ui, [['👉 لامِس القرص', 'go', () => sl.set(1)], ['↺ اشحن الكشاف', '', () => { S.q = 12; }]]);
    const M = ui.meters([['q', 'شحنة الكشاف (e)'], ['t', 'النوع']]);
    ui.note('<b>الموصلات</b> (المعادن، جسم الإنسان، الأرض) تسمح بانتقال الشحنة خلالها، و<b>العوازل</b> (البلاستيك، الزجاج، الخشب الجاف، المطاط) لا تسمح بذلك.');
    answer(api, ui, pre.ans);
    const T = H.touch(api);
    return {
      step(dt) { const M0 = MAT[S.m]; if (S.x >= .99 && M0[2] && S.q > 0) { S.tt = (S.tt || 0) + dt; if (S.tt > .08) { S.tt = 0; S.q--; } } S.th += (clamp(Math.sqrt(S.q) * .28, 0, 1) - S.th) * Math.min(1, dt * 5); },
      draw(g) {
        T.begin(); const DX = 300, M0 = MAT[S.m];
        g.save(); g.fillStyle = C.glass; g.strokeStyle = '#E0F2FE'; g.lineWidth = 2; H.rr(g, DX - 110, 230, 220, 220, 24); g.fill(); g.stroke(); g.fillStyle = '#78350F'; H.rr(g, DX - 24, 215, 48, 24, 5); g.fill(); g.restore();
        g.save(); g.fillStyle = '#CBD5E1'; g.fillRect(DX - 55, 150, 110, 14); g.fillRect(DX - 6, 164, 12, 180); g.restore();
        [-1, 1].forEach(s => { g.save(); g.fillStyle = '#FBBF24'; g.translate(DX + s * 5, 342); g.rotate(-s * S.th); g.fillRect(-3, 0, 6, 76); g.restore(); });
        for (let i = 0; i < S.q; i++) sign(g, DX - 48 + (i % 8) * 13.5, i < 8 ? 157 : 300 + (i - 8) * 12, 1, 1);
        const x = DX + 60 + (1 - S.x) * 160, y = 150;
        if (S.m === 'body') { g.save(); g.font = '64px system-ui'; g.textBaseline = 'middle'; g.fillText('🧍', x + 4, y + 20); g.restore(); }
        else drawRod(g, { x, y: y + 4, len: 260, ang: 0, kind: M0[1], q: [] }, M0[0]);
        if (M0[2]) { g.save(); g.strokeStyle = '#A7F3D0'; g.setLineDash([5, 4]); g.lineWidth = 2; g.beginPath(); g.moveTo(x + 260, y); g.lineTo(x + 280, 520); g.stroke(); g.restore(); groundSym(g, x + 280, 525); }
        T.zone(g, 'm', x, y - 16, 240, 36, { drag: dx => sl.set(clamp(S.x - dx / 160, 0, 1)) });
        M.q.textContent = '+' + S.q; M.t.textContent = M0[2] ? 'موصل' : 'عازل';
        api.cap(S.x < .99 ? `كشاف مشحون بشحنة موجبة. لامِس قرصه بـ<b>${M0[0]}</b> الممسوك باليد وراقب الورقتين.` : M0[2] ? '<b>انطبقت الورقتان</b>: المادة <b>موصلة</b>؛ انتقلت الشحنة خلالها إلى الأرض.' : '<b>بقي الانفراج</b> كما هو: المادة <b>عازلة</b>؛ لا تسمح بانتقال الشحنة خلالها.');
      },
    };
  }

  // ======================= 7) قانون كولوم
  function coulomb(api, ui, pre) {
    const S = { q1: pre.q1 != null ? pre.q1 : 2, q2: pre.q2 != null ? pre.q2 : -3, r: pre.r || 0.3, hist: [] };
    const fq = v => (v > 0 ? '+' : '') + v + ' μC';
    const s1 = ui.slider('الشحنة q₁', -10, 10, 1, S.q1, fq, v => S.q1 = v);
    const s2 = ui.slider('الشحنة q₂', -10, 10, 1, S.q2, fq, v => S.q2 = v);
    const s3 = ui.slider('البُعد بينهما r', 0.05, 1, 0.01, S.r, v => v.toFixed(2) + ' m', v => S.r = v);
    rowBtns(ui, [['ضاعف r', '', () => s3.set(clamp(S.r * 2, .05, 1))], ['نصّف r', '', () => s3.set(clamp(S.r / 2, .05, 1))]]);
    const M = ui.meters([['F', 'F (N)'], ['t', 'نوع القوة'], ['eq', 'F = k q₁q₂ / r²', true]]);
    const gr = ui.graph();
    ui.note('<b>قانون كولوم:</b> القوة بين شحنتين نقطيتين تتناسب طردياً مع حاصل ضرب مقداريهما وعكسياً مع مربع البعد بينهما. <b>k = 9×10⁹ N·m²/C²</b>.');
    answer(api, ui, pre.ans);
    const T = H.touch(api);
    const F = () => 9e9 * Math.abs(S.q1 * S.q2) * 1e-12 / (S.r * S.r);
    const sci = x => { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); const m = x / 10 ** e; return e >= -2 && e <= 3 ? (+x.toPrecision(3)).toString() : m.toFixed(2) + '×10' + String(e).replace(/-?\d/g, d => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(d)]); };
    function graph() {
      const k = 9e9 * Math.abs(S.q1 * S.q2) * 1e-12, ymax = Math.max(1e-9, k / (0.05 * 0.05)) / 8;
      const P = H.plot(gr, { x0: 0, x1: 1, y0: 0, y1: ymax, xl: 'r (m)', yl: 'F (N)', xt: [0.25, .5, .75, 1] });
      P.g.strokeStyle = '#F5C542'; P.g.lineWidth = 2; P.g.beginPath(); for (let i = 0; i <= 100; i++) { const r = .05 + .95 * i / 100, y = Math.min(ymax, k / (r * r)); i ? P.g.lineTo(P.X(r), P.Y(y)) : P.g.moveTo(P.X(r), P.Y(y)); } P.g.stroke();
      P.g.fillStyle = '#FB7185'; P.g.beginPath(); P.g.arc(P.X(S.r), P.Y(Math.min(ymax, F())), 4.5, 0, 7); P.g.fill();
    }
    return {
      step() { },
      draw(g, w, h) {
        T.begin(); const cy = 250, x0 = 130, sc = 470, x1 = x0, x2 = x0 + 80 + S.r * sc;
        g.save(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(x1, cy + 70); g.lineTo(x2, cy + 70); g.stroke(); g.restore();
        H.arrow(g, (x1 + x2) / 2, cy + 70, x2 - 2, cy + 70, '#E5E7EB', 1.5, 6); H.arrow(g, (x1 + x2) / 2, cy + 70, x1 + 2, cy + 70, '#E5E7EB', 1.5, 6);
        H.text(g, 'r = ' + S.r.toFixed(2) + ' m', (x1 + x2) / 2, cy + 90, { s: 14, dir: 'ltr', c: C.gold });
        const f = F(), L = f ? clamp(18 + Math.log10(1 + f) * 26, 18, 140) : 0, rep = S.q1 * S.q2 > 0;
        if (f) { const d = rep ? -1 : 1; H.arrow(g, x1 + d * 26 * (rep ? 1 : 1), cy, x1 + d * (26 + L), cy, '#4ADE80', 4, 11); H.arrow(g, x2 - d * 26, cy, x2 - d * (26 + L), cy, '#4ADE80', 4, 11);
          H.text(g, 'F₂₁', x1 + d * (26 + L / 2), cy - 22, { s: 13, dir: 'ltr', c: '#4ADE80' }); H.text(g, 'F₁₂', x2 - d * (26 + L / 2), cy - 22, { s: 13, dir: 'ltr', c: '#4ADE80' }); }
        [[x1, S.q1, 'q₁'], [x2, S.q2, 'q₂']].forEach(([x, q, n]) => { const r = 14 + Math.abs(q) * 1.3; g.save(); const gg = g.createRadialGradient(x - 5, cy - 5, 2, x, cy, r); gg.addColorStop(0, '#fff'); gg.addColorStop(1, q > 0 ? C.pos : q < 0 ? C.neg : '#9CA3AF'); g.fillStyle = gg; g.beginPath(); g.arc(x, cy, r, 0, 7); g.fill(); g.restore();
          H.text(g, q > 0 ? '+' : q < 0 ? '−' : '0', x, cy + 1, { s: 20, c: '#1E1533', w: 900 }); H.text(g, n + ' = ' + fq(q), x, cy - r - 16, { s: 13, dir: 'ltr', c: C.ink }); });
        T.zone(g, 'q2', x2 - 22, cy - 22, 44, 44, { drag: dx => s3.set(clamp(S.r + dx / sc, .05, 1)), round: true });
        M.F.textContent = sci(f); M.t.textContent = !f ? '—' : rep ? 'تنافر' : 'تجاذب';
        M.eq.textContent = `9×10⁹ × ${Math.abs(S.q1)}×10⁻⁶ × ${Math.abs(S.q2)}×10⁻⁶ / (${S.r.toFixed(2)})² = ${sci(f)} N`;
        graph();
        api.cap(!f ? 'إحدى الشحنتين صفر ⇒ <b>لا توجد قوة</b>.' : `القوة <b>${rep ? 'تنافر' : 'تجاذب'}</b> لأن الشحنتين ${rep ? 'متشابهتان' : 'مختلفتان'}. القوتان متساويتان مقداراً ومتعاكستان اتجاهاً. جرّب: مضاعفة r تجعل القوة <b>ربع</b> ما كانت.`);
      },
    };
  }

  // ======================= 8) المجال الكهربائي وخطوطه
  function field(api, ui, pre) {
    const CFG = { pos: [[0, 0, 1]], neg: [[0, 0, -1]], dip: [[-.25, 0, 1], [.25, 0, -1]], same: [[-.25, 0, 1], [.25, 0, 1]], plates: 'plates' };
    const S = { cfg: pre.cfg || 'pos', q: 4, tx: .2, ty: -.2, show: true };
    ui.select('الشحنات', [['pos', 'شحنة موجبة منفردة'], ['neg', 'شحنة سالبة منفردة'], ['dip', 'شحنتان مختلفتان'], ['same', 'شحنتان متشابهتان (موجبتان)'], ['plates', 'صفيحتان متوازيتان']], S.cfg, v => S.cfg = v);
    ui.slider('مقدار الشحنة q', 1, 10, 1, S.q, v => v + ' μC', v => S.q = v);
    const M = ui.meters([['E', 'E عند شحنة الاختبار (N/C)'], ['d', 'اتجاه القوة على شحنة اختبار موجبة', true]]);
    ui.note('<b>المجال الكهربائي:</b> الحيز المحيط بالشحنة الذي تظهر فيه آثار قوتها الكهربائية. <b>E = F/q₀ = kq/r²</b> (N/C). الخطوط تخرج من الموجبة وتدخل في السالبة، ولا تتقاطع، وتتقارب حيث المجال أقوى. اسحب شحنة الاختبار.');
    answer(api, ui, pre.ans);
    const T = H.touch(api);
    let SC = 300, CX = 410, CY = 270;
    const charges = () => CFG[S.cfg] === 'plates' ? null : CFG[S.cfg].map(([x, y, s]) => ({ x, y, q: s * S.q }));
    function E(x, y) { const cs = charges(); if (!cs) return Math.abs(y) < .3 && Math.abs(x) < .55 ? [0, -S.q * 1e5] : [0, 0]; let ex = 0, ey = 0; cs.forEach(c => { const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy + 1e-4, r = Math.sqrt(r2), f = 9e9 * c.q * 1e-6 / r2; ex += f * dx / r; ey += f * dy / r; }); return [ex, ey]; }
    return {
      step() { },
      draw(g, w, h) {
        T.begin(); SC = Math.min(w * .9, 700) / 2.2; CX = w * .5; CY = h * .44; const X = x => CX + x * SC, Y = y => CY + y * SC;
        const cs = charges();
        g.save(); g.strokeStyle = 'rgba(245,197,66,.75)'; g.lineWidth = 1.4;
        if (!cs) { // plates
          g.fillStyle = C.pos; g.fillRect(X(-.6), Y(-.32), SC * 1.2, 8); g.fillStyle = C.neg; g.fillRect(X(-.6), Y(.3), SC * 1.2, 8);
          for (let i = 0; i < 9; i++) { const x = -.5 + i * .125; g.beginPath(); g.moveTo(X(x), Y(-.3)); g.lineTo(X(x), Y(.3)); g.stroke(); H.arrow(g, X(x), Y(-.02), X(x), Y(.04), 'rgba(245,197,66,.9)', 1.4, 7); }
          for (let i = 0; i < 9; i++) { sign(g, X(-.5 + i * .125), Y(-.3) - 10, 1, 1); sign(g, X(-.5 + i * .125), Y(.3) + 14, -1, 1); }
        } else {
          cs.forEach(c => { if (c.q < 0 && cs.some(o => o.q > 0)) return; const n = 16; for (let k = 0; k < n; k++) { const a = 2 * Math.PI * (k + .5) / n; let x = c.x + Math.cos(a) * .04, y = c.y + Math.sin(a) * .04, s = c.q > 0 ? 1 : -1; g.beginPath(); g.moveTo(X(x), Y(y)); let arrowDone = false;
              for (let i = 0; i < 600; i++) { const [ex, ey] = E(x, y), m = Math.hypot(ex, ey) || 1; x += s * ex / m * .008; y += s * ey / m * .008; g.lineTo(X(x), Y(y)); if (!arrowDone && i === 40) { arrowDone = true; const [ax, ay] = E(x, y), am = Math.hypot(ax, ay) || 1; g.stroke(); H.arrow(g, X(x), Y(y), X(x + ax / am * .02 * (c.q > 0 ? 1 : 1)), Y(y + ay / am * .02), 'rgba(245,197,66,.95)', 1.4, 7); g.beginPath(); g.moveTo(X(x), Y(y)); }
                if (Math.abs(x) > 1.4 || Math.abs(y) > 1 || cs.some(o => o !== c && Math.hypot(x - o.x, y - o.y) < .035)) break; } g.stroke(); } });
          cs.forEach(c => { g.save(); g.fillStyle = c.q > 0 ? C.pos : C.neg; g.beginPath(); g.arc(X(c.x), Y(c.y), 16, 0, 7); g.fill(); g.restore(); H.text(g, c.q > 0 ? '+' : '−', X(c.x), Y(c.y) + 1, { s: 22, w: 900, c: '#fff' }); });
        }
        g.restore();
        const [ex, ey] = E(S.tx, S.ty), em = Math.hypot(ex, ey), tx = X(S.tx), ty = Y(S.ty);
        if (em > 0) H.arrow(g, tx, ty, tx + ex / em * 50, ty + ey / em * 50, '#4ADE80', 3, 10);
        g.save(); g.fillStyle = '#FDE68A'; g.beginPath(); g.arc(tx, ty, 8, 0, 7); g.fill(); g.restore(); H.text(g, '+q₀', tx, ty - 18, { s: 12, dir: 'ltr', c: '#FDE68A' });
        T.zone(g, 'test', tx - 14, ty - 14, 28, 28, { drag: (dx, dy) => { S.tx = clamp(S.tx + dx / SC, -1.3, 1.3); S.ty = clamp(S.ty + dy / SC, -.9, .9); }, round: true });
        const sci = x => x < 1e3 ? x.toFixed(0) : (x / 10 ** Math.floor(Math.log10(x))).toFixed(2) + '×10^' + Math.floor(Math.log10(x));
        M.E.textContent = sci(em); M.d.textContent = em ? (cs && cs.length === 1 ? (cs[0].q > 0 ? 'مبتعدة عن الشحنة الموجبة' : 'نحو الشحنة السالبة') : 'باتجاه المماس لخط المجال') : 'لا قوة (خارج المجال)';
        api.cap(!cs ? 'بين صفيحتين متوازيتين مشحونتين: خطوط المجال <b>متوازية ومتساوية البعد</b> ⇐ مجال <b>منتظم</b> (E ثابت)، من الموجبة إلى السالبة.' : S.cfg === 'pos' ? 'الخطوط <b>تخرج</b> من الشحنة الموجبة شعاعياً، وتتقارب قربها حيث المجال أقوى.' : S.cfg === 'neg' ? 'الخطوط <b>تدخل</b> في الشحنة السالبة شعاعياً.' : S.cfg === 'dip' ? 'شحنتان مختلفتان: الخطوط تخرج من الموجبة وتنتهي في السالبة (تجاذب).' : 'شحنتان متشابهتان: الخطوط تتنافر، وتوجد بينهما <b>نقطة تعادل</b> ينعدم فيها المجال.');
      },
    };
  }

  // ======================= 9) مانعة الصواعق
  function lightning(api, ui, pre) {
    const S = { rod: true, t: 0, q: 0, flash: 0, bolt: null };
    ui.select('المبنى', [['1', 'مزوّد بمانعة صواعق'], ['0', 'بدون مانعة صواعق']], pre.rod === false ? '0' : '1', v => { S.rod = v === '1'; S.q = 0; });
    const b = ui.button(null, '⚡ اشحن الغيمة', 'gold wide', () => { S.q = 0; S.flash = 0; S.charging = true; });
    ui.note('<b>مانعة الصواعق:</b> ساق معدنية مدبّبة أعلى المبنى متصلة بلوح معدني مدفون في الأرض. الرأس المدبب يجعل الشحنة تتسرّب بهدوء، وإن حدثت الصاعقة تمرّ الشحنة عبر السلك إلى الأرض دون أن تؤذي المبنى.');
    answer(api, ui, pre.ans);
    return {
      step(dt) { S.t += dt; if (S.charging) S.q = Math.min(1, S.q + dt * .35); if (S.q >= 1) { S.charging = false; S.q = 0; S.flash = 1; } if (S.flash > 0) S.flash -= dt * 1.2; },
      draw(g, w, h) {
        const gx = w / 2, gy = h * .82;
        g.save(); g.fillStyle = '#1F2937'; g.fillRect(0, gy, w, h - gy); g.restore();
        // cloud
        g.save(); g.fillStyle = '#475569'; [[-120, 0, 60], [-40, -20, 75], [50, -5, 70], [130, 10, 50]].forEach(([x, y, r]) => { g.beginPath(); g.arc(gx + x, 90 + y, r, 0, 7); g.fill(); }); g.restore();
        for (let i = 0; i < Math.round(S.q * 14); i++) sign(g, gx - 150 + i * 22, 140, -1, 1);
        // building
        g.save(); g.fillStyle = '#7C3AED'; g.fillRect(gx - 70, gy - 230, 140, 230); g.fillStyle = '#FDE68A'; for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) g.fillRect(gx - 50 + c * 38, gy - 210 + r * 42, 20, 24); g.restore();
        if (S.rod) { g.save(); g.strokeStyle = '#E2E8F0'; g.lineWidth = 4; g.beginPath(); g.moveTo(gx, gy - 230); g.lineTo(gx, gy - 290); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.moveTo(gx + 2, gy - 230); g.lineTo(gx + 80, gy - 230); g.lineTo(gx + 80, gy + 40); g.stroke(); g.fillStyle = '#94A3B8'; g.fillRect(gx + 60, gy + 40, 40, 8); g.restore(); H.text(g, 'مانعة الصواعق', gx + 14, gy - 296, { s: 12, a: 'left', c: C.gold }); H.text(g, 'لوح مدفون', gx + 104, gy + 46, { s: 11, a: 'left', c: C.dim });
          for (let i = 0; i < Math.round(S.q * 6); i++) sign(g, gx, gy - 300 - ((S.t * 60 + i * 20) % 120), 1, .8); }
        if (S.flash > 0) { g.save(); g.globalAlpha = S.flash; g.strokeStyle = '#FEF08A'; g.lineWidth = 4; g.shadowColor = '#fff'; g.shadowBlur = 20; g.beginPath(); let x = gx - 20, y = 150; g.moveTo(x, y); const ty = S.rod ? gy - 290 : gy - 230; while (y < ty) { y += 30; x = gx + (Math.random() - .5) * 40; if (y > ty) { y = ty; x = gx; } g.lineTo(x, y); } g.stroke(); g.restore();
          if (S.rod) { g.save(); g.globalAlpha = S.flash; g.strokeStyle = '#FEF08A'; g.lineWidth = 3; g.beginPath(); g.moveTo(gx + 80, gy - 230); g.lineTo(gx + 80, gy + 40); g.stroke(); g.restore(); }
          else { g.save(); g.globalAlpha = S.flash * .8; g.font = '60px system-ui'; g.textAlign = 'center'; g.fillText('🔥', gx, gy - 200); g.restore(); } }
        api.cap(S.flash > 0 ? (S.rod ? 'حدثت الصاعقة فمرّت الشحنة عبر <b>سلك مانعة الصواعق إلى الأرض</b> وبقي المبنى سليماً.' : 'بلا مانعة صواعق: تمرّ الشحنة خلال المبنى نفسه فقد <b>يتضرر أو يحترق</b>.') : S.charging ? 'تتجمّع شحنات سالبة كبيرة أسفل الغيمة وتحثّ شحنة موجبة على الأرض والمبنى…' : 'اضغط «اشحن الغيمة» وراقب ما يحدث للمبنى.');
      },
    };
  }

  const MAKERS = { rub, forces, contact, induct, scope, cond, coulomb, field, lightning };
  const ZOOM = ['rub', 'forces', 'contact', 'induct', 'scope', 'cond', 'coulomb'];
  PHYS.register('static', {
    title: 'مختبر الكهربائية الساكنة', sub: 'الفصل الأول: الشحن بالدلك والتماس والحث · الكشاف الكهربائي · قانون كولوم · المجال الكهربائي',
    modes: [['rub', 'الشحن بالدلك'], ['forces', 'التجاذب والتنافر'], ['contact', 'الشحن بالتماس'], ['induct', 'الشحن بالحث'], ['scope', 'الكشاف الكهربائي'], ['cond', 'الموصلات والعوازل'], ['coulomb', 'قانون كولوم'], ['field', 'المجال الكهربائي'], ['lightning', 'مانعة الصواعق']],
    create(api, ui, mode, pre) {
      pre = pre || {}; const old = api.view.querySelector('.fl-ans'); if (old) old.remove();
      const inst = (MAKERS[mode] || rub)(api, ui, pre);
      if (!ZOOM.includes(mode)) return { step: dt => inst.step.call(inst, dt), draw(g, w, h) { g.clearRect(0, 0, w, h); inst.draw.call(inst, g, w, h); } };
      // laid out for an 820×600 stage, scaled to fit (and up on classroom screens)
      return { step: dt => inst.step.call(inst, dt), draw(g, w, h) { g.clearRect(0, 0, w, h); const z = Math.max(.55, Math.min(1.6, h / 600, w / 820)); g.save(); g.translate((w - 820 * z) / 2, 0); g.scale(z, z); inst.draw.call(inst, g, 820, h / z); g.restore(); } };
    },
  });
})();
