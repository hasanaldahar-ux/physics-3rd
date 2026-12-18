# رموز QR للصفحات (بنمط a.pgqr في القالب): python3 tools/qr.py BASE KEY1 KEY2 ... → JSON {key: path}
import json, sys, segno
base, keys = sys.argv[1], sys.argv[2:]
out = {}
for k in keys:
    q = segno.make(base + k + '.dc.html', error='l', micro=False)
    d = []
    for y, row in enumerate(q.matrix_iter(border=1)):
        row = list(row); x = 0
        while x < len(row):
            if row[x]:
                s = x
                while x < len(row) and row[x]: x += 1
                d.append(f'M{s} {y + .5}h{x - s}')
            else: x += 1
    out[k] = (' '.join(d), q.symbol_size(border=1)[0])
print(json.dumps(out))
