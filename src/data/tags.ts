/**
 * 全站标签（角标）字典：一处登记，文档卡片与网址导航共用同一个「标签名」。
 *
 * 维护方式：新增标签只在下面加一行，条目里引用它就行。
 * - id：数据里写的短标识（文档 frontmatter 的 badge 也可以直接写中文，会按 label 反查）
 * - label：界面上显示的文字
 * - tone：网址导航卡片用的色相，对应 CSS 里的 .tag--<tone>
 *
 * 呈现规则（刻意分开）：
 * - 文档卡片：全部统一黑底白字，不随 tone 变，只有文字不同；
 * - 网址导航：按 tone 上浅底同色文字，同一个分类里尽量用同一色系。
 */
export type TagTone = 'green' | 'violet' | 'pink' | 'red' | 'blue' | 'amber' | 'neutral';

export interface Tag {
  id: string;
  label: string;
  tone: TagTone;
}

type TagDef = { label: string; tone: TagTone };

/**
 * 词表尽量写全：现在用不上的也先登记好，需要时数据里直接写 id，不用回来改代码。
 * 同一个 tone 的标签视觉同级，选 tone 时按「这个标签想表达什么」挑，不是按分类挑。
 */
export const TAGS: Record<string, TagDef> = {
  // ── 价格 / 门槛 ──────────────────────────────
  free: { label: '免费', tone: 'green' },
  freemium: { label: '免费+付费', tone: 'green' },
  paid: { label: '付费', tone: 'amber' },
  trial: { label: '可试用', tone: 'amber' },
  invite: { label: '需邀请', tone: 'red' },
  login: { label: '需注册', tone: 'neutral' },
  'no-login': { label: '免登录', tone: 'green' },
  unlimited: { label: '不限量', tone: 'green' },
  quota: { label: '有额度', tone: 'amber' },

  // ── 形态 / 载体 ──────────────────────────────
  web: { label: '在线', tone: 'blue' },
  app: { label: '客户端', tone: 'blue' },
  desktop: { label: '桌面端', tone: 'blue' },
  mobile: { label: '移动端', tone: 'blue' },
  extension: { label: '扩展', tone: 'blue' },
  cli: { label: '命令行', tone: 'blue' },
  api: { label: 'API', tone: 'blue' },
  pwa: { label: 'PWA', tone: 'blue' },
  offline: { label: '离线可用', tone: 'neutral' },

  // ── 来源 / 归属 ──────────────────────────────
  official: { label: '官方', tone: 'violet' },
  thirdparty: { label: '第三方', tone: 'neutral' },
  community: { label: '社区', tone: 'violet' },
  'open-source': { label: '开源', tone: 'violet' },
  'self-host': { label: '可自建', tone: 'violet' },
  mirror: { label: '镜像', tone: 'neutral' },
  'backup-url': { label: '备用地址', tone: 'neutral' },
  aggregate: { label: '聚合', tone: 'neutral' },

  // ── 语言 / 地区 ──────────────────────────────
  zh: { label: '中文', tone: 'pink' },
  en: { label: '英文', tone: 'pink' },
  jp: { label: '日文', tone: 'pink' },
  'zh-sub': { label: '中文字幕', tone: 'pink' },
  global: { label: '全球可用', tone: 'pink' },

  // ── 内容类型（导航里用得最多） ────────────────
  tutorial: { label: '教程', tone: 'blue' },
  docs: { label: '文档', tone: 'blue' },
  guide: { label: '指南', tone: 'blue' },
  tool: { label: '工具', tone: 'neutral' },
  site: { label: '网站', tone: 'neutral' },
  forum: { label: '论坛', tone: 'neutral' },
  blog: { label: '博客', tone: 'neutral' },
  video: { label: '视频', tone: 'neutral' },
  music: { label: '音乐', tone: 'neutral' },
  novel: { label: '小说', tone: 'neutral' },
  comic: { label: '漫画', tone: 'neutral' },
  anime: { label: '动画', tone: 'neutral' },
  game: { label: '游戏', tone: 'neutral' },
  image: { label: '图站', tone: 'neutral' },
  resource: { label: '资源', tone: 'neutral' },
  download: { label: '可下载', tone: 'neutral' },
  stream: { label: '在线播放', tone: 'neutral' },

  // ── 质量 / 状态提示 ──────────────────────────
  recommend: { label: '推荐', tone: 'green' },
  featured: { label: '精选', tone: 'green' },
  new: { label: '新上线', tone: 'green' },
  hot: { label: '热门', tone: 'red' },
  stable: { label: '稳定', tone: 'green' },
  beta: { label: '测试版', tone: 'amber' },
  deprecated: { label: '已停运', tone: 'neutral' },
  'need-proxy': { label: '需代理', tone: 'amber' },
  ads: { label: '有广告', tone: 'neutral' },
  'no-ads': { label: '无广告', tone: 'green' },
  adult: { label: '成人向', tone: 'red' },
  risk: { label: '谨慎使用', tone: 'red' },

  // ── 文档卡片（黑底白字，只用文字区分） ────────
  must: { label: '必读', tone: 'red' },
  fresh: { label: '新手', tone: 'blue' },
  notice: { label: '公告', tone: 'amber' },
  update: { label: '更新', tone: 'blue' },
  faq: { label: '常见问题', tone: 'blue' },
  archive: { label: '归档', tone: 'neutral' },
};

const BY_LABEL = new Map<string, Tag>(
  Object.entries(TAGS).map(([id, def]) => [def.label, { id, label: def.label, tone: def.tone }]),
);

/** 用 id 取标签；没登记的原样显示，不至于整块消失 */
export const tagById = (id: string): Tag => {
  const def = TAGS[id];
  return { id, label: def?.label ?? id, tone: def?.tone ?? 'neutral' };
};

/** 用中文名反查标签（文档 frontmatter 的 badge 就是这种情况） */
export const tagByLabel = (label: string): Tag => {
  const hit = BY_LABEL.get(label);
  return hit ? { ...hit } : tagById(label);
};

export const resolveTags = (ids?: string[]): Tag[] => (ids ?? []).filter(Boolean).map(tagById);
