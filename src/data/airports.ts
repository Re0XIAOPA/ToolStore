/**
 * 机场数据入口（barrel）：页面统一从这里 import，数据本体按 slug 拆在 ./airports/ 下。
 * 展示顺序只由 ./airports/index.ts 里的 airportList 决定。
 */
export * from './airports/index';

