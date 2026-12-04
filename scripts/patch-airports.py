#!/usr/bin/env python3
"""一次性：把三家机场接上刚提交的图标，顺手收紧 sync-releases 的 push 触发。"""
import io
import sys

LOGO_SLUGS = ["falco", "yiyuan", "shenlong"]

OLD_ICON_NOTE = "'两家官网图标暂时都放不进来（神龙域名全程超时打不开，风帆只放出 32px favicon），先用「龙」「帆」字色块占位，等拿到官网大图再换。',"
NEW_ICON_NOTE = "'游隼云、神龙、一元机场三家补上官方品牌图标（512px PNG），Sailing·风帆 官网只放出 32px favicon，暂用「帆」字色块占位。',"

OLD_PUSH = """  # 兜底：master 有提交就顺带检查一轮（闸门挡住 3 小时内的重复同步）。
  # 机器人只改 releases.json / stores.json，被 paths-ignore 排除，不会自己触发自己。
  push:
    branches: [master]
    paths-ignore:
      - 'src/data/releases.json'
      - 'src/data/stores.json'
"""

NEW_PUSH = """  # 兜底：只在这种真正影响数据的提交上顺带同步，其它提交不跑，免得每次 push 都留一条空运行。
  #   - tools.ts 改了就说明工具清单变了，必须立刻重抓；
  #   - 同步脚本 / 本工作流改了也一样，顺手验证一轮。
  # 机器人只改 releases.json / stores.json，不在白名单里，不会自己触发自己。
  push:
    branches: [master]
    paths:
      - 'src/data/tools.ts'
      - 'scripts/sync-releases.mjs'
      - '.github/workflows/sync-releases.yml'
"""

OLD_SUMMARY_ANCHOR = """            console.log(`上次同步距今 ${gapH.toFixed(2)} 小时${skip ? "，本轮跳过" : "，开始同步"}${force ? "（工具清单有改动，强制同步）" : ""}`);
            fs.appendFileSync(process.env.GITHUB_OUTPUT, `skip=${skip}\\n`);
"""

NEW_SUMMARY_ANCHOR = """            const msg = `上次同步距今 ${gapH.toFixed(2)} 小时${skip ? "，本轮跳过" : "，开始同步"}${force ? "（工具清单有改动，强制同步）" : ""}`;
            console.log(msg);
            // 写进运行摘要：Actions 列表和手动运行页都能直接看到「为什么没同步」，不用点进日志
            require("fs").appendFileSync(
              process.env.GITHUB_STEP_SUMMARY,
              `### ${skip ? "跳过" : "同步"}\\n\\n${msg}\\n\\n上次同步时间：${last ? new Date(last).toISOString() : "无记录"}\\n`,
            );
            fs.appendFileSync(process.env.GITHUB_OUTPUT, `skip=${skip}\\n`);
"""


def edit(path, pairs):
    text = open(path, encoding="utf-8").read()
    for old, new in pairs:
        if new in text and old not in text:
            print(f"  {path}: 已是新版本，跳过")
            continue
        if old not in text:
            raise SystemExit(f"锚点缺失：{path}\n{old[:80]}")
        text = text.replace(old, new, 1)
    open(path, "w", encoding="utf-8").write(text)
    print(f"  写入 {path}")


def main():
    for slug in LOGO_SLUGS:
        path = f"src/data/airports/{slug}.ts"
        text = open(path, encoding="utf-8").read()
        if "logo:" in text:
            print(f"  {path}: 已有 logo，跳过")
            continue
        if "  mark: {" not in text:
            raise SystemExit(f"找不到 mark 行：{path}")
        text = text.replace("  mark: {", f"  logo: '/images/airports/{slug}.png',\n  mark: {{", 1)
        open(path, "w", encoding="utf-8").write(text)
        print(f"  写入 {path}")

    edit("src/data/changelog.ts", [(OLD_ICON_NOTE, NEW_ICON_NOTE)])
    edit(".github/workflows/sync-releases.yml", [(OLD_PUSH, NEW_PUSH), (OLD_SUMMARY_ANCHOR, NEW_SUMMARY_ANCHOR)])
    return 0


if __name__ == "__main__":
    sys.exit(main())
