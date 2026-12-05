import io, sys

def read(p):
    return io.open(p, encoding='utf-8').read()

def write(p, s):
    io.open(p, 'w', encoding='utf-8').write(s)

ok = True

# ---------- 1. 加载条流向：改成从右往左 ----------
p = 'src/styles/global.css'
s = read(p)
old = """@keyframes loading-flow {
  from {
    background-position: 0% 50%;
  }
  to {
    background-position: 220% 50%;
  }
}"""
new = """@keyframes loading-flow {
  /* 让色带从右往左流，和进度条向右推进的方向相反，看起来像液体被往里推 */
  from {
    background-position: 220% 50%;
  }
  to {
    background-position: 0% 50%;
  }
}"""
if old in s:
    s = s.replace(old, new, 1)
    write(p, s)
    print('FLOW_OK')
elif 'background-position: 220% 50%;\n  }\n  to {\n    background-position: 0% 50%;' in s:
    print('FLOW_SKIP')
else:
    print('FLOW_FAIL')
    ok = False

# ---------- 2. Google 表单新增 频道 / 群组 ----------
p = 'src/lib/feedback.ts'
fb = """""""""" """
fbfile = '''/**
 * 资源反馈：跳转 Google 表单并预填「内容标题 / 链接地址 / 频道链接 / 群组链接」。
 * 表单题目顺序固定，entry 编号与题目一一对应，改表单要同步改这里。
 * 频道、群组不是必填项，没有的话统一填「无」，避免提交空值。
 */
const FEEDBACK_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSeFmkJ9aXod2GQG5Qs-oFBJlutIrOPqYt-exbFhlu7HIHABRA/viewform?usp=pp_url';

const ENTRY_TITLE = 'entry.530237701';
const ENTRY_URL = 'entry.1089997770';
const ENTRY_CHANNEL = 'entry.375790332';
const ENTRY_GROUP = 'entry.1259790457';

/** 没有填的内容统一写「无」，表单里不是必填项 */
const EMPTY_AS = '无';

const enc = (v?: string) => encodeURIComponent(v?.trim() || EMPTY_AS);

/** 生成带预填参数的反馈链接 */
export function feedbackHref(
  title: string,
  url: string,
  channel?: string,
  group?: string
): string {
  return [
    FEEDBACK_FORM,
    `${ENTRY_TITLE}=${encodeURIComponent(title)}`,
    `${ENTRY_URL}=${encodeURIComponent(url)}`,
    `${ENTRY_CHANNEL}=${enc(channel)}`,
    `${ENTRY_GROUP}=${enc(group)}`,
  ].join('&');
}
'''
cur = read(p)
if 'ENTRY_CHANNEL' not in cur:
    write(p, fbfile)
    print('FORM_OK')
else:
    print('FORM_SKIP')

# ---------- 3. 详情页调用处传入频道 / 群组 ----------
p = 'src/pages/airports/[slug].astro'
s = read(p)
old_call = 'href={feedbackHref(airport.name, airport.site!)}'
new_call = 'href={feedbackHref(airport.name, airport.site!, airport.channel, airport.group)}'
if old_call in s:
    s = s.replace(old_call, new_call, 1)
    write(p, s)
    print('CALL_OK')
elif 'airport.channel, airport.group' in s:
    print('CALL_SKIP')
else:
    print('CALL_FAIL')
    ok = False

# ---------- 4. changelog ----------
cl = 'src/data/changelog.ts'
d = read(cl)
if '反馈表单补频道与群组' not in d:
    entry = '''  {
    date: '2026-12-06',
    title: '加载条改为从右往左流，反馈表单补频道与群组',
    tags: ['站点'],
    items: [
      '顶部加载条的色带流向反过来，改成从右往左流动，和进度条向右推进的方向相反，更像液体被推着走。',
      '反馈用的 Google 表单新增「频道链接」「群组链接」两题，点「反馈」时自动带上当前机场的官方频道与群组；这两项非必填，没有的机场填「无」。',
    ],
  },
'''
    anchor = 'export const changelog: ChangelogEntry[] = [\n'
    if anchor in d:
        d = d.replace(anchor, anchor + entry, 1)
        write(cl, d)
        print('CL_OK')
    else:
        print('CL_FAIL')
        ok = False
else:
    print('CL_SKIP')

print('ALL_DONE' if ok else 'ALL_FAIL')
sys.exit(0 if ok else 1)
