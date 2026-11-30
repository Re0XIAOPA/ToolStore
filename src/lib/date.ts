/** 把 YYYY-MM-DD 格式化为「2026 年 11 月 30 日」 */
export function formatCnDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`;
}

/** 年月日紧凑格式，用于时间线侧栏 */
export function formatCnDateShort(date: string): { year: string; rest: string } {
  const [year, month, day] = date.split('-');
  return { year, rest: `${Number(month)} 月 ${Number(day)} 日` };
}
