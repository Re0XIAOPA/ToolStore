import type { Airport, LineType, Mark } from '../types';
import { sortByBadgeThenRank, sortByRankThenName } from '../../lib/sort';

import goneList from './gone';
import naixi from './naixi';
import luwu from './luwu';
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
import liltpupu from './liltpupu';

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

import { autoMark } from '../mark-palette';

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
  luwu,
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
  liltpupu,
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
