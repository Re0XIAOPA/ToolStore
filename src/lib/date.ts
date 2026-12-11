/** 只取日期部分：`2026-12-01 12:00:06` → `2026-12-01`；已经是纯日期时原样返回 */
export function dateOnly(value: string): string {
  const match = value.trim().match(/^(\d{4}-\d{1,2}-\d{1,2})/);
  return match ? match[1] : value.trim();
}

/** 把 YYYY-MM-DD（或带时分秒的时间戳）格式化为「2026 年 11 月 30 日」，时间部分一律不显示 */
export function formatCnDate(date: string): string {
  const [year, month, day] = dateOnly(date).split('-');
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`;
}

/** 年月日紧凑格式，用于时间线侧栏 */
export function formatCnDateShort(date: string): { year: string; rest: string } {
  const [year, month, day] = dateOnly(date).split('-');
  return { year, rest: `${Number(month)} 月 ${Number(day)} 日` };
}
