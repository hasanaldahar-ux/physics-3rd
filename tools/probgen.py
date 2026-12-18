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
    L.append(f'✓ تحقّق: ' + ' + '.join(f(I*r) for r in Rs) + f' = {f(I*sum(Rs))} V = فرق جهد المصدر')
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
    L.append('§ ' + ('③' if It is not None else '②') + ' التيار في كل مقاومة (I = V / R)')
    Is = [V / r for r in Rs]
    for i, (r, c) in enumerate(zip(Rs, Is)): L.append(f'• I{sym(i)} = V / R{sym(i)} = {f(V)} / {f(r)} = {f(c)} A')
    if It is None:
        It = sum(Is)
        L += ['§ التيار الكلي', 'I = ' + ' + '.join(f'I{sym(i)}' for i in range(len(Rs))) + ' = ' + ' + '.join(f(c) for c in Is) + f' = {f(It)} A']
    else:
        L.append(f'✓ تحقّق: ' + ' + '.join(f(c) for c in Is) + f' = {f(It)} A = التيار الكلي')
    want.append('التيار في كل مقاومة')
    ans = f'R_eq = {f(Req)} Ω ، V = {f(V)} V ، ' + ' ، '.join(f'I{sym(i)} = {f(c)} A' for i, c in enumerate(Is)) + f' ، I = {f(It)} A'
    return giv, want, L, ans

def par_power(R1, R2, V, which):
    giv = [f'R₁ = {f(R1)} Ω', f'R₂ = {f(R2)} Ω', f'V = {f(V)} V']
    L = ['§ في التوازي فرق الجهد نفسه على كل مقاومة: V₁ = V₂ = V']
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
    q = re.sub(r'(?<![\w">])((?:[RVIqt][₀-₉]? = )?\d+(?:\.\d+)? ?(?:Ω|V|A|μC|μs|C|s|min|minutes|W))(?![^<]*</span>)', r'<span class="ltr">\1</span>', q)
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
