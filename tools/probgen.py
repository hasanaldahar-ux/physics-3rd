# مولّد مسائل الدوائر الكهربائية المحلولة بطريقة الملزمة (يستعمله make_ch.py عند وجود ⟦PROBLEMS⟧)
# كل مسألة وزارية تُربط بسطرها في البنك (الدور + جزء من النص)، وتُدمج المسائل المتطابقة الأرقام في مسألة واحدة بكل أوسمتها.
import re
def f(x):
    x = round(x, 4)
    return str(int(x)) if x == int(x) else ('%g' % x)
SUBS = '₁₂₃₄₅'
def sym(i): return SUBS[i]

def series(Rs, V=None, I=None, unknown=None):
    """Rs قائمة المقاومات (None للمجهولة). V أو I معلوم أو كلاهما (عند المجهولة)."""
    L = []; giv = []; want = []
    names = [('R' if r is None else f'R{sym(i)}') for i, r in enumerate(Rs)]
    for n, r in zip(names, Rs):
        if r is not None: giv.append(f'{n} = {f(r)} Ω')
    if V is not None: giv.append(f'V = {f(V)} V')
    if I is not None: giv.append(f'I = {f(I)} A')
    known = sum(r for r in Rs if r is not None)
    if unknown:
        Rt = V / I; R = Rt - known
        L += ['§ ① المقاومة المكافئة', 'R_eq = V / I', f'R_eq = {f(V)} / {f(I)}', f'R_eq = {f(Rt)} Ω',
              '§ ② المقاومة المجهولة (توالي: R_eq مجموع المقاومات)', 'R_eq = ' + ' + '.join(names), f'{f(Rt)} = ' + ' + '.join('R' if r is None else f(r) for r in Rs), f'R = {f(Rt)} − {f(known)} = {f(R)} Ω']
        Rs = [R if r is None else r for r in Rs]; want = ['المقاومة المجهولة R', 'فرق الجهد على كل مقاومة']
        ans = f'R = {f(R)} Ω'
    else:
        Rt = known
        L += ['§ ① المقاومة المكافئة (توالي)', 'R_eq = ' + ' + '.join(names), 'R_eq = ' + ' + '.join(f(r) for r in Rs), f'R_eq = {f(Rt)} Ω']
        if I is None:
            I = V / Rt
            L += ['§ ② التيار (ثابت في التوالي)', 'I = V / R_eq', f'I = {f(V)} / {f(Rt)}', f'I = {f(I)} A']
            want = ['المقاومة المكافئة', 'التيار', 'فرق الجهد على كل مقاومة']
        else:
            V = I * Rt
            L += ['§ ② فرق جهد المصدر', 'V = I R_eq', f'V = ({f(I)})({f(Rt)})', f'V = {f(V)} V']
            want = ['المقاومة المكافئة', 'فرق جهد المصدر']
        ans = f'R_eq = {f(Rt)} Ω ، I = {f(I)} A'
    L.append('§ ③ فرق الجهد على كل مقاومة (V = I R)')
    vs = []
    for n, r in zip(names, Rs):
        vs.append(f'• V_{n} = I {n} = ({f(I)})({f(r)}) = {f(I*r)} V'.replace('V_R₁', 'V₁').replace('V_R₂', 'V₂').replace('V_R₃', 'V₃').replace('V_R ', 'V_R '))
    L += vs
    L.append(f'✓ تحقّق: <span class="ltr">' + ' + '.join(f(I*r) for r in Rs) + f' = {f(I*sum(Rs))} V</span> وهو فرق جهد المصدر')
    return giv, want, L, ans + ' ، ' + ' ، '.join(f'{v[2:].split(" = ")[0]} = {f(I*r)} V' for v, r in zip(vs, Rs))

def parallel(Rs, V=None, It=None, power=None):
    giv = [f'R{sym(i)} = {f(r)} Ω' for i, r in enumerate(Rs)]
    if V is not None: giv.append(f'V = {f(V)} V')
    if It is not None: giv.append(f'I = {f(It)} A')
    names = [f'R{sym(i)}' for i in range(len(Rs))]
    inv = sum(1 / r for r in Rs); Req = 1 / inv
    L = ['§ ① المقاومة المكافئة (توازي)']
    if len(Rs) == 2:
        L += ['R_eq = (R₁ R₂) / (R₁ + R₂)', f'R_eq = ({f(Rs[0])} × {f(Rs[1])}) / ({f(Rs[0])} + {f(Rs[1])})', f'R_eq = {f(Rs[0]*Rs[1])} / {f(Rs[0]+Rs[1])} = {f(Req)} Ω']
    else:
        from math import lcm
        m = lcm(*[int(r) for r in Rs]) if all(r == int(r) for r in Rs) else None
        L += ['1 / R_eq = ' + ' + '.join(f'1 / {n}' for n in names), '1 / R_eq = ' + ' + '.join(f'1 / {f(r)}' for r in Rs),
              (f'1 / R_eq = ' + ' + '.join(f'{f(m / r)} / {m}' for r in Rs) + f' = {f(sum(m / r for r in Rs))} / {m}  ⟹  R_eq = {f(Req)} Ω') if m else f'R_eq = {f(Req)} Ω']
    want = ['المقاومة المكافئة']
    if V is None:
        V = It * Req
        L += ['§ ② فرق الجهد (متساوٍ على كل مقاومة في التوازي)', 'V = I R_eq', f'V = ({f(It)})({f(Req)})', f'V = {f(V)} V']
        want.append('فرق الجهد على كل مقاومة')
    else:
        want.append('فرق الجهد على كل مقاومة')
        L += ['§ فرق الجهد على كل مقاومة (التوازي)', ' = '.join(f'V{sym(i)}' for i in range(len(Rs))) + f' = V = {f(V)} V']
    L.append('§ ' + ('③' if It is not None else '②') + ' التيار في كل مقاومة <span class="ltr">(I = V/R)</span>')
    Is = [V / r for r in Rs]
    for i, (r, c) in enumerate(zip(Rs, Is)): L.append(f'• I{sym(i)} = V / R{sym(i)} = {f(V)} / {f(r)} = {f(c)} A')
    if It is None:
        It = sum(Is)
        want.append('التيار الكلي'); L += ['§ التيار الكلي', 'I = ' + ' + '.join(f'I{sym(i)}' for i in range(len(Rs))) + ' = ' + ' + '.join(f(c) for c in Is) + f' = {f(It)} A']
    else:
        L.append(f'✓ تحقّق: <span class="ltr">' + ' + '.join(f(c) for c in Is) + f' = {f(It)} A</span> وهو التيار الكلي')
    want.append('التيار في كل مقاومة')
    ans = f'R_eq = {f(Req)} Ω ، V = {f(V)} V ، ' + ' ، '.join(f'I{sym(i)} = {f(c)} A' for i, c in enumerate(Is)) + f' ، I = {f(It)} A'
    return giv, want, L, ans

def par_power(R1, R2, V, which):
    giv = [f'R₁ = {f(R1)} Ω', f'R₂ = {f(R2)} Ω', f'V = {f(V)} V']
    L = ['§ في التوازي فرق الجهد نفسه على كل مقاومة: <span class="ltr">V₁ = V₂ = V</span>']
    I1, I2 = V / R1, V / R2; P1, P2 = V * I1, V * I2
    L += ['§ ① التيار في R₁', 'I₁ = V / R₁', f'I₁ = {f(V)} / {f(R1)}', f'I₁ = {f(I1)} A']
    L += ['§ ② التيار في R₂', 'I₂ = V / R₂', f'I₂ = {f(V)} / {f(R2)}', f'I₂ = {f(I2)} A']
    if which == 'both': L += ['§ ③ القدرة في R₁', 'P₁ = I₁ V', f'P₁ = ({f(I1)})({f(V)})', f'P₁ = {f(P1)} W']
    L += ['§ ' + ('④' if which == 'both' else '③') + ' القدرة المستهلكة في R₂', 'P₂ = I₂ V', f'P₂ = ({f(I2)})({f(V)})', f'P₂ = {f(P2)} W']
    want = ['التيار في كل مقاومة والقدرة'] if which == 'both' else ['التيار في R₁ والقدرة المستهلكة في R₂']
    ans = f'I₁ = {f(I1)} A ، I₂ = {f(I2)} A ، ' + (f'P₁ = {f(P1)} W ، ' if which == 'both' else '') + f'P₂ = {f(P2)} W'
    return giv, want, L, ans

def charge(I, ts):
    """ts: قائمة (القيمة, الوحدة)"""
    giv = [f'I = {f(I)} A'] + [f't = {f(v)} {u}' for v, u in ts]
    cnv = []; L = []
    for k, (v, u) in enumerate(ts):
        s = v * {'s': 1, 'min': 60}[u]
        if u != 's': cnv.append(f'{f(v)} min = {f(v)} × 60 = {f(s)} s')
        if len(ts) > 1: L.append(f'§ {"①②"[k]} خلال <span class="ltr">{f(v)} {u}</span>')
        L += ['q = I t', f'q = ({f(I)})({f(s)})', f'q = {f(I*s)} C']
    return giv, cnv, ['كمية الشحنة q'], L, ' ، '.join(f'q = {f(I * v * {"s": 1, "min": 60}[u])} C' for v, u in ts)

def current(q, qu, t, tu):
    m = {'C': 1, 'μC': 1e-6}; n = {'s': 1, 'μs': 1e-6}
    giv = [f'q = {f(q)} {qu}', f't = {f(t)} {tu}']
    cnv = ([f'{f(q)} μC = {f(q)}×10⁻⁶ C'] if qu == 'μC' else []) + ([f'{f(t)} μs = {f(t)}×10⁻⁶ s'] if tu == 'μs' else [])
    I = q * m[qu] / (t * n[tu])
    qs = f'{f(q)}×10⁻⁶' if qu == 'μC' else f(q); ts = f'{f(t)}×10⁻⁶' if tu == 'μs' else f(t)
    L = ['I = q / t', f'I = {qs} / {ts}', f'I = {f(I)} A']
    return giv, cnv, ['التيار I'], L, f'I = {f(I)} A'

def lamp(V, I):
    giv = [f'V = {f(V)} V', f'I = {f(I)} A']
    L = ['§ ① مقاومة المصباح', 'R = V / I', f'R = {f(V)} / {f(I)}', f'R = {f(V/I)} Ω', '§ ② قدرة المصباح', 'P = I V', f'P = ({f(I)})({f(V)})', f'P = {f(I*V)} W']
    return giv, [], ['مقاومة المصباح وقدرته'], L, f'R = {f(V/I)} Ω ، P = {f(I*V)} W'

def ltrq(q):
    q = re.sub(r'(?<![\w">])((?:[RVIqt][₀-₉]? = )?\d+(?:\.\d+)? ?(?:Ω|V|A|μC|μs|C|s|minutes|min|W)(?![A-Za-z/²]))(?![^<]*</span>)', r'<span class="ltr">\1</span>', q)
    return re.sub(r'<span class="ltr"><span class="ltr">(.*?)</span></span>', r'<span class="ltr">\1</span>', q)

def block(q, rounds, giv, cnv, want, L, ans, note=''):
    q = ltrq(q); out = ['<!--PROB', f'q:: {q}', 'yr:: ' + ','.join(rounds), 'giv:: ' + ' | '.join(giv)]
    if cnv: out.append('cnv:: ' + ' | '.join(cnv))
    out.append('want:: ' + ' ، '.join(want))
    if note: out.append('prep:: ' + note)
    out += [f'l:: {l}' for l in L]
    out += [f'ans:: {ans}', '-->']
    return '\n'.join(out)

def build(spec, rows, mark):
    """spec: قائمة من ('h', عنوان) أو (السؤال، [(الدور، جزء من النص)], دالة الحل, وسائطها, ملاحظة اختيارية)"""
    out = []
    for s in spec:
        if s[0] == 'h': out.append(f'<h3>{s[1]}</h3>'); continue
        q, refs, fn, args = s[:4]; note = s[4] if len(s) > 4 else ''
        rounds = []
        for rd, key in refs:
            hit = [i for i, r in rows if r['r'] == rd and r['t'] == 'مسألة' and key in r['q']]
            assert len(hit) == 1, (rd, key, len(hit))
            mark(hit[0]); rounds.append(rd)
        if fn is None:
            out.append('\n'.join(['<!--PROB', f'q:: {ltrq(q)}', 'yr:: ' + ','.join(rounds), f'ref:: {args}', '-->'])); continue
        res = fn(*args)
        if len(res) == 4: giv, want, L, ans = res; cnv = []
        else: giv, cnv, want, L, ans = res
        out.append(block(q, rounds, giv, cnv, want, L, ans, note))
    return '\n'.join(out)

def emf(W=None, q=None, E=None):
    """القوة الدافعة الكهربائية: emf = W / q"""
    giv = ([f'W = {f(W)} J'] if W is not None else []) + ([f'q = {f(q)} C'] if q is not None else []) + ([f'emf = {f(E)} V'] if E is not None else [])
    if E is None:
        E = W / q; L = ['emf = W / q', f'emf = {f(W)} / {f(q)}', f'emf = {f(E)} V']; return giv, ['القوة الدافعة الكهربائية emf'], L, f'emf = {f(E)} V'
    if W is None:
        W = E * q; L = ['emf = W / q  ⟹  W = q × emf', f'W = ({f(q)})({f(E)})', f'W = {f(W)} J']; return giv, ['الشغل (الطاقة) W'], L, f'W = {f(W)} J'
    q = W / E; L = ['emf = W / q  ⟹  q = W / emf', f'q = {f(W)} / {f(E)}', f'q = {f(q)} C']; return giv, ['الشحنة q'], L, f'q = {f(q)} C'

# ── سلسلة خطوات القدرة والطاقة (الفصل الخامس) ──
def g(x):
    """(النص، هل قُرّب)"""
    for d in (2, 3, 4):
        if abs(x - round(x, d)) < 1e-9: return f(round(x, d)), False
    return f(round(x, 2)), True
def TH(t, k):
    hv, ap = g(k['th'])
    if not ap: return hv
    return f'{f(t[0])} / {60 if t[1] == "min" else 3600}'
UNIT = {'P': 'W', 'I': 'A', 'V': 'V', 'R': 'Ω', 'W': 'J', 'Wk': 'kWh', 'cost': 'دينار'}
def power(given, steps, t=None, price=None):
    """given: dict من V I P R W ؛ t = (القيمة، الوحدة s|min|h) ؛ steps: قائمة رموز الخطوات"""
    k = dict(given); giv = [f'{n} = {f(v)} {UNIT[n]}' for n, v in given.items()]; cnv = []
    if t:
        v, u = t; giv.append(f't = {f(v)} {u}')
        k['ts'] = v * {'s': 1, 'min': 60, 'h': 3600}[u]; k['th'] = v / {'s': 3600, 'min': 60, 'h': 1}[u]
    if price: giv.append(f'ثمن الوحدة = {f(price)} دينار/kWh')
    L = []; res = []; want = []
    N = '①②③④⑤'
    def add(title, law, sub, sym, val):
        s, ap = g(val)
        L.extend([f'§ {N[len(res)]} {title}', law, sub, f'{sym} {"≈" if ap else "="} {s} {UNIT.get(sym.split()[0], "")}'.rstrip()])
        res.append(f'{sym} {"≈" if ap else "="} {s} {UNIT.get(sym.split()[0], "")}'.rstrip()); want.append(title)
    for st in steps:
        if st == 'P=IV': k['P'] = k['I'] * k['V']; add('القدرة', 'P = I V', f'P = ({f(k["I"])})({f(k["V"])})', 'P', k['P'])
        elif st == 'I=P/V': k['I'] = k['P'] / k['V']; add('التيار', 'P = I V  ⟹  I = P / V', f'I = {f(k["P"])} / {f(k["V"])}', 'I', k['I'])
        elif st == 'V=P/I': k['V'] = k['P'] / k['I']; add('فرق الجهد', 'P = I V  ⟹  V = P / I', f'V = {f(k["P"])} / {f(k["I"])}', 'V', k['V'])
        elif st == 'R=V/I': k['R'] = k['V'] / k['I']; add('المقاومة', 'R = V / I', f'R = {f(k["V"])} / {g(k["I"])[0]}', 'R', k['R'])
        elif st == 'I=V/R': k['I'] = k['V'] / k['R']; add('التيار', 'I = V / R', f'I = {f(k["V"])} / {f(k["R"])}', 'I', k['I'])
        elif st == 'P=V2/R': k['P'] = k['V'] ** 2 / k['R']; add('القدرة', 'P = V² / R', f'P = ({f(k["V"])})² / {f(k["R"])}', 'P', k['P'])
        elif st == 'P=W/t': k['P'] = k['W'] / k['ts']; add('القدرة', 'P = W / t', f'P = {f(k["W"])} / {f(k["ts"])}', 'P', k['P'])
        elif st == 'W=Pt': k['W'] = k['P'] * k['ts']; add('الطاقة المستهلكة (بالجول)', 'W = P t', f'W = ({g(k["P"])[0]})({f(k["ts"])})', 'W', k['W'])
        elif st == 'Wk': k['Wk'] = k['P'] / 1000 * k['th']; add('الطاقة بالكيلوواط·ساعة', 'W = P(kW) × t(h)', f'W = ({g(k["P"] / 1000)[0]})({TH(t, k)})', 'Wk', k['Wk'])
        elif st == 'cost': k['cost'] = k['Wk'] * price; add('الكلفة (المبلغ)', 'الكلفة = W(kWh) × ثمن الوحدة', f'الكلفة = ({g(k["Wk"])[0]})({f(price)})', 'cost', k['cost'])
    if t and t[1] != 's' and any(s in steps for s in ('W=Pt', 'P=W/t')): cnv.append(f'{f(t[0])} {t[1]} = {f(k["ts"])} s')
    if t and 'Wk' in steps and t[1] != 'h': cnv.append(f'{f(t[0])} {t[1]} = ' + (f'({TH(t, k)}) h' if ' / ' in TH(t, k) else f'{TH(t, k)} h'))
    if 'Wk' in steps and 'P' in given: cnv.append(f'{f(given["P"])} W = {g(given["P"] / 1000)[0]} kW')
    ans = ' ، '.join(r.replace('Wk', 'W').replace('cost', 'الكلفة') for r in res)
    L = [l.replace('Wk ', 'W ').replace('cost ', 'الكلفة ') if not l.startswith('§') else l for l in L]
    return giv, cnv, want, L, ans

# ── المحولة الكهربائية (الفصل السابع) ──
from fractions import Fraction
def fr(x):
    q = Fraction(x).limit_denominator(1000)
    return f(q.numerator) if q.denominator == 1 else f'{q.numerator} / {q.denominator}'
TU = {'V1': ('V₁', 'V'), 'V2': ('V₂', 'V'), 'N1': ('N₁', 'لفة'), 'N2': ('N₂', 'لفة'), 'I1': ('I₁', 'A'), 'I2': ('I₂', 'A'),
      'P1': ('P₁', 'W'), 'P2': ('P₂', 'W'), 'loss': ('الخسائر', 'W'), 'eta': ('η', '%'), 'r': ('N₂ / N₁', ''), 'P': ('P', 'W'), 'V': ('V', 'V'), 'I': ('I', 'A')}
def trans(given, steps, kw=False):
    k = dict(given); giv = []
    for n, v in given.items():
        s, u = TU[n]
        if n == 'r': giv.append(f'N₂ / N₁ = {fr(v)}')
        elif n == 'eta': giv.append(f'η = {f(v * 100)} %')
        elif kw and n in ('P1', 'P2'): giv.append(f'{s} = {f(v / 1000)} kW')
        else: giv.append(f'{s} = {f(v)} {u}')
    L, res, want = [], [], []; N = '①②③④⑤⑥'
    def W(x): return f(x / 1000) if kw else f(x)
    PU = 'kW' if kw else 'W'
    def add(title, lines, out):
        L.append(f'§ {N[len(res)]} {title}'); L.extend(lines); res.append(out); want.append(title)
    for st in steps:
        if st == 'r':
            k['r'] = k['N2'] / k['N1'] if 'N1' in k and 'N2' in k else k['V2'] / k['V1']
            src = ('N₂ / N₁', f'{f(k["N2"])} / {f(k["N1"])}') if 'N1' in k and 'N2' in k else ('V₂ / V₁', f'{f(k["V2"])} / {f(k["V1"])}')
            add('نسبة التحويل', [f'نسبة التحويل = {src[0]}', f'نسبة التحويل = {src[1]}', f'نسبة التحويل = {fr(k["r"])}'], f'نسبة التحويل = {fr(k["r"])}')
        elif st == 'type':
            up = k['V2'] > k['V1'] if 'V1' in k and 'V2' in k else k['N2'] > k['N1'] if 'N1' in k and 'N2' in k else k['r'] > 1
            why = ('V₂ > V₁' if up else 'V₂ < V₁') if 'V1' in k and 'V2' in k else ('N₂ > N₁' if up else 'N₂ < N₁') if 'N1' in k and 'N2' in k else ('نسبة التحويل > 1' if up else 'نسبة التحويل < 1')
            t = 'رافعة للفولطية' if up else 'خافضة للفولطية'
            L.append(f'§ {N[len(res)]} نوع المحولة'); L.append(f'◂ <span style="white-space:nowrap"><span class="ltr">{why}</span> ⟹ <span class="arf">المحولة {t.split()[0]}</span></span>'); res.append(f'المحولة {t}'); want.append('نوع المحولة')
        elif st == 'N2': k['N2'] = k['N1'] * k['V2'] / k['V1']; add('عدد لفات الثانوي', ['V₁ / V₂ = N₁ / N₂  ⟹  N₂ = (N₁ V₂) / V₁', f'N₂ = ({f(k["N1"])} × {f(k["V2"])}) / {f(k["V1"])}', f'N₂ = {f(k["N2"])} لفة'], f'N₂ = {f(k["N2"])} لفة')
        elif st == 'N1': k['N1'] = k['N2'] * k['V1'] / k['V2']; add('عدد لفات الابتدائي', ['V₁ / V₂ = N₁ / N₂  ⟹  N₁ = (N₂ V₁) / V₂', f'N₁ = ({f(k["N2"])} × {f(k["V1"])}) / {f(k["V2"])}', f'N₁ = {f(k["N1"])} لفة'], f'N₁ = {f(k["N1"])} لفة')
        elif st == 'V2':
            if 'N1' in k and 'N2' in k: k['V2'] = k['V1'] * k['N2'] / k['N1']; ls = ['V₂ / V₁ = N₂ / N₁  ⟹  V₂ = (V₁ N₂) / N₁', f'V₂ = ({f(k["V1"])} × {f(k["N2"])}) / {f(k["N1"])}']
            else: k['V2'] = k['V1'] * k['r']; ls = ['V₂ / V₁ = N₂ / N₁  ⟹  V₂ = V₁ × نسبة التحويل', f'V₂ = {f(k["V1"])} × {fr(k["r"])}']
            add('فولطية الثانوي', ls + [f'V₂ = {f(k["V2"])} V'], f'V₂ = {f(k["V2"])} V')
        elif st == 'V1':
            if 'N1' in k and 'N2' in k: k['V1'] = k['V2'] * k['N1'] / k['N2']; ls = ['V₁ / V₂ = N₁ / N₂  ⟹  V₁ = (V₂ N₁) / N₂', f'V₁ = ({f(k["V2"])} × {f(k["N1"])}) / {f(k["N2"])}']
            else: k['V1'] = k['V2'] / k['r']; ls = ['V₂ / V₁ = N₂ / N₁  ⟹  V₁ = V₂ / نسبة التحويل', f'V₁ = {f(k["V2"])} / ({fr(k["r"])})']
            add('فولطية الابتدائي', ls + [f'V₁ = {f(k["V1"])} V'], f'V₁ = {f(k["V1"])} V')
        elif st == 'I1':
            if 'N1' in k and 'N2' in k: k['I1'] = k['I2'] * k['N2'] / k['N1']; ls = ['I₁ / I₂ = N₂ / N₁  ⟹  I₁ = (I₂ N₂) / N₁', f'I₁ = ({f(k["I2"])} × {f(k["N2"])}) / {f(k["N1"])}']
            else: k['I1'] = k['I2'] * k['r']; ls = ['I₁ / I₂ = N₂ / N₁  ⟹  I₁ = I₂ × نسبة التحويل', f'I₁ = {f(k["I2"])} × {fr(k["r"])}']
            add('تيار الابتدائي (محولة مثالية)', ls + [f'I₁ = {f(k["I1"])} A'], f'I₁ = {f(k["I1"])} A')
        elif st == 'I2':
            if 'N1' in k and 'N2' in k: k['I2'] = k['I1'] * k['N1'] / k['N2']; ls = ['I₁ / I₂ = N₂ / N₁  ⟹  I₂ = (I₁ N₁) / N₂', f'I₂ = ({f(k["I1"])} × {f(k["N1"])}) / {f(k["N2"])}']
            else: k['I2'] = k['I1'] / k['r']; ls = ['I₁ / I₂ = N₂ / N₁  ⟹  I₂ = I₁ / نسبة التحويل', f'I₂ = {f(k["I1"])} / ({fr(k["r"])})']
            add('تيار الثانوي (محولة مثالية)', ls + [f'I₂ = {f(k["I2"])} A'], f'I₂ = {f(k["I2"])} A')
        elif st == 'I2P':  # محولة مثالية: P₂ = P₁
            P = k.get('P2', k.get('P1')); k['I2'] = P / k['V2']
            add('تيار الثانوي', ['P₂ = P₁ = I₂ V₂  ⟹  I₂ = P₂ / V₂', f'I₂ = {f(P)} / {f(k["V2"])}', f'I₂ = {f(k["I2"])} A'], f'I₂ = {f(k["I2"])} A')
        elif st == 'I1P':
            P = k.get('P1', k.get('P2', k.get('P'))); k['I1'] = P / k['V1']
            add('تيار الابتدائي', ['P₁ = P₂ = I₁ V₁  ⟹  I₁ = P₁ / V₁', f'I₁ = {f(P)} / {f(k["V1"])}', f'I₁ = {g(k["I1"])[0]} A'], f'I₁ = {g(k["I1"])[0]} A')
        elif st == 'Ilamp':
            k.setdefault('V', k.get('V2')); k['I'] = k['P'] / k['V']; add('تيار المصباح', ['P = I V  ⟹  I = P / V', f'I = {f(k["P"])} / {f(k["V"])}', f'I = {f(k["I"])} A'], f'I = {f(k["I"])} A')
        elif st == 'P2loss': k['P2'] = k['P1'] - k['loss']; add('القدرة الخارجة', ['P₂ = P₁ − الخسائر', f'P₂ = {W(k["P1"])} − {W(k["loss"])}', f'P₂ = {W(k["P2"])} {PU}'], f'P₂ = {W(k["P2"])} {PU}')
        elif st == 'P1loss': k['P1'] = k['P2'] + k['loss']; add('القدرة الداخلة', ['P₁ = P₂ + الخسائر', f'P₁ = {W(k["P2"])} + {W(k["loss"])}', f'P₁ = {W(k["P1"])} {PU}'], f'P₁ = {W(k["P1"])} {PU}')
        elif st == 'eta': k['eta'] = k['P2'] / k['P1']; add('الكفاءة', ['η = (P₂ / P₁) × 100%', f'η = ({W(k["P2"])} / {W(k["P1"])}) × 100%', f'η = {f(k["eta"] * 100)} %'], f'η = {f(k["eta"] * 100)} %')
        elif st == 'P1eta': k['P1'] = k['P2'] / k['eta']; add('القدرة الداخلة', ['η = P₂ / P₁  ⟹  P₁ = P₂ / η', f'P₁ = {W(k["P2"])} / {f(k["eta"])}', f'P₁ = {W(k["P1"])} {PU}'], f'P₁ = {W(k["P1"])} {PU}')
        elif st == 'P2eta': k['P2'] = k['P1'] * k['eta']; add('القدرة الخارجة', ['η = P₂ / P₁  ⟹  P₂ = η P₁', f'P₂ = ({f(k["eta"])})({W(k["P1"])})', f'P₂ = {W(k["P2"])} {PU}'], f'P₂ = {W(k["P2"])} {PU}')
    return giv, [], want, L, ' ، '.join(res)

# ── الخلية الشمسية (الفصل الثامن) ──
def solar(dims=None, A=None, S=1400, I=None, V=None, eta=None, Pout=None, want='eta'):
    giv, cnv, L, res, wl = [], [], [], [], []
    N = '①②③④'
    def add(t, ls, r): L.append(f'§ {N[len(res)]} {t}'); L.extend(ls); res.append(r); wl.append(t)
    if dims:
        (a, b, u) = dims; giv.append(f'الأبعاد = {f(a)} {u} × {f(b)} {u}')
        if u == 'cm': cnv.append(f'{f(a)} cm = {f(a / 100)} m'); cnv.append(f'{f(b)} cm = {f(b / 100)} m'); a, b = a / 100, b / 100
        A = a * b; add('مساحة الخلية', ['A = الطول × العرض', f'A = {f(a)} × {f(b)}', f'A = {f(A)} m²'], f'A = {f(A)} m²')
    else: giv.append(f'A = {f(A)} m²')
    giv.append(f'S = {f(S)} W/m²')
    if I is not None: giv += [f'I = {f(I)} A', f'V = {f(V)} V']
    if eta is not None: giv.append(f'η = {f(eta)}')
    if Pout is not None and want != 'out': giv.append(f'P_out = {f(Pout)} W')
    Pin = S * A
    if want in ('in', 'eta', 'out'): add('القدرة الداخلة (المستلمة)', ['P_in = S × A', f'P_in = {f(S)} × {f(A)}', f'P_in = {f(Pin)} W'], f'P_in = {f(Pin)} W')
    if want == 'eta':
        if I is not None: Pout = I * V; add('القدرة الخارجة', ['P_out = I V', f'P_out = ({f(I)})({f(V)})', f'P_out = {f(Pout)} W'], f'P_out = {f(Pout)} W')
        e = Pout / Pin * 100; s, ap = g(e)
        add('كفاءة الخلية', ['η = (P_out / P_in) × 100%', f'η = ({f(Pout)} / {f(Pin)}) × 100%', f'η {"≈" if ap else "="} {s} %'], f'η {"≈" if ap else "="} {s} %')
    if want == 'out':
        Po = eta * Pin; add('القدرة الخارجة (الناتجة)', ['P_out = η × P_in', f'P_out = ({f(eta)})({f(Pin)})', f'P_out = {f(Po)} W'], f'P_out = {f(Po)} W')
    if want == 'iv':
        Po = I * V; add('القدرة الخارجة', ['P = I V', f'P = ({f(I)})({f(V)})', f'P = {f(Po)} W'], f'P = {f(Po)} W')
        giv = [f'I = {f(I)} A', f'V = {f(V)} V']; L = L[-4:]; L[0] = '§ ① القدرة الخارجة'; res = res[-1:]; wl = ['القدرة الخارجة']
    return giv, cnv, wl, L, ' ، '.join(res)
