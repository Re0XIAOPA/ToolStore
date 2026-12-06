# 提交规范

这个仓库的历史里踩过一个坑：为了绕开「本地没有推送权限」，改动被拆成一堆 `chore: temp workflow`、`chore: patch part 1` 的临时提交，日志读起来像是实验现场。

以后所有改动按下面来，**一次改动一个提交，提交信息说清做了什么**。

## 提交信息

格式：

```
类型(范围): 中文描述
```

- **类型**：`feat` 新功能 / `fix` 修复 / `docs` 文档与条款 / `style` 样式 / `refactor` 重构 / `perf` 性能 / `chore` 杂务与依赖 / `ci` 工作流
- **范围**：可选，写模块名，如 `airports`、`sync`、`legal`、`footer`
- **描述**：中文，动词开头，不超过 40 字，不写句号

示例：

```
feat(airports): 热门改为名字后图标标记
fix(ci): 补 lottie 子路径类型声明，修复 astro check 报错
docs(legal): 新增用户协议、隐私政策、内容规范
ci(sync): 同步改为每天 6 个时间点直跑
```

正文（可选）写「为什么改」，一行一条，不写「修改了 xx 文件」——`git diff` 已经有这个信息。

## 每次改动都要做

1. 改完本地跑 `npm run build`（含 `astro check`），必须 0 error；
2. 在 `src/data/changelog.ts` 顶部补一条更新日志，写清用户能感知到的变化；
3. 不要在仓库根目录留一次性脚本、`diag.txt`、临时 workflow。需要调试就把脚本放 `/tmp`。

## 临时脚本

历史上的 `patchall.py`、`edit.py`、`transform_anim.py`、`.github/workflows/badges-anim.yml` 等已清理。以后确实需要「用 Actions 代替本地推送」时：

- 工作流命名写清用途，跑完立刻删掉自己，再单独提交一次删除；
- 不要把这些文件并入功能提交，日志会分不清哪次是真改动。

## Actions 约定

- 工作流 `name` 用中文，一眼能看出干什么：「部署发布」「数据同步」；
- 步骤名也用中文，`actions/checkout` 这类写「检出仓库」即可；
- cron 统一用 UTC 并在注释里标明对应的北京时间。
