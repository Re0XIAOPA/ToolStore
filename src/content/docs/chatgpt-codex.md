---
badge: 新手
title: ChatGPT 与 Codex 注册、下载与使用教程
description: 网页、客户端、Codex 命令行三种用法，含注册验证、订阅支付和封号风险的说明。
updated: 2026-12-07
group: AI
order: 2
minutes: 8
---

ChatGPT 是 OpenAI 的对话产品，Codex 是同家的编程代理，两者共用同一个 ChatGPT 账号。国内访问不了官网，需要能稳定访问外网的环境，这是使用前的第一道门槛。

## 一、网页版最省事

浏览器打开 `chatgpt.com`，注册或登录后直接用。免费版有每日额度，Plus 每月 20 美元，Pro 更高。写文档、问问题、做表格，网页版足够。

## 二、客户端

- **Windows / macOS**：官网 `chatgpt.com/download` 有官方桌面端，装上后可以全局快捷键唤起，也能用 Codex 模式。
- **iPhone / iPad**：App Store 搜 ChatGPT，**需要外区 Apple ID**（美区最通用）。注册外区账号的流程和下载小火箭一样：地区选美国、地址按美国格式填、付款方式可以先不绑。
- **安卓**：Google Play 下载，同样需要外区和网络环境；没有 Play 就从官网 APK 装。

不要用共享 Apple ID 或第三方"ChatGPT 镜像站"，前者会连带丢账号，后者会把你的对话内容留在别人服务器上。

## 三、注册与手机验证

- 用邮箱注册，或直接用 Google / Apple 账号登录。
- 系统可能要求**手机验证**。用自己的号码最稳；用接码平台的号，账号随时可能被回收，之后无法找回。
- 注册时的网络出口尽量固定，别在几个国家之间反复跳，新号频繁换 IP 是风控重点。

## 四、Codex 怎么装

Codex 有四种用法：网页版（chatgpt.com/codex）、ChatGPT 桌面端的 Codex 模式、IDE 插件、命令行。命令行最常用：

```bash
# macOS / Linux，官方安装脚本
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# 或者用 npm
npm install -g @openai/codex

# macOS 也可以用 Homebrew
brew install --cask codex
```

装完在项目目录里运行 `codex`，第一次会让你登录，用 ChatGPT 账号授权即可。**所有 ChatGPT 套餐都包含 Codex，包括 Free 和 Go**，区别只是额度和并发。

Windows 上用 PowerShell 的原生安装：

```powershell
irm https://chatgpt.com/codex/install.ps1 | iex
```

Windows 支持相对新，复杂项目建议在 WSL2 里跑。

## 五、支付

- 网页端订阅支持信用卡，国内卡多数不行，可以用能付外币的虚拟卡。
- iOS 端可以用 App Store 内购，配合外区账号充礼品卡，最省事也最安全。
- **不要用淘宝代充、共享车位**。代充用的是别人的卡，一旦被判定为盗刷，账号和订阅一起没，钱也退不回来。

## 六、封号风险

OpenAI 封号通常不是"用得多"，而是账号本身被判定异常：

- **多人共用一个账号**：登录 IP 天南地北，设备指纹一堆，是最常见的封号原因。
- **IP 频繁变动**：今天日本、明天美国、后天新加坡，短时间跳太多次会触发风控。
- **支付异常**：盗刷卡、代充、频繁换卡。
- **批量注册**：同一网络下短时间注册大量账号。

被封后订阅期内剩余的钱一般不退。想长期用，就一个账号、一条稳定线路、一张自己的卡。

## 七、GitHub 和 Google 账号的连带风险

用 ChatGPT 或 Codex 时会绑定 GitHub、Google 账号。这两个平台的风控同样看 IP：

- **GitHub**：新注册账号如果从机房 IP 登录、或者一注册就用自动化工具批量操作，很容易被标记为 spam 直接封禁。被封后只能走官方申诉，且不保证恢复。
- **Google**：新 Google 账号在异常 IP 下注册或频繁切换地区，可能被要求验证甚至停用。Google 账号一封，绑定的 Gmail、Drive、YouTube 和用它注册的其他服务都会受影响。

所以别拿"垃圾节点"去注册新账号。注册和首次登录尽量用干净、固定的出口，注册完先正常用几天，别一上来就跑自动化。

## 八、一个务实建议

先用免费版跑一周，确认自己真的天天用，再考虑 Plus。Codex 也只是工具，能省多少时间取决于你把任务描述得多清楚。
