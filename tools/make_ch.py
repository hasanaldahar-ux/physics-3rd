# يولّد مصدر فصل (content/chN.html) من content/chN.src.html (الفصول 2–9)
# الاستعمال: python3 tools/make_ch.py 2
#  ⟦Y:نمط⟧      ← سطر الوزاري لكل الأدوار التي ورد فيها سؤال يطابق النمط (من بنك الوزاري، لهذا الفصل)
#  ⟦YS:نمط⟧     ← الأوسمة فقط (للاستعمال داخل «↺ صيغ وزارية أخرى»)
#  <!--PROB ... --> ← مسألة محلولة بطريقة الملزمة (q:: y:: giv:: cnv:: want:: prep:: l:: ans:: ref::)
# ويطبع في النهاية أسئلة الفصل الوزارية التي لم يغطّها أي نمط، لضمان عدم إسقاط أي سؤال.
import os, re, sys

def ans_ltr(a):
    # كل مقطع رياضي (رموز وأعداد ووحدات) يُعزل LTR كي لا تنقلب الوحدة أو % أو الكسر في سطر الجواب
    if '<' in a: return a
    def w(m):
        t = m.group(0); lead = re.match(r'[\s=≈]*', t).group(0); core = t[len(lead):].rstrip()
        if not re.search(r'\d', core): return t
        return lead + f'<span class="ltr">{core}</span>' + t[len(lead) + len(core):]
    return re.sub(r'[^\u0600-\u06FF،]+', w, a)
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = int(sys.argv[1])
BANK = os.environ.get('BANK', '/mnt/project-files/physics-3rd/wizari/ALL-wizari.txt')
src = open(f'{R}/content/ch{N}.src.html', encoding='utf-8').read()
defs = open(f'{R}/content/defs.svg', encoding='utf-8').read()

rows = []
for l in open(BANK, encoding='utf-8'):
    if l.startswith('#') or not l.strip(): continue
    p = l.rstrip('\n').split('|')
    rows.append(dict(ch=int(p[0]), t=p[1], q='|'.join(p[2:-2]), a=p[-2], r=p[-1].strip()))
ORD = {'تمهيدي': 0, 'أول': 1, 'ثاني': 2, 'ثالث': 3}
def rk(s):
    y = int(re.search(r'\d{4}', s).group()); return (y, ORD.get(s.split()[0], 1), s)
used = set()
def years(pat, ch=None):
    rx = re.compile(pat)
    chs = {int(c) for c in str(ch)} if ch else {N}  # ⟦Y36:…⟧ = الفصلان 3 و6 معاً
    hit = [i for i, r in enumerate(rows) if r['ch'] in chs and rx.search(r['t'] + '|' + r['q'])]
    if not hit: print('!! no match for pattern:', pat)
    used.update(hit)
    return sorted({rows[i]['r'] for i in hit}, key=rk)
def chips(ys): return ''.join(f'<span class="wz">{y}</span>' for y in ys)
if '⟦PROBLEMS⟧' in src:
    sys.path.insert(0, f'{R}/tools'); import importlib, probgen
    pm = importlib.import_module(f'probs_ch{N}')
    src = src.replace('⟦PROBLEMS⟧', probgen.build(pm.SPEC, [(i, r) for i, r in enumerate(rows) if r['ch'] == N], used.add))
src = re.sub(r'⟦Y(\d+)?:([^⟧]*)⟧', lambda m: '<p class="wzq">' + chips(years(m.group(2), int(m.group(1)) if m.group(1) else None)) + '</p>', src)
src = re.sub(r'⟦YS(\d+)?:([^⟧]*)⟧', lambda m: chips(years(m.group(2), int(m.group(1)) if m.group(1) else None)), src)
# مراجع نصية مثل {{X:...}} للاستبعاد الصريح (أسئلة مكررة النص تُحسب مغطاة)
src = re.sub(r'⟦X(\d+)?:([^⟧]*)⟧', lambda m: (years(m.group(2), int(m.group(1)) if m.group(1) else None), '')[1], src)

LTR = lambda s: re.sub(r'([+−]?\d[\d.,×⁻⁰¹²³⁴⁵⁶⁷⁸⁹]*\s*(?:μC|nC|kWh|kW|W|V|A|Ω|C|N/C|N|cm|m²|m|s|J|Hz|turns|لفة)?)(?![^<]*>)', r'<span class="ltr">\1</span>', s)
cnt = [0]
def prob(m):
    d = {}; order = []
    for line in m.group(1).strip().split('\n'):
        if '::' not in line: continue
        k, v = line.split('::', 1); k = k.strip(); v = v.strip()
        if k == 'l': d.setdefault('l', []).append(v)
        else: d[k] = v
    cnt[0] += 1
    ys = chips(years(d['y'])) if 'y' in d else chips(sorted(d['yr'].split(','), key=rk)) if 'yr' in d else ''
    head = f'<div class="box ex" data-lab="مسألة {cnt[0]}"><span class="tag"></span><p class="q">{d["q"]}</p>' + (f'<p class="wzq">{ys}</p>' if ys else '')
    if 'ref' in d: return head + f'<p class="ref">{d["ref"]}</p></div>'
    sol = f'<div class="st"><b>المعطيات:</b> <span class="ltr gv">{d["giv"].replace("|", "&nbsp;|&nbsp;")}</span></div>'
    if d.get('cnv'): sol += f'<div class="st"><b>التحويلات:</b> <span class="ltr gv">{d["cnv"].replace("|", "&nbsp;|&nbsp;")}</span></div>'
    if d.get('prep'): sol += f'<div class="st"><b>التهيئة:</b> {d["prep"]}</div>'
    sol += f'<div class="st"><b>المطلوب:</b> {d["want"]}</div>' + ''.join(f'<div class="line">{l}</div>' for l in d['l']) + f'<p class="ans">{ans_ltr(d["ans"])}</p>'
    return head + f'<div class="sol">{sol}</div></div>'
src = re.sub(r'<!--PROB(.*?)-->', prob, src, flags=re.S)
html = src.replace('{{DEFS}}', defs)
sys.path.insert(0, f'{R}/tools'); from mathfmt import fmt_inline, sol_cols, sup_tags, units_ltr
html = sup_tags(units_ltr(sol_cols(fmt_inline(html))))
from pairprob import pair; html = pair(html)
html = re.sub(r'\b([RVIP])_(eq|R|in|out)\b', r'\1<sub>\2</sub>', html)
assert '{{' not in html, re.findall(r'\{\{[^}]*\}\}', html)
open(f'{R}/content/ch{N}.html', 'w', encoding='utf-8').write(html)
miss = [r for i, r in enumerate(rows) if r['ch'] == N and i not in used]
print(f'ch{N}: problems {cnt[0]}, bank {sum(r["ch"] == N for r in rows)}, covered {sum(1 for i in used if rows[i]["ch"] == N)}, missing {len(miss)}, bytes {len(html)}')
for r in sorted(miss, key=lambda r: rk(r['r'])): print('  MISS', r['r'], '|', r['t'], '|', r['q'][:110])
