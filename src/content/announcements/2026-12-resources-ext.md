---
level: advanced
date: 2026-12-14
title: 资源库新增「浏览器扩展」
description: 去广告、翻译、脚本管理器与脚本库，再加 Steam 比价，一共 15 个；点名称直接打开你当前浏览器那家商店的扩展页。
---
资源库多了一页 [浏览器扩展](/resources/ext)，收的是装机后基本都会留下的那几类：拦广告、翻译、改页面观感、跑用户脚本。

## 收了哪些

- **拦截与阅读**：uBlock Origin、uBlock Origin Lite、AdGuard、沉浸式翻译、Dark Reader、简悦 SimpRead
- **脚本管理器与脚本库**：Tampermonkey、脚本猫、GreasyFork、脚本猫脚本库
- **顺手工具**：Bitwarden、SingleFile、SponsorBlock、Augmented Steam、SteamDB

## 链接为什么不是固定的一条

同一款扩展在 Edge、Chrome、Firefox 的商店地址完全不同，写死一条等于把另外两个浏览器的人送到打不开的页面。所以这里给每款扩展存了三家的详情页地址，页面打开时按 UA 选一条：Edge 去微软加载项，Chrome 去应用商店，Firefox 去 AMO，落到哪个浏览器就是那家商店的扩展页，不再经过搜索结果。

没被那家商店收录的，就落回官网：uBlock Origin 已经从 Chrome 应用商店下架，Chrome 上打开会到官网（Chrome 要装就选列表里的 Lite 那条）；简悦没有 Firefox 版，Firefox 上同样到官网。SteamDB 不是扩展，直接进站查。

脚本管理器和脚本库（Tampermonkey、脚本猫、GreasyFork）是站内地址，不走商店——它们的脚本库在官网上，装完管理器还得去脚本库取脚本。

## 一点提醒

扩展能读你打开的每一个页面，权限比一般软件大。装之前看一眼它要什么权限，来路不明的「汉化版」「增强版」不要装。
