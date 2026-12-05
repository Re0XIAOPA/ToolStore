import sys

# --- CSS: clean comment around contain ---
p = 'src/styles/global.css'
s = open(p, encoding='utf-8').read()
s = s.replace('  /* \u957f\u5217\u8868\u91cc\u5c4f\u5e55\u5916\u7684\u5361\u7247\u8df3\u8fc7\u5e03\u5c40/\u7ed8\u5236\uff0c\u79fb\u52a8\u7aef\u6eda\u52a8\u66f4\u7a33\uff0c\u4e5f\u5c11\u5360\u5408\u6210\u5185\u5b58 */\n', '')
s = s.replace('  contain: layout style;\n  display: flex;', '  /* \u53ea\u8df3\u8fc7\u5916\u90e8\u91cd\u6392\u4f20\u64ad\uff0c\u4e0d\u8df3\u8fc7\u7ed8\u5236\uff1acontent-visibility: auto \u5728 iOS \u4e0a\u4f1a\u8ba9\u5361\u7247\u5148\u753b\u6210\u7a7a\u767d\u5757\u518d\u8865\u5185\u5bb9 */\n  contain: layout style;\n  display: flex;', 1)
open(p, 'w', encoding='utf-8').write(s)

# --- changelog ---
c = 'src/data/changelog.ts'
t = open(c, encoding='utf-8').read()
if '\u9876\u90e8\u6d41\u52a8\u52a0\u8f7d\u6761' not in t:
    entry = (
        "  {\n"
        "    date: '2026-12-05',\n"
        "    title: '\u9876\u90e8\u52a0\u8f7d\u8fdb\u5ea6\u6761\uff0c\u4fee\u590d iOS \u5361\u7247\u6eda\u52a8\u95ea\u767d',\n"
        "    tags: ['\u7ad9\u70b9'],\n"
        "    items: [\n"
        "      '\u65b0\u589e\u9876\u90e8\u6d41\u52a8\u52a0\u8f7d\u6761\uff1a\u5207\u9875\u65f6\u5c4f\u5e55\u6700\u9876\u51fa\u73b0\u4e00\u6761 3px \u7684\u5f69\u8272\u8fdb\u5ea6\u6761\uff0c\u8272\u5e26 1.5s \u5faa\u73af\u5e73\u79fb\uff1b110ms \u5185\u8df3\u5b8c\u7684\u4e0d\u663e\u793a\uff0c\u51fa\u73b0\u540e\u81f3\u5c11\u505c\u7559 360ms\uff1b\u7cfb\u7edf\u5f00\u542f\u300c\u51cf\u5f31\u52a8\u6001\u6548\u679c\u300d\u65f6\u81ea\u52a8\u5173\u95ed\u52a8\u753b\u3002',\n"
        "      '\u4fee\u590d iOS Safari \u4e0a\u673a\u573a / \u5de5\u5177\u5361\u7247\u6eda\u8fdb\u89c6\u53e3\u65f6\u95ea\u767d\u3001\u51fa\u73b0\u6574\u5757\u7a7a\u767d\u5361\u7247\u7684\u95ee\u9898\u3002\u539f\u56e0\u662f\u4e0a\u4e00\u8f6e\u52a0\u7684 content-visibility: auto \u4f1a\u8ba9\u5c4f\u5e55\u5916\u5361\u7247\u8df3\u8fc7\u7ed8\u5236\uff0c\u5df2\u6539\u4e3a contain: layout style\u3002',\n"
        "    ],\n"
        "  },\n"
    )
    anchor = 'export const changelog: ChangelogEntry[] = [\n'
    assert anchor in t
    t = t.replace(anchor, anchor + entry, 1)
    open(c, 'w', encoding='utf-8').write(t)

print('PATCH_OK')
