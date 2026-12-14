import type { Platform, Tool, ToolDownload, ToolStatus } from '../data/types';
import { SITE_UPDATED } from '../data/site';
import {
  releaseRecord,
  releaseTag,
  repoLicense,
  resolveSpecDownload,
} from './releases';
import { storeApp } from './appstore';

/**
 * tools.ts 用「占位符配置」，字段都写出来，值交给程序填：
 *
 *   file: '{file}'        ← Releases 产物里的真实文件名
 *   url:  '{url}'         ← 上面那个文件对应的下载地址
 *   price: '{price}'      ← App Store 的美区价格（$2.99 / 免费）
 *   version: '{version}'  ← 仓库最新 tag 或商店当前版本
 *   updated 不写，取发布日 / 上架日里最新的那个
 *
 * 占位符只是「这里由构建时填充」，不是空值；填不出来（例如仓库没有 release）时整行不渲染。
 */
const TOKEN = /^\{(file|url|price|version)\}$/;

/** 判断某个值是不是占位符 */
export function isPlaceholder(value: string | undefined): boolean {
  return Boolean(value && TOKEN.test(value));
}

/** 一条下载声明：字段都写出来，值用占位符表示由程序填 */
export interface DownloadSpec {
  platform: Platform;
  /** 兜底格式标签；挑到产物后按真实后缀覆盖 */
  format?: string;
  /** '{file}'：由 Releases 产物填入 */
  file?: string;
  /** '{url}'：下载地址；iOS 商店条目这里写真实的商店页地址 */
  url?: string;
  /** '{price}'：由 App Store 填入；GitHub 平台没有价格就不写 */
  price?: string;
  /** iOS 商店条目：'us' 表示美区，会触发 App Store 查询 */
  store?: 'us';
  /** 从产物里挑包的正则片段 */
  assetMatch?: string;
}

/** 一条工具配置：与 Tool 相同，但 version / updated / status 可由这里推导 */
export interface ToolSpec extends Omit<Tool, 'downloads' | 'version' | 'updated' | 'status' | 'license'> {
  /** 维护状态，默认 active（维护中）；停更改 'stopped' */
  status?: ToolStatus;
  /** 版本号写 '{version}'；缓存查不到时才写真实值兜底 */
  version?: string;
  /** 不要写，由发布日 / 上架日自动算 */
  updated?: string;
  /** 开源还是闭源；有仓库协议时自动判定为开源 */
  license?: 'open' | 'closed';
  /** 协议手动覆盖：仓库 LICENSE 带附加条款、GitHub 给不出 SPDX 时补一个 */
  licenseSpdx?: string;
  downloads: DownloadSpec[];
}

/** 只取日期部分，ISO 时间戳统一裁成 YYYY-MM-DD */
function dateOf(value?: string): string | undefined {
  return value && /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : undefined;
}

function isAppStore(download: DownloadSpec): boolean {
  return download.platform === 'iOS' && Boolean(download.store) && /apps\.apple\.com/.test(download.url ?? '');
}

/** 把声明解析成页面可直接用的 Tool */
export function defineTool(spec: ToolSpec): Tool {
  const record = releaseRecord(spec.repo);
  const tag = releaseTag(spec.repo);
  const spdx = spec.licenseSpdx ?? repoLicense(spec.repo);

  const downloads: ToolDownload[] = [];
  let storeVersion: string | undefined;
  let storeUpdated: string | undefined;

  for (const download of spec.downloads) {
    if (isAppStore(download)) {
      const storeItem = storeApp(download.url);
      downloads.push({
        platform: 'iOS',
        format: download.format || 'App Store',
        url: download.url,
        store: download.store,
        // 显式写死的价格优先：App Store 只标「免费 + 内购」，说不清真实门槛（如 Surge）
        price: isPlaceholder(download.price) ? storeItem?.price : download.price,
      });
      if (!tag && storeItem?.version) storeVersion ??= storeItem.version;
      storeUpdated = dateOf(storeItem?.releasedAt) ?? storeUpdated;
      continue;
    }

    // GitHub 平台：从该仓库最新 release 的产物里挑主包
    const resolved = resolveSpecDownload(spec.repo, {
      platform: download.platform,
      format: download.format,
      assetMatch: download.assetMatch,
    });
    if (!resolved) continue;
    resolved.price = isPlaceholder(download.price) ? undefined : download.price;
    downloads.push(resolved);
  }

  const updated = dateOf(record?.publishedAt) ?? storeUpdated ?? dateOf(spec.updated) ?? SITE_UPDATED;

  return {
    slug: spec.slug,
    name: spec.name,
    tagline: spec.tagline,
    core: spec.core,
    description: spec.description,
    logo: spec.logo,
    mark: spec.mark,
    repo: spec.repo,
    homepage: spec.homepage,
    category: spec.category,
    tv: spec.tv,
    license: spdx ? 'open' : (spec.license ?? 'closed'),
    licenseSpdx: spdx,
    highlights: spec.highlights,
    recommended: spec.recommended,
    rank: spec.rank,
    gallery: spec.gallery,
    status: spec.status ?? 'active',
    version: tag ?? storeVersion ?? (isPlaceholder(spec.version) ? undefined : spec.version),
    updated,
    downloads,
  };
}

export function defineTools(specs: ToolSpec[]): Tool[] {
  return specs.map(defineTool);
}

/** 状态的中文标签：卡片和详情页共用 */
export const toolStatusLabels: Record<ToolStatus, string> = {
  active: '维护中',
  stopped: '停止维护',
};
