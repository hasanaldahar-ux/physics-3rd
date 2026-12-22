# أدوات تعديل نصية مشتركة لمراجعة مطابقة الكتاب
import re
class Ed:
    def __init__(s, f): s.f=f; s.t=open(f).read()
    def rep(s, a, b, n=1):
        c=s.t.count(a); assert c==n, (s.f, c, a[:70]); s.t=s.t.replace(a,b)
    def sub_between(s, anchor, start, end, new, inclusive=True):
        i=s.t.index(anchor); a=s.t.index(start,i); b=s.t.index(end,a)+len(end)
        s.t=s.t[:a]+new+s.t[b:]
    def ans(s, anchor, new):
        """يبدّل أول <p class="ans">…</p> بعد المرساة."""
        i=s.t.index(anchor); a=s.t.index('<p class="ans">',i); b=s.t.index('</p>',a)+4
        s.t=s.t[:a]+'<p class="ans">'+new+'</p>'+s.t[b:]
    def save(s): open(s.f,'w').write(s.t)
