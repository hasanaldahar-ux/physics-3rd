import re
B='/mnt/project-files/physics-3rd/wizari/ALL-wizari.txt'
L=open(B).read().rstrip('\n').split('\n')
def addrow(r):
    if r not in L: L.append(r)
addrow('3|مسألة|المقاومتان R1=8Ω و R2=4Ω توالي 24V احسب المقاومة المكافئة والتيار|Req=12Ω؛ I=2A|أول 2011')
addrow('3|مسألة|المقاومتان R1=8Ω و R2=4Ω توالي 24V احسب المقاومة المكافئة والتيار|Req=12Ω؛ I=2A|ثالث 2025')
open(B,'w').write('\n'.join(L)+'\n')
def addref(f, qsub, rd, key):
    s=open(f).read().split('\n')
    i=[k for k,l in enumerate(s) if qsub in l]
    assert len(i)==1,(f,qsub,len(i)); l=s[i[0]]
    if f"('{rd}'," in l: return
    j=l.index('[(')+1; s[i[0]]=l[:j]+f"('{rd}', '{key}'), "+l[j:]
    open(f,'w').write('\n'.join(s))
addref('tools/probs_ch3.py',"مقاومتان 4 Ω و 8 Ω مربوطتان",'أول 2011','R1=8Ω')
addref('tools/probs_ch3.py',"مقاومتان 4 Ω و 8 Ω مربوطتان",'ثالث 2025','R1=8Ω')
addref('tools/probs_ch3.py',"مقاومتان 4 Ω و 2 Ω مربوطتان",'تمهيدي 2011','4Ω و 2Ω')
addref('tools/probs_ch3.py',"مقدار التيار المنساب في موصل 0.4 A",'تمهيدي 2011','0.4A')
addref('tools/probs_ch4.py',"لتحريك الشحنة 120 J",'ثالث 2025','120J')
addref('tools/probs_ch7.py',"عدد لفات الابتدائي 500 لفة. ما نوعها",'أول 2011','500')
addref('tools/probs_ch7.py',"عدد لفات الابتدائي 500 لفة. ما نوعها",'ثالث 2025','500')
addref('tools/probs_ch7.py',"كفاءتها 80% والقدرة الخارجة منها 4.8 kW",'تمهيدي 2011','4.8kW')
