# flags 目录说明

节点数据里的 `node.code`（ISO 3166-1 alpha-2 两位代码）会映射到这里的国旗资源：

```ts
{ code: 'hk', region: '香港', count: 23, route: 'IEPL 专线', multiplier: '1x' }
```

## 规则

- 代码**大小写不限**：`hk` / `HK` / `Hk` 都能匹配到 `public/images/flags/hk.svg`。
- 代码必须在下面的清单里存在，否则页面**不画国旗**（也不会出现破图），只显示地区名称。
- 资源来自 [flag-icons](https://github.com/lipis/flag-icons) 的 4:3 SVG 全集，共 271 个，文件名即代码。
- 文件路径规则：`/images/flags/<代码小写>.svg`，由 `src/lib/flag.ts` 统一拼接。
- 聚合类节点（如“全球多地区”“全球 100+ 国家”）没有单一国家，直接不写 `code`。

## 更新方法

```bash
npm i -D flag-icons
node -e "const fs=require('fs');fs.mkdirSync('public/images/flags',{recursive:true});for(const f of fs.readdirSync('node_modules/flag-icons/flags/4x3'))fs.copyFileSync('node_modules/flag-icons/flags/4x3/'+f,'public/images/flags/'+f)"
```

复制后需要同步维护 `src/data/flags.ts` 里的 `FLAG_CODES` 清单（决定哪些代码会被认）。

## 常用对照

| 代码 | 地区 |
| --- | --- |
| `cn` | 中国 |
| `hk` | 香港 |
| `tw` | 台湾 |
| `mo` | 澳门 |
| `jp` | 日本 |
| `kr` | 韩国 |
| `sg` | 新加坡 |
| `my` | 马来西亚 |
| `th` | 泰国 |
| `vn` | 越南 |
| `in` | 印度 |
| `us` | 美国 |
| `gb` | 英国 |
| `de` | 德国 |
| `nl` | 荷兰 |
| `fr` | 法国 |
| `ca` | 加拿大 |
| `au` | 澳大利亚 |

## 亚洲（53）

| 代码 | 地区 | 英文名 |
| --- | --- | --- |
| `ae` | 阿联酋 | United Arab Emirates |
| `af` | 阿富汗 | Afghanistan |
| `am` | 亚美尼亚 | Armenia |
| `az` | 阿塞拜疆 | Azerbaijan |
| `bd` | 孟加拉国 | Bangladesh |
| `bh` | 巴林 | Bahrain |
| `bn` | 文莱 | Brunei Darussalam |
| `bt` | 不丹 | Bhutan |
| `cc` | 科科斯（基林）群岛 | Cocos (Keeling) Islands |
| `cn` | 中国 | China |
| `cx` | 圣诞岛 | Christmas Island |
| `ge` | 格鲁吉亚 | Georgia |
| `hk` | 香港 | Hong Kong |
| `id` | 印度尼西亚 | Indonesia |
| `il` | 以色列 | Israel |
| `in` | 印度 | India |
| `io` | 英属印度洋领地 | British Indian Ocean Territory |
| `iq` | 伊拉克 | Iraq |
| `ir` | 伊朗 | Iran |
| `jo` | 约旦 | Jordan |
| `jp` | 日本 | Japan |
| `kg` | 吉尔吉斯斯坦 | Kyrgyzstan |
| `kh` | 柬埔寨 | Cambodia |
| `kp` | 朝鲜 | North Korea |
| `kr` | 韩国 | South Korea |
| `kw` | 科威特 | Kuwait |
| `kz` | 哈萨克斯坦 | Kazakhstan |
| `la` | 老挝 | Laos |
| `lb` | 黎巴嫩 | Lebanon |
| `lk` | 斯里兰卡 | Sri Lanka |
| `mm` | 缅甸 | Myanmar |
| `mn` | 蒙古 | Mongolia |
| `mo` | 澳门 | Macau |
| `mv` | 马尔代夫 | Maldives |
| `my` | 马来西亚 | Malaysia |
| `np` | 尼泊尔 | Nepal |
| `om` | 阿曼 | Oman |
| `ph` | 菲律宾 | Philippines |
| `pk` | 巴基斯坦 | Pakistan |
| `ps` | 巴勒斯坦领土 | State of Palestine |
| `qa` | 卡塔尔 | Qatar |
| `sa` | 沙特阿拉伯 | Saudi Arabia |
| `sg` | 新加坡 | Singapore |
| `sy` | 叙利亚 | Syria |
| `th` | 泰国 | Thailand |
| `tj` | 塔吉克斯坦 | Tajikistan |
| `tl` | 东帝汶 | Timor-Leste |
| `tm` | 土库曼斯坦 | Turkmenistan |
| `tr` | 土耳其 | Türkiye |
| `tw` | 台湾 | Taiwan |
| `uz` | 乌兹别克斯坦 | Uzbekistan |
| `vn` | 越南 | Vietnam |
| `ye` | 也门 | Yemen |

## 欧洲（57）

| 代码 | 地区 | 英文名 |
| --- | --- | --- |
| `ad` | 安道尔 | Andorra |
| `al` | 阿尔巴尼亚 | Albania |
| `at` | 奥地利 | Austria |
| `ax` | 奥兰群岛 | Aland Islands |
| `ba` | 波斯尼亚和黑塞哥维那 | Bosnia and Herzegovina |
| `be` | 比利时 | Belgium |
| `bg` | 保加利亚 | Bulgaria |
| `by` | 白俄罗斯 | Belarus |
| `ch` | 瑞士 | Switzerland |
| `cy` | 塞浦路斯 | Cyprus |
| `cz` | 捷克 | Czech Republic |
| `de` | 德国 | Germany |
| `dk` | 丹麦 | Denmark |
| `ee` | 爱沙尼亚 | Estonia |
| `es` | 西班牙 | Spain |
| `fi` | 芬兰 | Finland |
| `fo` | 法罗群岛 | Faroe Islands |
| `fr` | 法国 | France |
| `gb` | 英国 | United Kingdom |
| `gb-eng` | 英格兰 | England |
| `gb-nir` | 北爱尔兰 | Northern Ireland |
| `gb-sct` | 苏格兰 | Scotland |
| `gb-wls` | 威尔士 | Wales |
| `gg` | 根西岛 | Guernsey |
| `gi` | 直布罗陀 | Gibraltar |
| `gr` | 希腊 | Greece |
| `hr` | 克罗地亚 | Croatia |
| `hu` | 匈牙利 | Hungary |
| `ie` | 爱尔兰 | Ireland |
| `im` | 马恩岛 | Isle of Man |
| `is` | 冰岛 | Iceland |
| `it` | 意大利 | Italy |
| `je` | 泽西岛 | Jersey |
| `li` | 列支敦士登 | Liechtenstein |
| `lt` | 立陶宛 | Lithuania |
| `lu` | 卢森堡 | Luxembourg |
| `lv` | 拉脱维亚 | Latvia |
| `mc` | 摩纳哥 | Monaco |
| `md` | 摩尔多瓦 | Moldova |
| `me` | 黑山 | Montenegro |
| `mk` | 北马其顿 | North Macedonia |
| `mt` | 马耳他 | Malta |
| `nl` | 荷兰 | Netherlands |
| `no` | 挪威 | Norway |
| `pl` | 波兰 | Poland |
| `pt` | 葡萄牙 | Portugal |
| `ro` | 罗马尼亚 | Romania |
| `rs` | 塞尔维亚 | Serbia |
| `ru` | 俄罗斯 | Russia |
| `se` | 瑞典 | Sweden |
| `si` | 斯洛文尼亚 | Slovenia |
| `sj` | 斯瓦尔巴和扬马延 | Svalbard and Jan Mayen |
| `sk` | 斯洛伐克 | Slovakia |
| `sm` | 圣马力诺 | San Marino |
| `ua` | 乌克兰 | Ukraine |
| `va` | 梵蒂冈 | Holy See |
| `xk` | 科索沃 | Kosovo |

## 非洲（62）

| 代码 | 地区 | 英文名 |
| --- | --- | --- |
| `ao` | 安哥拉 | Angola |
| `bf` | 布基纳法索 | Burkina Faso |
| `bi` | 布隆迪 | Burundi |
| `bj` | 贝宁 | Benin |
| `bw` | 博茨瓦纳 | Botswana |
| `cd` | 刚果（金） | Democratic Republic of the Congo |
| `cf` | 中非共和国 | Central African Republic |
| `cg` | 刚果（布） | Republic of the Congo |
| `ci` | 科特迪瓦 | Côte d'Ivoire |
| `cm` | 喀麦隆 | Cameroon |
| `cv` | 佛得角 | Cabo Verde |
| `dj` | 吉布提 | Djibouti |
| `dz` | 阿尔及利亚 | Algeria |
| `eg` | 埃及 | Egypt |
| `eh` | 西撒哈拉 | Western Sahara |
| `er` | 厄立特里亚 | Eritrea |
| `et` | 埃塞俄比亚 | Ethiopia |
| `ga` | 加蓬 | Gabon |
| `gh` | 加纳 | Ghana |
| `gm` | 冈比亚 | Gambia |
| `gn` | 几内亚 | Guinea |
| `gq` | 赤道几内亚 | Equatorial Guinea |
| `gw` | 几内亚比绍 | Guinea-Bissau |
| `ke` | 肯尼亚 | Kenya |
| `km` | 科摩罗 | Comoros |
| `lr` | 利比里亚 | Liberia |
| `ls` | 莱索托 | Lesotho |
| `ly` | 利比亚 | Libya |
| `ma` | 摩洛哥 | Morocco |
| `mg` | 马达加斯加 | Madagascar |
| `ml` | 马里 | Mali |
| `mr` | 毛里塔尼亚 | Mauritania |
| `mu` | 毛里求斯 | Mauritius |
| `mw` | 马拉维 | Malawi |
| `mz` | 莫桑比克 | Mozambique |
| `na` | 纳米比亚 | Namibia |
| `ne` | 尼日尔 | Niger |
| `ng` | 尼日利亚 | Nigeria |
| `re` | 留尼汪 | Réunion |
| `rw` | 卢旺达 | Rwanda |
| `sc` | 塞舌尔 | Seychelles |
| `sd` | 苏丹 | Sudan |
| `sh` | 圣赫勒拿 | Saint Helena, Ascension and Tristan da Cunha |
| `sh-ac` | 阿森松岛 | Ascension Island |
| `sh-hl` | 圣赫勒拿 | Saint Helena |
| `sh-ta` | 特里斯坦-达库尼亚 | Tristan da Cunha |
| `sl` | 塞拉利昂 | Sierra Leone |
| `sn` | 塞内加尔 | Senegal |
| `so` | 索马里 | Somalia |
| `ss` | 南苏丹 | South Sudan |
| `st` | 圣多美和普林西比 | Sao Tome and Principe |
| `sz` | 斯威士兰 | Eswatini |
| `td` | 乍得 | Chad |
| `tf` | 法属南部领地 | French Southern Territories |
| `tg` | 多哥 | Togo |
| `tn` | 突尼斯 | Tunisia |
| `tz` | 坦桑尼亚 | Tanzania |
| `ug` | 乌干达 | Uganda |
| `yt` | 马约特 | Mayotte |
| `za` | 南非 | South Africa |
| `zm` | 赞比亚 | Zambia |
| `zw` | 津巴布韦 | Zimbabwe |

## 北美洲（38）

| 代码 | 地区 | 英文名 |
| --- | --- | --- |
| `ag` | 安提瓜和巴布达 | Antigua and Barbuda |
| `ai` | 安圭拉 | Anguilla |
| `bb` | 巴巴多斯 | Barbados |
| `bl` | 圣巴泰勒米 | Saint Barthélemy |
| `bm` | 百慕大 | Bermuda |
| `bs` | 巴哈马 | Bahamas |
| `bz` | 伯利兹 | Belize |
| `ca` | 加拿大 | Canada |
| `cr` | 哥斯达黎加 | Costa Rica |
| `cu` | 古巴 | Cuba |
| `dm` | 多米尼克 | Dominica |
| `do` | 多米尼加共和国 | Dominican Republic |
| `gd` | 格林纳达 | Grenada |
| `gl` | 格陵兰 | Greenland |
| `gp` | 瓜德罗普 | Guadeloupe |
| `gt` | 危地马拉 | Guatemala |
| `hn` | 洪都拉斯 | Honduras |
| `ht` | 海地 | Haiti |
| `jm` | 牙买加 | Jamaica |
| `kn` | 圣基茨和尼维斯 | Saint Kitts and Nevis |
| `ky` | 开曼群岛 | Cayman Islands |
| `lc` | 圣卢西亚 | Saint Lucia |
| `mf` | 法属圣马丁 | Saint Martin |
| `mq` | 马提尼克 | Martinique |
| `ms` | 蒙特塞拉特 | Montserrat |
| `mx` | 墨西哥 | Mexico |
| `ni` | 尼加拉瓜 | Nicaragua |
| `pa` | 巴拿马 | Panama |
| `pm` | 圣皮埃尔和密克隆群岛 | Saint Pierre and Miquelon |
| `pr` | 波多黎各 | Puerto Rico |
| `sv` | 萨尔瓦多 | El Salvador |
| `sx` | 荷属圣马丁 | Sint Maarten |
| `tc` | 特克斯和凯科斯群岛 | Turks and Caicos Islands |
| `um` | 美国本土外小岛屿 | United States Minor Outlying Islands |
| `us` | 美国 | United States of America |
| `vc` | 圣文森特和格林纳丁斯 | Saint Vincent and the Grenadines |
| `vg` | 英属维尔京群岛 | Virgin Islands (British) |
| `vi` | 美属维尔京群岛 | Virgin Islands (U.S.) |

## 南美洲（18）

| 代码 | 地区 | 英文名 |
| --- | --- | --- |
| `ar` | 阿根廷 | Argentina |
| `aw` | 阿鲁巴 | Aruba |
| `bo` | 玻利维亚 | Bolivia |
| `bq` | 荷属加勒比区 | Bonaire, Sint Eustatius and Saba |
| `br` | 巴西 | Brazil |
| `cl` | 智利 | Chile |
| `co` | 哥伦比亚 | Colombia |
| `cw` | 库拉索 | Curaçao |
| `ec` | 厄瓜多尔 | Ecuador |
| `fk` | 福克兰群岛 | Falkland Islands |
| `gf` | 法属圭亚那 | French Guiana |
| `gy` | 圭亚那 | Guyana |
| `pe` | 秘鲁 | Peru |
| `py` | 巴拉圭 | Paraguay |
| `sr` | 苏里南 | Suriname |
| `tt` | 特立尼达和多巴哥 | Trinidad and Tobago |
| `uy` | 乌拉圭 | Uruguay |
| `ve` | 委内瑞拉 | Venezuela |

## 大洋洲（25）

| 代码 | 地区 | 英文名 |
| --- | --- | --- |
| `as` | 美属萨摩亚 | American Samoa |
| `au` | 澳大利亚 | Australia |
| `ck` | 库克群岛 | Cook Islands |
| `fj` | 斐济 | Fiji |
| `fm` | 密克罗尼西亚 | Federated States of Micronesia |
| `gu` | 关岛 | Guam |
| `ki` | 基里巴斯 | Kiribati |
| `mh` | 马绍尔群岛 | Marshall Islands |
| `mp` | 北马里亚纳群岛 | Northern Mariana Islands |
| `nc` | 新喀里多尼亚 | New Caledonia |
| `nf` | 诺福克岛 | Norfolk Island |
| `nr` | 瑙鲁 | Nauru |
| `nu` | 纽埃 | Niue |
| `nz` | 新西兰 | New Zealand |
| `pf` | 法属波利尼西亚 | French Polynesia |
| `pg` | 巴布亚新几内亚 | Papua New Guinea |
| `pn` | 皮特凯恩群岛 | Pitcairn |
| `pw` | 帕劳 | Palau |
| `sb` | 所罗门群岛 | Solomon Islands |
| `tk` | 托克劳 | Tokelau |
| `to` | 汤加 | Tonga |
| `tv` | 图瓦卢 | Tuvalu |
| `vu` | 瓦努阿图 | Vanuatu |
| `wf` | 瓦利斯和富图纳 | Wallis and Futuna |
| `ws` | 萨摩亚 | Samoa |

## 南极洲（1）

| 代码 | 地区 | 英文名 |
| --- | --- | --- |
| `gs` | 南乔治亚和南桑威奇群岛 | South Georgia and the South Sandwich Islands |

## 其他（17）

| 代码 | 地区 | 英文名 |
| --- | --- | --- |
| `aq` | 南极洲 | Antarctica |
| `arab` | 阿拉伯国家联盟 | League of Arab States |
| `asean` | 东盟 | Association of Southeast Asian Nations |
| `bv` | 布韦岛 | Bouvet Island |
| `cefta` | 中欧自由贸易区 | Central European Free Trade Agreement |
| `cp` | 克利珀顿岛 | Clipperton Island |
| `dg` | 迪戈加西亚岛 | Diego Garcia |
| `eac` | 东非共同体 | East African Community |
| `es-ct` | 加泰罗尼亚 | Catalonia |
| `es-ga` | 加利西亚 | Galicia |
| `es-pv` | 巴斯克地区 | Basque Country |
| `eu` | 欧盟 | Europe |
| `hm` | 赫德岛和麦克唐纳群岛 | Heard Island and McDonald Islands |
| `ic` | 加那利群岛 | Canary Islands |
| `pc` | 太平洋共同体 | Pacific Community |
| `un` | 联合国 | United Nations |
| `xx` | 未知/占位 | Unknown |
