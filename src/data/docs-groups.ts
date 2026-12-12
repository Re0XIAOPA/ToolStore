/**
 * 文档分组配置：目录名（英文） ↔ 页面组名（中文）。
 *
 * src/content/docs/<key>/<文章>.md，key 就是这里的 key；
 * 想加一组，往这个数组里加一条，再建同名文件夹即可，页面会自动出现新组。
 * 顺序按 order 从小到大；没登记的组会排在最后。
 */
export interface DocGroup {
  /** 文件夹名，小写英文，URL 里不出现，只用来归类 */
  key: string;
  /** 页面显示的中文组名 */
  label: string;
  order: number;
}

export const docGroups: DocGroup[] = [
  { key: 'guide', label: '说明', order: 1 },
  { key: 'airport', label: '机场', order: 2 },
  { key: 'tools', label: '工具', order: 3 },
  { key: 'ai', label: 'AI', order: 4 },
];

/** 所有已登记的目录名，用来判断文档是否真的放在组文件夹里 */
export const DOC_GROUP_KEYS = new Set(docGroups.map((group) => group.key));

/** 没放组文件夹、也没写 group 时的兜底分组 */
export const DEFAULT_DOC_GROUP = '说明';

/** 按目录名取中文组名 */
export const docGroupLabel = (key: string): string | undefined =>
  docGroups.find((group) => group.key === key)?.label;

/** 组顺序，用来排序；未登记的组排最后 */
export const docGroupOrder = (label: string): number =>
  docGroups.find((group) => group.label === label)?.order ?? 99;