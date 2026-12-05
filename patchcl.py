import io

p = 'src/data/changelog.ts'
d = io.open(p, encoding='utf-8').read()
if '整页刷新也有进度条' not in d:
    entry = '''  {
    date: '2026-12-06',
    title: '整页刷新也有进度条',
    tags: ['站点'],
    items: [
      '之前顶部进度条只监听站内跳转，浏览器直接刷新或从外部点进来时看不到。现在首次进站 / 整页刷新也走同一套逻辑：超过 110ms 才淡入，拉满后淡出，快的话不会闪一下。',
      '手机回退命中往返缓存（bfcache）时会把条子收干净，不会停在半路。',
    ],
  },
'''
    anchor = 'export const changelog: ChangelogEntry[] = [\n'
    assert anchor in d
    d = d.replace(anchor, anchor + entry, 1)
    io.open(p, 'w', encoding='utf-8').write(d)
    print('CL_OK')
else:
    print('CL_SKIP')
