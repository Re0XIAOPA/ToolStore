import type { Airport, LineType, Mark } from '../types';
import { sortByBadgeThenRank, sortByRankThenName } from '../../lib/sort';

import goneList from './gone';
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
import peiqian from './peiqian';
import hongxing from './hongxing';
import mujika from './mujika';
import candytally from './candytally';
import liangxinyun from './liangxinyun';
import chuixueyun from './chuixueyun';
import wuguijiasu from './wuguijiasu';
import laogou from './laogou';
import aptvpn from './aptvpn';
import mojie from './mojie';
import hongye from './hongye';
import m78 from './m78';
import yuntu from './yuntu';
import tapcloud from './tapcloud';
import huahaiyun from './huahaiyun';
import shenlong from './shenlong';
import sailing from './sailing';
import xinghuayun from './xinghuayun';
import apex from './apex';
import bbxy from './bbxy';
import yifen from './yifen';
import getcloud from './getcloud';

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

/**
 * 没写 logo / mark 时，按名字散列自动取一组渐变色，配置新机场不用再想配什么色。
 * 共 56 组，按色系排（蓝 → 紫 → 红粉 → 橙金 → 绿青 → 深灰），全部按白字可读挑的深色调。
 * 已有条目都显式写了 mark，加色不会改变现有机场的配色；要加新色直接往后追加。
 */
const MARK_PALETTE: Array<[string, string]> = [
  // 蓝
  ['#4b6cb7', '#182848'],
  ['#00c6ff', '#0072ff'],
  ['#1e3c72', '#2a5298'],
  ['#16222a', '#3a6073'],
  ['#000428', '#004e92'],
  ['#0575e6', '#021b79'],
  ['#2b5876', '#4e4376'],
  ['#2c3e50', '#4ca1af'],
  ['#355c7d', '#6c5b7b'],
  ['#1a2980', '#26d0ce'],
  ['#0f2027', '#2c5364'],
  // 紫
  ['#654ea3', '#eaafc8'],
  ['#5f2c82', '#49a09d'],
  ['#41295a', '#2f0743'],
  ['#8e2de2', '#4a00e0'],
  ['#6a11cb', '#2575fc'],
  ['#4568dc', '#b06ab3'],
  ['#5b247a', '#1bcedf'],
  ['#42275a', '#734b6d'],
  ['#0f0c29', '#302b63'],
  ['#ad5389', '#3c1053'],
  ['#3a1c71', '#d76d77'],
  ['#833ab4', '#fd1d1d'],
  ['#8a2387', '#e94057'],
  // 红 / 粉
  ['#ff5e62', '#ff9966'],
  ['#f8a5c2', '#e0567e'],
  ['#c31432', '#240b36'],
  ['#7b4397', '#dc2430'],
  ['#cb2d3e', '#ef473a'],
  ['#c94b4b', '#4b134f'],
  ['#b24592', '#f15f79'],
  ['#ff6a00', '#ee0979'],
  ['#870000', '#190a05'],
  ['#d31027', '#ea384d'],
  // 橙 / 金
  ['#f7971e', '#ffd200'],
  ['#f12711', '#f5af19'],
  ['#f2994a', '#f2c94c'],
  ['#ffb75e', '#ed8f03'],
  ['#e96443', '#904e95'],
  ['#f46b45', '#eea849'],
  ['#fc4a1a', '#f7b733'],
  // 绿 / 青
  ['#11998e', '#38ef7d'],
  ['#1d976c', '#93f9b9'],
  ['#56ab2f', '#a8e063'],
  ['#00b09b', '#96c93d'],
  ['#134e5e', '#71b280'],
  ['#093028', '#237a57'],
  ['#00467f', '#a5cc82'],
  ['#00b4db', '#0083b0'],
  ['#43cea2', '#185a9d'],
  ['#02aab0', '#00cdac'],
  // 墨色 / 深绿
  ['#360033', '#0b8793'],
  ['#141e30', '#243b55'],
  ['#1f4037', '#99f2c8'],
  ['#485563', '#29323c'],
  ['#232526', '#414345'],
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
// 排序在导出时统一交给 sortByBadgeThenRank：
//   1) 标了 regular（常规/常驻）的排最前，其次是 featured（热门/站长推荐），最后是普通机场；
//   2) 组内先看 showcase（本期精选序号），再看 rank（数字越小越靠前），最后 A-Z。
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
  peiqian,
  hongxing,
  mujika,
  candytally,
  liangxinyun,
  chuixueyun,
  wuguijiasu,
  laogou,
  aptvpn,
  mojie,
  hongye,
  m78,
  yuntu,
  tapcloud,
  huahaiyun,
  shenlong,
  sailing,
  xinghuayun,
  apex,
  bbxy,
  yifen,
  getcloud,
];

/**
 * 已跑路机场：主来源是 ./gone 目录（放在那里就代表停止运营），
 * 额外兼容还留在主目录、只写了 status: 'gone' 的旧数据。
 */
const goneSource: Airport[] = [
  ...goneList,
  ...airportList.filter((airport) => airport.status === 'gone'),
].map((airport) => ({ ...airport, status: 'gone' as const }));

export const goneAirports: Airport[] = sortByRankThenName([
  ...withDefaults(
    goneSource.filter((airport) => airport.category !== 'free'),
    'paid'
  ),
  ...withDefaults(
    goneSource.filter((airport) => airport.category === 'free'),
    'free'
  ),
]);

export const paidAirports: Airport[] = sortByBadgeThenRank(
  withDefaults(
    airportList.filter((airport) => airport.category !== 'free' && airport.status !== 'gone'),
    'paid'
  )
);
export const freeAirports: Airport[] = sortByRankThenName(
  withDefaults(
    airportList.filter((airport) => airport.category === 'free' && airport.status !== 'gone'),
    'free'
  )
);

/** 正常运营的机场（不含已跑路） */
export const airports: Airport[] = [...paidAirports, ...freeAirports];

/** 全部机场，含已跑路；详情页静态路由要靠它，否则跑路页会 404 */
export const allAirports: Airport[] = [...airports, ...goneAirports];

export function getAirport(slug: string): Airport | undefined {
  return allAirports.find((airport) => airport.slug === slug);
}

/** 特惠年付：人工开关，年付折合月价明显划算的机场 */
export function dealAirports(): Airport[] {
  return paidAirports.filter((airport) => airport.deal);
}

export function airportsByLine(line: LineType): Airport[] {
  return paidAirports.filter((airport) => (airport.lines ?? []).includes(line));
}
