/**
 * 资源反馈：跳转 Google 表单并预填「内容标题 / 链接地址 / 频道链接 / 群组链接」。
 * 表单题目顺序固定，entry 编号与题目一一对应，改表单要同步改这里。
 * 频道、群组不是必填项，没有的话统一填「无」，避免提交空值。
 */
const FEEDBACK_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSeFmkJ9aXod2GQG5Qs-oFBJlutIrOPqYt-exbFhlu7HIHABRA/viewform?usp=pp_url';

const ENTRY_TITLE = 'entry.530237701';
const ENTRY_URL = 'entry.1089997770';
const ENTRY_CHANNEL = 'entry.375790332';
const ENTRY_GROUP = 'entry.1259790457';

/** 没有填的内容统一写「无」，表单里不是必填项 */
const EMPTY_AS = '无';

const enc = (v?: string) => encodeURIComponent(v?.trim() || EMPTY_AS);

/** 生成带预填参数的反馈链接 */
export function feedbackHref(
  title: string,
  url: string,
  channel?: string,
  group?: string
): string {
  return [
    FEEDBACK_FORM,
    `${ENTRY_TITLE}=${encodeURIComponent(title)}`,
    `${ENTRY_URL}=${encodeURIComponent(url)}`,
    `${ENTRY_CHANNEL}=${enc(channel)}`,
    `${ENTRY_GROUP}=${enc(group)}`,
  ].join('&');
}
