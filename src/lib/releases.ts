import releasesData from '../data/releases.json';
import type { Platform, ToolDownload } from '../data/types';

/** GitHub Releases 里的一件产物 */
export interface ReleaseAsset {
  name: string;
  size?: number;
  browser_download_url: string;
}

/** 单个仓库的最近一次发布快照（由 scripts/sync-releases.mjs 写入） */
export interface ReleaseRecord {
  /** 条件请求用的 ETag，下次轮询时带上，命中 304 就不算配额 */
  etag?: string;
  tag: string;
  publishedAt: string;
  assets: ReleaseAsset[];
  /** 仓库开源协议（SPDX），空字符串表示查过但没有协议 */
  license?: string;
}

export interface ReleaseCache {
  generatedAt: string | null;
  limit?: number;
  repos: Record<string, ReleaseRecord>;
}

const cache = releasesData as unknown as ReleaseCache;

/** 汇总包、校验文件一律不当作安装包 */
const NOISE = /symbols|checksums|shasums|sha256|\.sig$|\.asc$|\.txt$|\.json$|\.yml$|\.yaml$|\.md$/i;

const PLATFORM_HINT: Record<Platform, RegExp> = {
  // 注意不要把 darwin 里的 "win-" 当成 Windows，所以这里不写裸的 win-
  Windows: /\bwindows\b|win32|win64|win[-_](?:x64|x86|x86_64|amd64|arm64|32|64)|\.exe$|\.msi$/i,
  macOS: /macos|mac-os|mac_os|osx|darwin|\.dmg$|\.pkg$/i,
  // OpenWrt 是 Linux 发行版，ipk / apk 包也归到这里（面板、插件都走这条）
  Linux: /linux|\.deb$|\.appimage$|\.rpm$|\.tar\.gz$|\.ipk$|openwrt|luci/i,
  Android: /android|\.apk$/i,
  iOS: /ios|iphone|ipad|\.ipa$/i,
  HarmonyOS: /\.hap$|harmony|ohos/i,
};

/** macOS 专属关键词，用来把 Windows / Linux 的误判挡掉 */
const APPLE_ONLY = /darwin|macos|osx|\.dmg$|\.pkg$/i;

const EXT_FORMAT: Record<string, string> = {
  exe: 'EXE',
  msi: 'MSI',
  dmg: 'DMG',
  pkg: 'PKG',
  zip: 'ZIP',
  '7z': '7Z',
  deb: 'DEB',
  rpm: 'RPM',
  appimage: 'AppImage',
  apk: 'APK',
  ipa: 'IPA',
  ipk: 'IPK',
  hap: 'HAP',
  gz: 'TAR.GZ',
};

/** 给候选产物打分，越高越优先；-1 表示不可用 */
function scoreAsset(platform: Platform, rawName: string): number {
  const name = rawName.toLowerCase();
  if (NOISE.test(name)) return -1;
  // iOS 只认 .ipa，别的产物（deb/zip）推到 App Store 页面更合适，交给 rewriteVersion 兜底
  if (platform === 'iOS' && !name.endsWith('.ipa')) return -1;
  // darwin / macos 产物别被 Windows 或 Linux 抢走
  if ((platform === 'Windows' || platform === 'Linux' || platform === 'Android') && APPLE_ONLY.test(name)) {
    return -1;
  }
  if (!PLATFORM_HINT[platform].test(name)) return -1;

  let score = 0;

  switch (platform) {
    case 'Windows':
      if (name.endsWith('.msi')) score = 96;
      else if (name.endsWith('.exe')) score = /setup|installer|install/.test(name) ? 100 : 92;
      else if (name.endsWith('.zip')) score = 74;
      else if (name.endsWith('.7z')) score = 66;
      else score = 40;
      if (/x64|amd64|x86_64/.test(name)) score += 6;
      if (/arm64|aarch64/.test(name)) score -= 10;
      if (/ia32|386|x86\./.test(name)) score -= 26;
      // win7 兼容版、webview 修补版都是小众变体，默认主包优先
      if (/win7|win8|legacy/.test(name)) score -= 30;
      if (/fixed-webview|no-webview|webview-(fix|alt)/.test(name)) score -= 8;
      break;

    case 'macOS':
      if (name.endsWith('.dmg')) score = 100;
      else if (name.endsWith('.pkg')) score = 94;
      else if (name.endsWith('.zip')) score = 70;
      else score = 40;
      if (/universal/.test(name)) score += 10;
      if (/arm64|aarch64/.test(name)) score += 5;
      if (/x64|amd64|x86_64|intel/.test(name)) score += 2;
      // catalina 等旧系统专用包同理
      if (/catalina|mojave|big-sur|monterey|legacy/.test(name)) score -= 30;
      break;

    case 'Linux':
      if (name.endsWith('.deb')) score = 100;
      else if (name.endsWith('.appimage')) score = 95;
      else if (name.endsWith('.rpm')) score = 88;
      else if (name.endsWith('.tar.gz')) score = 70;
      else score = 40;
      if (/amd64|x86_64|x64/.test(name)) score += 8;
      if (/arm64|aarch64/.test(name)) score -= 4;
      break;

    case 'Android':
      if (name.endsWith('.apk')) {
        if (/universal|all/.test(name)) score = 100;
        else if (/arm64-v8a|arm64/.test(name)) score = 92;
        else if (/armeabi|arm-v7a/.test(name)) score = 84;
        else score = 88;
        // legacy 是给 Android 5 老机器的兜底包
        if (/legacy/.test(name)) score -= 15;
      } else score = 30;
      if (/fdroid|f-droid/.test(name)) score -= 4;
      break;

    case 'iOS':
      score = name.endsWith('.ipa') ? 100 : 30;
      break;

    case 'HarmonyOS':
      score = name.endsWith('.hap') ? 100 : 20;
      // 未签名包可以直接装，签名包会过期，优先未签名
      if (/unsigned/.test(name)) score += 6;
      break;
  }

  return score;
}

function pickAsset(
  platform: Platform,
  assets: ReleaseAsset[],
  pattern?: string,
): ReleaseAsset | undefined {
  // 指定了 pattern 就先按 pattern 圈定范围，命中为空则退回关键词匹配，避免整条链路断掉
  const pool =
    pattern && assets.some((asset) => new RegExp(pattern, 'i').test(asset.name))
      ? assets.filter((asset) => new RegExp(pattern, 'i').test(asset.name))
      : assets;

  let best: ReleaseAsset | undefined;
  let bestScore = 0;

  for (const asset of pool) {
    const score = scoreAsset(platform, asset.name);
    if (score > bestScore) {
      bestScore = score;
      best = asset;
    } else if (score === bestScore && best && asset.name.length < best.name.length) {
      // 同分时取文件名更短的那个，通常是主包而不是带后缀的变体
      best = asset;
    }
  }

  return best;
}

/** 从产物名推格式化标签，推不出就沿用原来的 */
function formatOf(assetName: string, fallback: string): string {
  const lower = assetName.toLowerCase();
  if (lower.endsWith('.tar.gz')) return EXT_FORMAT.gz;
  const ext = lower.split('.').pop() ?? '';
  return EXT_FORMAT[ext] ?? fallback;
}

/** https://github.com/owner/repo → owner/repo（小写，去掉 .git 与尾斜杠） */
export function repoKeyFromUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const match = url.match(/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (!match) return undefined;
  return `${match[1]}/${match[2].replace(/\.git$/, '').replace(/\/+$/, '')}`.toLowerCase();
}

/** 取某个仓库的最新发布快照（没有就返回 undefined） */
export function releaseRecord(url?: string): ReleaseRecord | undefined {
  const key = repoKeyFromUrl(url);
  if (!key) return undefined;
  const record = cache.repos[key];
  return record?.tag ? record : undefined;
}

/** 取某个仓库的最新版本号（已去掉 mobile- 之类的平台前缀） */
export function releaseTag(url?: string): string | undefined {
  const record = releaseRecord(url);
  if (!record) return undefined;
  return cleanTag(record.tag);
}

/** 有些仓库 tag 会带平台前缀（如 surfboard 的 mobile-2.36.0），展示时只留版本号 */
const TAG_PREFIX = /^(?:mobile|android|ios|desktop|release|stable)[-_]/i;

function cleanTag(tag: string): string {
  const raw = tag.trim();
  const stripped = raw.replace(TAG_PREFIX, '');
  return stripped || raw;
}

/** 取某个仓库的开源协议（SPDX 标识，如 MIT / GPL-3.0）；闭源或没查到返回 undefined */
export function repoLicense(url?: string): string | undefined {
  const key = repoKeyFromUrl(url);
  if (!key) return undefined;
  const license = cache.repos[key]?.license;
  return license ? license.trim() || undefined : undefined;
}

/** 供构建期/调试查看：缓存最近一次轮询时间 */
export const releasesGeneratedAt = cache.generatedAt;

/**
 * tools.ts 里声明的下载意图：只写平台（可选兜底格式 / 挑包正则 / 商店地址），
 * 真正的文件名与链接在构建时从 Releases 快照生成。
 */
export interface DownloadSpec {
  platform: Platform;
  /** 兜底格式标签，自动挑到产物后按产物后缀覆盖 */
  format?: string;
  /** 从产物里挑包的正则片段 */
  assetMatch?: string;
  /** 商店页地址（iOS），表示不参与产物挑包 */
  storeUrl?: string;
  store?: 'us';
}

/** 把一份声明解析成真正可用的下载行；挑不到就返回 undefined，调用方直接丢掉这一行 */
export function resolveSpecDownload(
  repoUrl: string | undefined,
  spec: DownloadSpec,
): ToolDownload | undefined {
  if (spec.storeUrl) {
    return {
      platform: spec.platform,
      format: spec.format ?? 'App Store',
      url: spec.storeUrl,
      store: spec.store ?? 'us',
    };
  }

  const record = releaseRecord(repoUrl);
  if (!record) return undefined;

  const asset = pickAsset(spec.platform, record.assets, spec.assetMatch);
  if (!asset) return undefined;

  return {
    platform: spec.platform,
    format: formatOf(asset.name, spec.format ?? ''),
    file: asset.name,
    url: asset.browser_download_url,
  };
}
