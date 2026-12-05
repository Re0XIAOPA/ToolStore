import sys

p = 'src/styles/global.css'
s = open(p, encoding='utf-8').read()
if 'content-visibility: auto;' not in s:
    print('ALREADY_PATCHED')
    sys.exit(0)

out = []
for ln in s.split('\n'):
    st = ln.strip()
    if st in ('content-visibility: auto;', 'contain-intrinsic-size: auto 240px;'):
        continue
    if 'content-visibility' in ln or 'contain-intrinsic-size' in ln:
        continue
    out.append(ln)

done = False
res = []
for ln in out:
    res.append(ln)
    if not done and ln.strip() == '.card {':
        res.append('  contain: layout style;')
        done = True

open(p, 'w', encoding='utf-8').write('\n'.join(res))
print('PATCHED', done)
