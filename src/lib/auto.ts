import type { Platform, Tool, ToolDownload, ToolStatus } from '../data/types';
import { SITE_UPDATED } from '../data/site';
import { releaseRecord, releaseTag, repoLicense, resolveSpecDownload, type DownloadSpec } from './releases';
import { storeApp } from './appstore';

/**
 * 自动下载声明。
 *
 * gh('Windows', 'EXE')  → 构建时从 releases.json 里这个工具的仓库产物中挑主包
 * app('https://apps.apple.com/us/app/id932747118') → iOS 商店条目，版本和价格来自 stores.json
 *
 * 线上一律不写死文件名/链接/版本：挑不到就整行不渲染，不会留下过期地址。
 */
export function gh(platform: Platform, format?: string, assetMatch?: string): DownloadSpec {
  return { platform, format, assetMatch };
}

/** iOS 商店条目：只需要人工维护这一条商店地址 */
export function app(storeUrl: string): DownloadSpec {
  return { platform: 'iOS', format: 'App Store', storeUrl, store: 'us' };
}

/** 一条工具配置：与 Tool 相同，但 version / updated / status / downloads 由这里推导 */
export interface ToolSpec extends Omit<Tool, 'downloads' | 'version' | 'updated' | 'status' | 'license'> {
  /** 人工兜底，可选；有发布 / 上架日期时以软件自身的更新日期为准 */
  updated?: string;
  status?: ToolStatus;
  /** 开源还是闭源；有仓库协议时自动判定为开源，不用写 */
  license?: 'open' | 'closed';
  /** 协议手动覆盖：仓库的 LICENSE 带附加条款时 GitHub 给不出 SPDX，这里补一个 */
  licenseSpdx?: string;
  downloads: DownloadSpec[];
  /** 缓存里查不到时才用得上的手写版本号，正常情况不要写 */
  version?: string;
}

/** 只取日期部分，ISO 时间戳统一裁成 YYYY-MM-DD */
function dateOf(value?: string): string | undefined {
  return value && /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : undefined;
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
    const resolved = resolveSpecDownload(spec.repo, download);
    if (!resolved) continue;

    if (download.storeUrl) {
      const storeItem = storeApp(download.storeUrl);
      if (storeItem) {
        resolved.price = storeItem.price;
        if (!tag && storeItem.version) storeVersion ??= storeItem.version;
        storeUpdated = dateOf(storeItem.releasedAt) ?? storeUpdated;
      }
    }

    downloads.push(resolved);
  }

  // 更新时间 = 这个软件自己最近一次更新（Release 发布日 / 商店上架日），不写死
  const updated = dateOf(record?.publishedAt) ?? storeUpdated ?? dateOf(spec.updated) ?? SITE_UPDATED;

  return {
    slug: spec.slug,
    name: spec.name,
    tagline: spec.tagline,
    description: spec.description,
    logo: spec.logo,
    mark: spec.mark,
    repo: spec.repo,
    homepage: spec.homepage,
    license: spdx ? 'open' : (spec.license ?? 'closed'),
    licenseSpdx: spdx,
    highlights: spec.highlights,
    recommended: spec.recommended,
    status: spec.status ?? 'active',
    version: tag ?? storeVersion ?? spec.version,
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
