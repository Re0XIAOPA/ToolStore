import type { Airport } from '../../types';

import baipiao from './baipiao';
import magicat from './magicat';
import needay from './needay';
import xiaofeiyun from './xiaofeiyun';
import xingclouds from './xingclouds';

/**
 * 已跑路机场：放在这个目录就是「停止运营」。
 * 主索引会统一补 status: 'gone'，文件里不用重复写。
 * 机场恢复运营：把文件移回 ../ 并在主索引 airportList 里 import，删掉 goneNote。
 */
const goneList: Airport[] = [baipiao, magicat, needay, xiaofeiyun, xingclouds];

export default goneList;
