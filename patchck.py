import io

p = 'src/data/changelog.ts'
d = io.open(p, encoding='utf-8').read()
old = '现在首次进站 / 整页刷新也走同一套逻辑：超过 110ms 才淡入，拉满后淡出，快的话不会闪一下。'
new = '现在首次进站 / 整页刷新也会出现：进站就开始爬升，到 load 时拉满淡出，最少完整展示 450ms，不会一闪而过。'
if old in d:
    d = d.replace(old, new, 1)
    io.open(p, 'w', encoding='utf-8').write(d)
    print('CL_OK')
else:
    print('CL_SKIP')
