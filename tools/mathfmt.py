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
    if i < 0: return s
    return f'<span class="fr"><span>{side(_strip(s[:i]))}</span><span>{side(_strip(s[i + 3:]))}</span></span>'

def expr(s):
    """يحوّل سطر قانون نصي إلى HTML بكسور حقيقية؛ كل طرف كتلة لا تنكسر."""
    if ' / ' not in s and '√(' not in s: return s
    out = []
    for j, chunk in enumerate(re.split(r'\s*⟹\s*', s)):
        parts = re.split(r'\s+(=|∝)\s+', chunk)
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
                    txt = BeautifulSoup(inner, 'html.parser').get_text()
                    items = [f'<span class="ltr">{t.strip()}</span>' for t in re.split(r'\s*\|\s*', txt.replace('\xa0', ' ')) if t.strip()]
                    (giv if lab == 'المعطيات' else cnv).extend(items)
                elif lab == 'التهيئة': prep = inner
                elif lab == 'المطلوب': want = inner
            elif 'line' in cls: lines.append(''.join(str(x) for x in ch.contents))
            else: rest.append(str(ch))
        n = len(lines); tags = ['القانون'] + ['التعويض'] * max(0, n - 2) + (['الناتج'] if n > 1 else [])
        if n == 2: tags = ['القانون', 'التعويض والناتج']
        work = (f'<div class="want"><b>المطلوب:</b> {want}</div>' if want else '') + (f'<div class="prep"><b>التهيئة:</b> {prep}</div>' if prep else '')
        work += ''.join(f'<div class="ln"><span class="lt">{t}</span><div class="line">{l}</div></div>' for t, l in zip(tags, lines))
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
