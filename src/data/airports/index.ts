import type { Airport, LineType, Mark } from '../types';
import { sortByRankThenName } from '../../lib/sort';

import naixi from './naixi';
import tag from './tag';
import kuromis from './kuromis';
import kitty from './kitty';
import ronancat from './ronancat';
import inets from './inets';
import dingji from './dingji';
import fscloud from './fscloud';
import gougou from './gougou';
import kuailei from './kuailei';
import zaoan from './zaoan';
import mitce from './mitce';
import cokecloud from './cokecloud';
import yunan from './yunan';
import yiyuan from './yiyuan';
import falco from './falco';
import rustyun from './rustyun';
import huaxia from './huaxia';
import lemao from './lemao';
import phantom from './phantom';
import cishan from './cishan';
import hywcloud from './hywcloud';
import novonet from './novonet';

/** 线路分类的中文名称 */
export const lineLabels: Record<LineType, string> = {
  dedicated: '专线机场',
  relay: '中转机场',
  direct: '直连机场',
};

/** 筛选顺序按线路优先级：专线 > 中转 > 直连 */
export const lineOrder: LineType[] = ['dedicated', 'relay', 'direct'];

/** 全站默认校对日期：条目里不写 updated 时用它（机场/工具共用一份） */
import { SITE_UPDATED } from '../site';
export { SITE_UPDATED };

/** 没写 logo / mark 时，按名字散列自动取一组渐变色，配置新机场不用再想配什么色 */
const MARK_PALETTE: Array<[string, string]> = [
  ['#4b6cb7', '#182848'],
  ['#f7971e', '#ffd200'],
  ['#11998e', '#38ef7d'],
  ['#654ea3', '#eaafc8'],
  ['#ff5e62', '#ff9966'],
  ['#00c6ff', '#0072ff'],
  ['#f8a5c2', '#e0567e'],
  ['#5f2c82', '#49a09d'],
];

function autoMark(name: string): Mark {
  let hash = 0;
  for (const char of name) hash = (hash * 33 + (char.codePointAt(0) ?? 0)) % 999983;
  const [from, to] = MARK_PALETTE[hash % MARK_PALETTE.length];
  return { text: name.slice(0, 2), from, to };
}

/**
 * 补齐可省字段：分类、校对日期、无 logo 时的字母块配色。
 * 只是补默认值，条目里写过的内容一律原样保留。
 */
function withDefaults(list: Airport[], category: 'paid' | 'free'): Airport[] {
  return list.map((airport) => ({
    ...airport,
    category: airport.category ?? category,
    updated: airport.updated ?? SITE_UPDATED,
    mark: airport.mark ?? (airport.logo ? undefined : autoMark(airport.name)),
    lines: airport.lines ?? [],
  }));
}

// 数据源：这个数组只决定「谁被收录、属于付费还是免费」，不再决定最终顺序。
// 排序在导出时统一交给 sortByRankThenName：
//   1) 写了 rank 的是「常用」，数字越小越靠前（如 naixi = 1）；
//   2) 没写 rank 的走 A-Z 自动排序，英文/数字整体在中文前面，中文按拼音。
// 新增机场：新建 ./slug.ts → 上面 import → 在这里插入即可，位置不再影响排序。
const airportList: Airport[] = [
  naixi,
  tag,
  kuromis,
  kitty,
  ronancat,
  inets,
  dingji,
  fscloud,
  gougou,
  kuailei,
  zaoan,
  mitce,
  cokecloud,
  yunan,
  yiyuan,
  falco,
  rustyun,
  huaxia,
  lemao,
  phantom,
  cishan,
  hywcloud,
  novonet,
];

export const paidAirports: Airport[] = sortByRankThenName(
  withDefaults(
    airportList.filter((airport) => airport.category !== 'free'),
    'paid'
  )
);
export const freeAirports: Airport[] = sortByRankThenName(
  withDefaults(
    airportList.filter((airport) => airport.category === 'free'),
    'free'
  )
);

export const airports: Airport[] = [...paidAirports, ...freeAirports];

export function getAirport(slug: string): Airport | undefined {
  return airports.find((airport) => airport.slug === slug);
}

/** 优惠年付：人工开关，年付折合月价明显划算的机场 */
export function dealAirports(): Airport[] {
  return paidAirports.filter((airport) => airport.deal);
}

export function airportsByLine(line: LineType): Airport[] {
  return paidAirports.filter((airport) => (airport.lines ?? []).includes(line));
}
