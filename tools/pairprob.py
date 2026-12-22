# يضع المسائل القصيرة المتتالية في عمودين (قاعدة: المسائل القصيرة لا تأخذ عرض الصفحة)
import re
TAG = re.compile(r'<[^>]+>')
def _end(h, i):
    """نهاية <div> الذي يبدأ عند i"""
    d = 0; j = i
    for m in re.finditer(r'<div\b|</div>', h[i:]):
        d += 1 if m.group(0) != '</div>' else -1
        if d == 0: return i + m.end()
    raise ValueError
def _short(b):
    if 'class="ref"' in b or 'class="use"' in b: return False
    q = re.search(r'<p class="q">(.*?)</p>', b, re.S)
    if not q or len(TAG.sub('', q.group(1))) > 150: return False
    lines = re.findall(r'<div class="line">(.*?)</div>', b, re.S)
    if not lines or len(lines) > 7 or '§' in b or b.count('class="g"') > 2: return False
    txt = [TAG.sub('', l).strip() for l in lines]
    return max(len(t) for t in txt) <= 26
def pair(h):
    out = []; i = 0; pend = None
    pat = re.compile(r'<div class="box ex" data-lab="مسألة \d+">')
    while True:
        m = pat.search(h, i)
        if not m: out.append(h[i:]); break
        e = _end(h, m.start()); b = h[m.start():e]; gap = h[i:m.start()]
        if pend is not None:
            if gap.strip() == '' and _short(b):
                out.append('<div class="grid2" style="align-items:start">' + pend + b + '</div>'); pend = None; i = e; continue
            out.append(pend); pend = None
        out.append(gap)
        if _short(b): pend = b
        else: out.append(b)
        i = e
    if pend is not None: out.insert(len(out) - 1, pend)
    return ''.join(out)
