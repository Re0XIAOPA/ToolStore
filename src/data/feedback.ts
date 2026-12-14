/**
 * 页面反馈区开关：评论（giscus 留言）+ 表情（giscus 反应）分开记两个开关。
 *
 * 为什么是一个字段四种值，而不是两个 boolean：
 * 两个 boolean 会出现「两个都 false」这种和「干脆不渲染」重复的状态，
 * 写的人要记两个字段、还得保证它们的组合合法；一个字段只有四种可能，
 * 而且 frontmatter / TS 里都能一眼看出这页是什么形态。
 *
 * 用法（默认 both，什么都不用写）：
 *   docs 的 Markdown：frontmatter 里写 feedback: reactions-only
 *   工具 / 机场的 TS 条目：对象里加 feedback: 'reactions-only'
 *   想全站改默认：改下面的 DEFAULT_FEEDBACK 一行即可。
 *
 * 别名（都归一到四种值）：
 *   true  / 'on'  / 不写  → both
 *   false / 'off'         → none
 */
export type FeedbackMode = 'both' | 'comments-only' | 'reactions-only' | 'none';

/** 全站默认：评论 + 表情都开 */
export const DEFAULT_FEEDBACK: FeedbackMode = 'both';

/**
 * 站点主域：giscus 的 theme 需要一个绝对地址（跨域加载 CSS 不受限制）。
 * 2026-12 起到 toolstd.cn（旧域名 toolstore.awafuns.cn 走 301）。
 * 这里写死正式站，GitHub Pages 镜像也用同一份，省得跟 BASE_PATH 纠缠。
 */
const SITE_ORIGIN = 'https://toolstd.cn';

/** giscus 自带浅色主题 */
export const GISCUS_THEME = 'light';

/**
 * 只留表情时用的主题：在浅色主题上补一条 `.gsc-comments { display: none }`。
 * giscus 允许把 theme 传成 CSS 地址，那段 CSS 是加载在 iframe 内部的，
 * 所以这是唯一能只关掉评论、保留表情的方式（跨域 iframe 改不了 DOM）。
 */
export const GISCUS_THEME_REACTIONS_ONLY = `${SITE_ORIGIN}/giscus/reactions-only.css`;

/** 把 external 数据里可能出现的写法归一到四种值 */
export function resolveFeedback(value?: FeedbackMode | boolean | string | null): FeedbackMode {
  if (value === undefined || value === null || value === '' || value === true || value === 'on') return DEFAULT_FEEDBACK;
  if (value === false || value === 'off') return 'none';
  if (value === 'both' || value === 'comments-only' || value === 'reactions-only' || value === 'none') return value;
  return DEFAULT_FEEDBACK;
}

/** 拆成两个开关，组件内只认这两个布尔 */
export function feedbackFlags(mode: FeedbackMode) {
  return {
    comments: mode === 'both' || mode === 'comments-only',
    reactions: mode === 'both' || mode === 'reactions-only',
  };
}

/** 每种形态的默认说明；页面传了 note 就用页面的 */
export const FEEDBACK_NOTE: Record<FeedbackMode, string> = {
  both: '用 GitHub 账号参与，可以留言、回复，也可以加表情反应。',
  'comments-only': '用 GitHub 账号参与，可以留言和回复。',
  'reactions-only': '用 GitHub 账号登录后可以加表情，不用写字。',
  none: '',
};

/** 每种形态的默认标题；页面传了 title 就用页面的 */
export const FEEDBACK_TITLE: Record<FeedbackMode, string> = {
  both: '评论',
  'comments-only': '评论',
  'reactions-only': '表情反应',
  none: '',
};

/** 管理页（文档 / 数据维护）里用的中文说明，和上面一一对应 */
export const FEEDBACK_LABEL: Record<FeedbackMode, string> = {
  both: '评论 + 表情',
  'comments-only': '只有评论',
  'reactions-only': '只有表情',
  none: '都关掉',
};
