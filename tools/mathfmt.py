# تنسيق القوانين: الكسر المائل « a / b » يُكتب بسطاً ومقاماً، و √( … ) بجذر حقيقي،
# وحلول المسائل تُرتّب أعمدة: المعطيات | التحويلات | الحل (القانون ← التعويض ← الناتج).
import re
from bs4 import BeautifulSoup

def _strip(s):
    s = s.strip()
    for o, c in ('()', '[]'):
        if s.startswith(o) and s.endswith(c):
            d = 0
            for i, ch in enumerate(s):
                d += ch == o; d -= ch == c
                if d == 0 and i < len(s) - 1: break
            else: return s[1:-1].strip()
    return s

def _top_slash(s):
    d = 0
    for i in range(len(s) - 2):
        ch = s[i]; d += ch in '(['; d -= ch in ')]'
        if d == 0 and s[i:i + 3] == ' / ': return i
    return -1

def side(s):
    s = s.strip()
    m = re.fullmatch(r'(.*?)√\(\s*(.*)\s*\)(.*)', s)
    if m: return side(m.group(1)) + f'<span class="sqrt">√<span class="rad">{side(m.group(2))}</span></span>' + side(m.group(3)) if m.group(1).strip() or m.group(3).strip() else f'<span class="sqrt">√<span class="rad">{side(m.group(2))}</span></span>'
    i = _top_slash(s)
    if i < 0:
        # كسر داخل قوسين ضمن حاصل ضرب: (a / b) × 100% ← بسط ومقام
        out, k = '', 0
        while k < len(s):
            if s[k] == '(':
                d, j = 0, k
                while j < len(s):
                    d += s[j] == '('; d -= s[j] == ')'
                    if d == 0: break
                    j += 1
                inner = s[k + 1:j]
                if j < len(s) and ' / ' in inner: out += side(inner); k = j + 1; continue
            out += s[k]; k += 1
        return out
    # مجموع كسور: 1 / 3 + 1 / 6 ← كل حدّ كسر مستقل
    d, cuts = 0, []
    for k in range(len(s) - 2):
        ch = s[k]; d += ch in '(['; d -= ch in ')]'
        if d == 0 and s[k:k + 3] in (' + ', ' − '): cuts.append(k)
    if cuts:
        parts, prev = [], 0
        for k in cuts: parts += [s[prev:k], s[k + 1]]; prev = k + 3
        parts.append(s[prev:])
        return ''.join(f' {p} ' if j % 2 else side(p) for j, p in enumerate(parts))
    return f'<span class="fr"><span>{side(_strip(s[:i]))}</span><span>{side(_strip(s[i + 3:]))}</span></span>'

def expr(s):
    """يحوّل سطر قانون نصي إلى HTML بكسور حقيقية؛ كل طرف كتلة لا تنكسر."""
    if ' / ' not in s and '√(' not in s: return s
    out = []
    for j, chunk in enumerate(re.split(r'\s*⟹\s*', s)):
        parts = re.split(r'\s+(=|∝|≈)\s+', chunk)
        seg = ''.join(f' {p} ' if k % 2 else f'<span class="sd">{side(p)}</span>' for k, p in enumerate(parts))
        out.append(f'<span class="eqc">{seg}</span>')
    return '<span class="imp">⟹</span>'.join(out)

def fmt_inline(html):
    # div.line / div.big / span.ltr / td.eq ذات نص خالص
    html = re.sub(r'(<div class="(?:line|big)">)([^<]*)(</div>)', lambda m: m.group(1) + expr(m.group(2)) + m.group(3), html)
    html = re.sub(r'(<span class="ltr">)([^<]*)(</span>)', lambda m: m.group(1) + expr(m.group(2)) + m.group(3), html)
    html = re.sub(r'(<(?:td|div|span) class="(?:eq|f)[^"]*">)([^<]*)(</(?:td|div|span)>)', lambda m: m.group(1) + expr(m.group(2)) + m.group(3), html)
    return html

def _balanced(html, start):
    d, i = 0, start
    for m in re.finditer(r'<div\b|</div>', html[start:]):
        d += 1 if m.group() == '<div' else -1
        if d == 0: return start + m.end()
    raise ValueError('unbalanced')

def _cell(title, items):
    return f'<div class="c"><div class="ch">{title}</div>' + ''.join(f'<div class="it">{x}</div>' for x in items) + '</div>'

def sol_cols(html):
    out, pos = [], 0
    for m in re.finditer(r'<div class="sol">', html):
        if m.start() < pos: continue
        end = _balanced(html, m.start())
        frag = BeautifulSoup(html[m.start():end], 'html.parser').div
        giv, cnv, prep, want, lines, rest = [], [], '', '', [], []
        for ch in frag.find_all(recursive=False):
            cls = ch.get('class') or []
            if 'st' in cls:
                lab = ch.b.get_text().strip(' :'); ch.b.extract()
                inner = ''.join(str(x) for x in ch.contents).strip()
                if lab in ('المعطيات', 'التحويلات'):
                    # نأخذ النص المجرد ثم نعيد تنسيق كل بند وحده، وإلا ضاع خط الكسر (V₂V₁ = 12)
                    bs = BeautifulSoup(inner, 'html.parser')
                    for fr in bs.select('span.fr')[::-1]:
                        a, b = fr.find_all('span', recursive=False)[:2]; fr.replace_with(f'({a.get_text()} / {b.get_text()})')
                    txt = bs.get_text()
                    items = [f'<span class="ltr">{expr(t.strip())}</span>' for t in re.split(r'\s*\|\s*', txt.replace('\xa0', ' ')) if t.strip()]
                    (giv if lab == 'المعطيات' else cnv).extend(items)
                elif lab == 'التهيئة': prep = inner
                elif lab == 'المطلوب': want = inner
            elif 'line' in cls:
                l = ''.join(str(x) for x in ch.contents); t = ch.get_text().lstrip()
                # علامة السطر (§ • ◂ ✓) قد تُدفن داخل وسوم الكسر؛ نخرجها إلى أول السطر
                if t[:1] in '§•◂✓' and not l.lstrip().startswith(t[0]): l = t[0] + ' ' + l.replace(t[0], '', 1)
                lines.append(l)
            else: rest.append(str(ch))
        def lab(n):
            tags = ['القانون'] + ['التعويض'] * max(0, n - 2) + (['الناتج'] if n > 1 else [])
            return ['القانون', 'التعويض والناتج'] if n == 2 else tags
        work = (f'<div class="want"><b>المطلوب:</b> {want}</div>' if want else '') + (f'<div class="prep"><b>التهيئة:</b> {prep}</div>' if prep else '')
        # أجزاء المسألة: سطر يبدأ بـ § عنوانُ جزء، وتُرقَّم سطور كل جزء (القانون/التعويض/الناتج) مستقلة
        groups, cur = [], [None, []]
        for l in lines:
            if l.lstrip().startswith('§'):
                if cur[1] or cur[0]: groups.append(cur)
                cur = [l.lstrip()[1:].strip(), []]
            else: cur[1].append(l)
        groups.append(cur)
        multi = len(groups) > 1
        if multi: work += f'<div class="gs n{min(len(groups), 3)}">'
        for g, ls in groups:
            if multi: work += '<div class="g">'
            if g: work += f'<div class="pt">{g}</div>'
            norm = [l for l in ls if not l.lstrip()[:1] in '•✓◂']; tg = iter(lab(len(norm)))
            for l in ls:
                c = l.lstrip()[:1]
                if c == '•': work += f'<div class="ln"><span class="lt">لكل مقاومة</span><div class="line">{l.lstrip()[1:].strip()}</div></div>'
                elif c == '◂': work += f'<div class="ln"><span class="lt">النتيجة</span><div class="line">{l.lstrip()[1:].strip()}</div></div>'
                elif c == '✓': work += f'<div class="ck">✓ {l.lstrip()[1:].strip()}</div>'
                else: work += f'<div class="ln"><span class="lt">{next(tg)}</span><div class="line">{l}</div></div>'
            if multi: work += '</div>'
        if multi: work += '</div>'
        cols = [_cell('المعطيات', giv)] + ([_cell('التحويلات', cnv)] if cnv else []) + [f'<div class="c w"><div class="ch">الحل</div>{work}</div>']
        new = f'<div class="sol cols n{len(cols)}">' + ''.join(cols) + ''.join(rest) + '</div>'
        out.append(html[pos:m.start()]); out.append(new); pos = end
    out.append(html[pos:])
    return ''.join(out)

SUP = str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹⁺', '−0123456789+')
def sup_tags(html):
    """الأسس بالحروف العلوية ⁻⁹ تُكتب <sup>−9</sup> لتظهر واضحة بأي خط (خارج رسوم SVG)."""
    parts = re.split(r'(<svg\b.*?</svg>|<style\b.*?</style>|<script\b.*?</script>)', html, flags=re.S)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(r'[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+', lambda m: '<sup class="e">' + m.group().translate(SUP) + '</sup>', parts[i])
    return ''.join(parts)

# عدد + وحدة لاتينية داخل نص عربي (12 V، 40 J، 5 cm × 8 cm، 1400 W/m²) يُعزل LTR كي لا تنقلب الوحدة قبل العدد
_NUM = r'\d+(?:\.\d+)?(?:\s?×\s?10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?(?:\s?[–-]\s?\d+(?:\.\d+)?)?'
_UNIT = r'(?:minutes|hours|kWh|kW|MHz|Hz|W/m²|N/C|N·m²/C²|μC|μs|μA|mA|Ω|V|A|C|s|W|J|h|km|cm|mm|m²|m/s|m|N|eV|%|min)'
_UNIT_RE = re.compile(rf'(?<![\w.⁰¹²³⁴⁵⁶⁷⁸⁹])({_NUM}\s?{_UNIT}(?:\s?×\s?{_NUM}\s?{_UNIT})?)(?![A-Za-z²])')
_SKIP_CLS = re.compile(r'\b(ltr|line|big|eq|it|fr|sd|eqc|f|ch|sqrt|e)\b')
_VOID = {'br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'wbr', 'col'}
def units_ltr(html):
    out, stack = [], []
    for tok in re.split(r'(<[^>]+>)', html):
        if tok.startswith('<'):
            m = re.match(r'<\s*(/)?\s*([a-zA-Z0-9]+)([^>]*)>', tok)
            if m and not tok.startswith('<!'):
                close, name, rest = m.group(1), m.group(2).lower(), m.group(3)
                if close:
                    while stack:
                        n, _ = stack.pop()
                        if n == name: break
                elif name not in _VOID and not rest.rstrip().endswith('/'):
                    cls = re.search(r'class="([^"]*)"', rest)
                    skip = name in ('svg', 'script', 'style', 'sub', 'sup', 'text') or bool(cls and _SKIP_CLS.search(cls.group(1)))
                    stack.append((name, skip))
            out.append(tok)
        else:
            if any(s for _, s in stack) or not stack: out.append(tok)
            else: out.append(_UNIT_RE.sub(r'<span class="ltr">\1</span>', tok))
    return re.sub(r'\(<span class="ltr">([^<]*)</span>\)', r'<span class="ltr">(\1)</span>', ''.join(out))
