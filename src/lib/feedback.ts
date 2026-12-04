/**
 * 资源反馈：跳转 Google 表单并预填「内容标题 + 链接地址」。
 * 表单题目顺序固定，entry 编号与题目一一对应，改表单要同步改这里。
 */
const FEEDBACK_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSeFmkJ9aXod2GQG5Qs-oFBJlutIrOPqYt-exbFhlu7HIHABRA/viewform?usp=pp_url';

const ENTRY_TITLE = 'entry.530237701';
const ENTRY_URL = 'entry.1089997770';

/** 生成带预填参数的反馈链接（标题、链接都做 encodeURIComponent） */
export function feedbackHref(title: string, url: string): string {
  return `${FEEDBACK_FORM}&${ENTRY_TITLE}=${encodeURIComponent(title)}&${ENTRY_URL}=${encodeURIComponent(url)}`;
}
