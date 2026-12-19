import fs from 'node:fs';
import path from 'node:path';
import type { Mark } from './types';
import { autoMark } from './mark-palette';
import { resolveTags, type Tag } from './tags';

/**
 * 资源数据源：和「网址导航」分开放，因为这几类的性质不一样——不是「每天要打开的网站」，
 * 而是「一次性来找东西」的目录：买服务器、下镜像、找绿色版、买卡接码。
 *
 * 页面也因此换了版式：导航页是分类药丸 + 卡片网格，这里是一列一列的行式清单，
 * 一个组一张表，找东西靠扫，不靠筛。
 *
 * 图标仍然复用 public/images/software/nav/ 下的 <slug>.png|svg|webp，与导航共用一套图。
 */
interface RawItem {
  name: string;
  desc: string;
  url: string;
  slug: string;
  /** 角标 id，对应 tags.ts 里的字典 */
  tags?: string[];
  /** 浏览器扩展：三家商店的详情页直链，页面按 UA 选一条；都没命中就用 url（官网） */
  stores?: StoreLinks;
}

/** 组内的小标题，比如 VPS 的「国内云 / 海外云」、系统镜像的「Windows / Linux」 */
interface RawSection {
  id: string;
  label: string;
  items: RawItem[];
}

interface RawGroup {
  id: string;
  /** 组标题，页面 h2 */
  title: string;
  /** 英文小字，压在标题上方，跟全站 eyebrow 同一套用法 */
  kicker: string;
  subtitle: string;
  /** 顶部提示条；只有需要提醒风险或用法时才写 */
  note?: { tone: 'info' | 'warn'; text: string };
  /** 底部一句注解 */
  footnote?: string;
  sections: RawSection[];
}

const raw: RawGroup[] = [
  {
    id: 'vps',
    title: '云服务器',
    kicker: 'Hosting',
    subtitle: '云主机、独立服务器与面板工具。挑厂先看口碑和续费价，别只被首年折扣带走。',
    note: {
      tone: 'info',
      text: '国内云要备案，海外云不用但延迟看线路；买之前先确认续费价、退款政策和是否支持支付宝。',
    },
    sections: [
      {
        id: 'cn',
        label: '国内云',
        items: [
          { name: '阿里云', desc: '国内份额最大的云，活动机便宜', url: 'https://www.aliyun.com/', slug: 'aliyun' },
          { name: '腾讯云', desc: '轻量应用服务器性价比高', url: 'https://cloud.tencent.com/', slug: 'tencentcloud' },
          { name: '华为云', desc: '政企向，备案与合规齐全', url: 'https://www.huaweicloud.com/', slug: 'huaweicloud' },
          { name: '火山引擎', desc: '字节旗下云，新用户折扣多', url: 'https://www.volcengine.com/', slug: 'volcengine' },
          { name: '京东云', desc: '电商场景偏多，常有试用机', url: 'https://www.jdcloud.com/', slug: 'jdcloud' },
          { name: 'UCloud', desc: '中立云，按量计费灵活', url: 'https://www.ucloud.cn/', slug: 'ucloud' },
        ],
      },
      {
        id: 'global',
        label: '海外云',
        items: [
          { name: 'AWS Lightsail', desc: '亚马逊入门款，固定月费', url: 'https://aws.amazon.com/lightsail/', slug: 'lightsail' },
          { name: 'Google Cloud', desc: '长期免费额度，e2-micro 够用', url: 'https://cloud.google.com/', slug: 'gcloud' },
          { name: 'Microsoft Azure', desc: '微软云，学生额度友好', url: 'https://azure.microsoft.com/', slug: 'azure' },
          { name: 'Oracle Cloud 免费层', desc: '永久免费 ARM 实例，抢得到就香', url: 'https://www.oracle.com/cloud/free/', slug: 'oraclefree', tags: ['free'] },
          { name: 'DigitalOcean', desc: '文档最好的海外云', url: 'https://www.digitalocean.com/', slug: 'digitalocean' },
          { name: 'Vultr', desc: '按小时计费，机房多', url: 'https://www.vultr.com/', slug: 'vultr' },
          { name: 'Hetzner', desc: '欧洲性价比之王，独服也便宜', url: 'https://www.hetzner.com/', slug: 'hetzner' },
        ],
      },
      {
        id: 'budget',
        label: '性价比',
        items: [
          { name: '搬瓦工', desc: 'CN2 GIA 线路，老牌稳定', url: 'https://bandwagonhost.com/', slug: 'bandwagonhost' },
          { name: 'RackNerd', desc: '年付十几美元的美国小鸡', url: 'https://www.racknerd.com/', slug: 'racknerd' },
          { name: 'CloudCone', desc: '按小时计费的低价美国机', url: 'https://cloudcone.com/', slug: 'cloudcone' },
          { name: 'BuyVM', desc: '卢森堡 / 拉斯维加斯，抗投诉', url: 'https://buyvm.net/', slug: 'buyvm' },
          { name: 'Netcup', desc: '德国老牌，配置给得足', url: 'https://www.netcup.com/en/', slug: 'netcup' },
          { name: 'Contabo', desc: '大内存大盘，欧洲机房', url: 'https://contabo.com/en/', slug: 'contabo' },
          { name: '天霆网络', desc: '国内小厂，年付便宜的轻量机', url: 'https://www.ttdns.com/', slug: 'ttdns', tags: ['zh'] },
          { name: '糖糕云', desc: '国内商家，独立 IP 与轻量套餐', url: 'https://www.tanggaoyun.com/', slug: 'tanggaoyun', tags: ['zh'] },
          { name: '简幻欢', desc: '免费开 Minecraft 服务器的面板', url: 'https://simpfun.cn/', slug: 'simpfun', tags: ['free', 'zh'] },
          { name: 'Ocent 云计算', desc: '国内新商家，年付价格压得低', url: 'https://ocent.net/', slug: 'ocent', tags: ['zh'] },
          { name: '雨云', desc: '游戏云与建站机，面板好上手', url: 'https://www.rainyun.com/', slug: 'rainyun', tags: ['zh'] },
          { name: '浪浪云', desc: '国内小厂，按量与年付都有', url: 'https://langlangy.cn/', slug: 'langlangy', tags: ['zh'] },
          { name: 'AkileCloud', desc: '海外节点，按量计费的小鸡', url: 'https://akile.ai/', slug: 'akile' },
          { name: 'QVPS', desc: '海外低价机，开一台练手够用', url: 'https://console.qvps.top/', slug: 'qvps' },
        ],
      },
      {
        id: 'panel',
        label: '面板与工具',
        items: [
          { name: '宝塔面板', desc: '国内最常见的服务器面板', url: 'https://www.bt.cn/', slug: 'bt', tags: ['zh'] },
          { name: '1Panel', desc: '现代化开源面板，容器优先', url: 'https://1panel.cn/', slug: '1panel', tags: ['open-source', 'zh'] },
          { name: 'FinalShell', desc: '国产 SSH 与文件传输客户端', url: 'https://www.hostbuf.com/', slug: 'finalshell', tags: ['zh'] },
          { name: 'Termius', desc: '跨平台 SSH，多设备同步', url: 'https://termius.com/', slug: 'termius' },
        ],
      },
    ],
  },
  {
    id: 'iso',
    title: '系统镜像',
    kicker: 'System Images',
    subtitle: '官方原版、镜像站、写盘与 PE 工具。装之前先丢进虚拟机跑一遍，别拿主力机直接试。',
    note: {
      tone: 'warn',
      text: '只认官方站点与官方校验码。第三方网盘、修改版镜像、去除组件的「精简系统」一律不建议装到有数据或要登录账号的机器上。',
    },
    sections: [
      {
        id: 'windows-official',
        label: 'Windows 官方',
        items: [
          { name: '微软官方映像', desc: '官方 ISO 与安装助手下载', url: 'https://www.microsoft.com/software-download/', slug: 'microsoftiso' },
          { name: 'UUP dump', desc: '从微软服务器合成最新原版 ISO', url: 'https://uupdump.net/', slug: 'uupdump' },
        ],
      },
      {
        id: 'windows-mirror',
        label: 'Windows 镜像站',
        items: [
          { name: 'ISOLib', desc: '本站自建的镜像索引，版本与校验码齐全', url: 'https://isolib.toolstd.cn/', slug: 'isolib', tags: ['zh'] },
          { name: 'MSDN ITellYou', desc: '老站，经典原版镜像与校验码', url: 'https://msdn.itellyou.cn/', slug: 'itellyou', tags: ['zh'] },
          { name: 'MSDN i tell you', desc: '新站，镜像与工具更全', url: 'https://next.itellyou.cn/', slug: 'nextitellyou', tags: ['zh'] },
          { name: 'helloWindows', desc: '原版系统与 Office 下载', url: 'https://hellowindows.net/', slug: 'hellowindows', tags: ['zh'] },
          { name: '系统库', desc: '多版本 Windows 与 Office 镜像', url: 'https://www.xitongku.com/', slug: 'xitongku', tags: ['zh'] },
          { name: 'imsdn', desc: '原版镜像，带校验与安装说明', url: 'https://www.imsdn.cn/', slug: 'imsdn', tags: ['zh'] },
          { name: 'MSDN sjjzm', desc: '镜像站，版本齐全更新快', url: 'https://msdn.sjjzm.com/', slug: 'sjjzm', tags: ['zh'] },
          { name: 'SysMini', desc: '原版系统与 PE 镜像下载', url: 'https://www.sysmini.com/', slug: 'sysmini', tags: ['zh'] },
        ],
      },
      {
        id: 'macos',
        label: 'macOS',
        items: [
          { name: 'Apple macOS 下载', desc: '官方 macOS 安装器与版本说明', url: 'https://support.apple.com/102662', slug: 'macosdownload' },
          { name: 'Mist', desc: '自动下载各版本 macOS 安装包', url: 'https://github.com/ninxsoft/Mist', slug: 'mist', tags: ['open-source'] },
          { name: 'ipsw.me', desc: 'iPhone / iPad 各版本固件查询下载', url: 'https://ipsw.me/', slug: 'ipsw' },
          { name: 'sysin', desc: 'macOS 各版本原版镜像归档', url: 'https://sysin.org/', slug: 'sysin', tags: ['zh'] },
        ],
      },
      {
        id: 'linux',
        label: 'Linux',
        items: [
          { name: 'Ubuntu', desc: '上手门槛最低的桌面与服务器发行版', url: 'https://ubuntu.com/download', slug: 'ubuntu' },
          { name: 'Debian', desc: '稳定的老派根基，衍生版一大堆', url: 'https://www.debian.org/download', slug: 'debian' },
          { name: 'Fedora', desc: '新技术尝鲜，GNOME 体验好', url: 'https://fedoraproject.org/workstation/download', slug: 'fedora' },
          { name: 'Arch Linux', desc: '滚动更新，装一次学一辈子', url: 'https://archlinux.org/download/', slug: 'arch' },
          { name: 'Linux Mint', desc: '从 Windows 过来最不拧巴', url: 'https://linuxmint.com/download.php', slug: 'mint' },
          { name: 'Rocky Linux', desc: 'RHEL 的社区替代，跑服务器用', url: 'https://rockylinux.org/download', slug: 'rocky' },
        ],
      },
      {
        id: 'usb',
        label: '写盘工具',
        items: [
          { name: '媒体创建工具', desc: '微软官方，只能做最新正式版', url: 'https://www.microsoft.com/software-download/', slug: 'mct' },
          { name: 'Rufus', desc: 'Windows 下最稳的写盘工具', url: 'https://rufus.ie/', slug: 'rufus' },
          { name: 'Ventoy', desc: '多合一启动盘，镜像直接拷', url: 'https://www.ventoy.net/', slug: 'ventoy', tags: ['open-source'] },
          { name: 'balenaEtcher', desc: '跨平台写盘，三个系统都能用', url: 'https://etcher.balena.io/', slug: 'etcher', tags: ['open-source'] },
        ],
      },
      {
        id: 'pe',
        label: 'PE 工具箱',
        items: [
          { name: '微PE', desc: '无广告无捆绑，装机维护首选', url: 'https://www.wepe.com.cn/', slug: 'wepe', tags: ['zh'] },
          { name: 'FirPE', desc: '界面好看，老机器兼容性好', url: 'https://www.fir-pe.com/', slug: 'firpe', tags: ['zh'] },
          { name: 'AMpe', desc: '纯净无广告，可塞进 Ventoy', url: 'https://www.amwin.cn/sort/7', slug: 'ampe', tags: ['zh'] },
          { name: 'Edgeless', desc: '插件化 PE，能当迷你系统用', url: 'https://home.edgeless.top/', slug: 'edgeless', tags: ['zh'] },
        ],
      },
    ],
  },
  {
    id: 'crack',
    title: '破解资源',
    kicker: 'Cracked & Portable',
    subtitle: '只收破解与绿色精简软件相关的站：激活码、补丁与整合下载。',
    note: {
      tone: 'warn',
      text: '文件都在第三方站上，本站不托管、不转存、不担保。下载前自己核对来源，装之前过一遍杀毒；涉及账号、支付、公司电脑的一律别用。',
    },
    footnote: '本站仅提供跳转链接，不对第三方站点的内容、可用性与隐私策略负责。',
    sections: [
      {
        id: 'activate',
        label: '破解激活',
        items: [
          { name: 'jetbra.in', desc: 'JetBrains 系列的测试激活码页', url: 'https://3.jetbra.in/', slug: 'jetbra' },
          { name: '软仓', desc: '国产软件与设计工具的整合下载', url: 'https://ruancang.net/', slug: 'ruancang', tags: ['zh'] },
          { name: 'ckey.run', desc: '各类软件的激活码与补丁整理', url: 'https://ckey.run/', slug: 'ckey', tags: ['zh'] },
          { name: '奇迹秀工具箱', desc: '设计师工具、插件与特效合集', url: 'https://www.qijishow.com/down/index', slug: 'qijishow', tags: ['zh'] },
        ],
      },
    ],
  },
  {
    id: 'virtual',
    title: '虚拟服务',
    kicker: 'Virtual Services',
    subtitle: '礼品卡、接码与虚拟卡。都跟账号和钱有关，先看对方口碑与规则，再决定要不要绑自己的主账号。',
    note: {
      tone: 'warn',
      text: '这类服务随时可能改规则或跑路，别在里面压余额；接码用的号码可能被回收，不要拿来注册以后还要长期登录的账号。',
    },
    sections: [
      {
        id: 'key',
        label: '密钥与礼品卡',
        items: [
          { name: 'Eneba', desc: '游戏与礼品卡交易市场', url: 'https://www.eneba.com/', slug: 'eneba' },
          { name: 'Kinguin', desc: '软件与游戏密钥市场', url: 'https://www.kinguin.net/', slug: 'kinguin' },
          { name: 'Apple 礼品卡', desc: '各区 App Store 充值卡', url: 'https://www.apple.com/shop/gift-cards', slug: 'applegift' },
          { name: '亚马逊礼品卡', desc: '美区电商通用充值卡', url: 'https://www.amazon.com/gift-cards', slug: 'amazoncard' },
        ],
      },
      {
        id: 'sms',
        label: '接码平台',
        items: [
          { name: 'SMS-Activate', desc: '海外短信接码，按服务挑号', url: 'https://sms-activate.io/', slug: 'smsactivate' },
          { name: '5SIM', desc: '按国家与平台接码', url: 'https://5sim.net/', slug: 'fivesim' },
        ],
      },
      {
        id: 'card',
        label: '虚拟卡',
        items: [
          { name: 'WildCard', desc: '虚拟信用卡，付海外订阅用', url: 'https://bewildcard.com/', slug: 'wildcard', tags: ['zh'] },
        ],
      },
    ],
  },
  {
    id: 'ext',
    title: '浏览器扩展',
    kicker: 'Extensions',
    subtitle: '每天都要用的那一批：去广告、翻译、深色、脚本、Steam 辅助。点名称直接打开你当前浏览器那家商店的扩展页。',
    note: {
      tone: 'info',
      text: '按浏览器直达商店详情页：Edge 去微软加载项、Chrome 去应用商店、Firefox 去 AMO；这家商店没收录的（比如 uBlock Origin 已从 Chrome 下架）落到官网。GreasyFork、脚本猫脚本库是网站，直接进站搜。',
    },
    sections: [
      {
        id: 'core',
        label: '拦截与阅读',
        items: [
          {
            name: 'uBlock Origin',
            desc: '开源去广告，内存占用小；Chrome 已下架，那边用 Lite',
            url: 'https://ublockorigin.com/',
            slug: 'ublockorigin',
            stores: {
              edge: 'https://microsoftedge.microsoft.com/addons/detail/ublock-origin/odfafepnkmbhccpbejgmiehpchacaeak',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/ublock-origin/',
            },
            tags: ['open-source'],
          },
          {
            name: 'uBlock Origin Lite',
            desc: 'MV3 版的 uBO，Chrome 上就装这个',
            url: 'https://ublockorigin.com/',
            slug: 'ublockoriginlite',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/ddkjiahejlhfcafbddmgiahcphecmpfh',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/ublock-origin-lite/cimighlppcgcoapaliogpjjdehbnofhn',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/ublock-origin-lite/',
            },
            tags: ['open-source'],
          },
          {
            name: 'AdGuard',
            desc: '拦广告也拦跟踪，不想调规则就它',
            url: 'https://adguard.com/zh_cn/adguard-browser-extension/overview.html',
            slug: 'adguard',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/adguard-adblocker/bgnkhhnnamicmpeenaelnjfhikgbkllg',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/adguard-adblocker/pdffkfellgipmhklpdmokmckkkfcopbh',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/adguard-adblocker/',
            },
            tags: ['open-source'],
          },
          {
            name: '沉浸式翻译',
            desc: '双语对照，网页、PDF、字幕都能翻',
            url: 'https://immersivetranslate.com/',
            slug: 'immersivetranslate',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/bpoadfkcbjbfhfodiogcnhhhpibjhbnh',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/amkbmndfnliijdhojkpoglbnaaahippg',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/immersive-translate/',
            },
            tags: ['zh'],
          },
          {
            name: 'Dark Reader',
            desc: '全站深色，夜里看不刺眼',
            url: 'https://darkreader.org/',
            slug: 'darkreader',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/eimadpbcbfnmbkopoojfekhnkhdbieeh',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/dark-reader/ifoakfbpdcdoeenechcleahebpibofpc',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/darkreader/',
            },
            tags: ['open-source'],
          },
          {
            name: '简悦 SimpRead',
            desc: '网页洗成阅读模式，只留正文',
            url: 'https://simpread.ksria.cn/',
            slug: 'simpread',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/simpread-reader-view/ijllcpnolfcooahcekpamkbidhejabll',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/clgdhlhfiocphghdkdbgdlmfaafccfmc',
            },
            tags: ['zh'],
          },
        ],
      },
      {
        id: 'script',
        label: '脚本管理器与脚本库',
        items: [
          {
            name: 'Tampermonkey',
            desc: '用户脚本管理器，装脚本的第一步',
            url: 'https://www.tampermonkey.net/',
            slug: 'tampermonkey',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/dhdgffkkebhmkfjojejmpbldmpobfkfo',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/iikmkjmpaadaobahmlepeloendndfphd',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/tampermonkey/',
            },
          },
          {
            name: '脚本猫 ScriptCat',
            desc: '国产脚本管理器，兼容油猴脚本',
            url: 'https://scriptcat.org/',
            slug: 'scriptcat',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/scriptcat/ndcooeababalnlpkfedmmbbbgkljhpjf',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/scriptcat/liilgpjgabokdklappibcjfablkpcekh',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/scriptcat/',
            },
            tags: ['zh'],
          },
          { name: 'GreasyFork', desc: '油猴脚本仓库，按站点找现成的', url: 'https://greasyfork.org/zh-CN', slug: 'greasyfork', tags: ['zh'] },
          { name: '脚本猫脚本库', desc: '脚本猫自己的脚本商店', url: 'https://scriptcat.org/search', slug: 'scriptcatstore', tags: ['zh'] },
        ],
      },
      {
        id: 'tools',
        label: '顺手工具',
        items: [
          {
            name: 'Bitwarden',
            desc: '开源密码库，多端同步',
            url: 'https://bitwarden.com/download/',
            slug: 'bitwarden',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/bitwarden-free-password-m/nngceckbapebfimnlniiiahkandclblb',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/bitwarden-free-password/jbkfoedolllekgbhcbcoahefnbanhhlh',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/bitwarden-password-manager/',
            },
            tags: ['open-source'],
          },
          {
            name: 'SingleFile',
            desc: '整页存成一个 HTML，离线也能看',
            url: 'https://www.getsinglefile.com/',
            slug: 'singlefile',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/mpiodijhokgodhhofbcjdecpffjipkle',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/singlefile/efnbkdcfmcmnhlkaijjjmhjjgladedno',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/single-file/',
            },
            tags: ['open-source'],
          },
          {
            name: 'SponsorBlock',
            desc: '自动跳过视频里的赞助片段',
            url: 'https://sponsor.ajay.app/',
            slug: 'sponsorblock',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/mnjggcdmjocbbbhaepdhchncahnbgone',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/sponsorblock-for-youtube-/mbmgnelfcpoecdepckhlhegpcehmpmji',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/sponsorblock/',
            },
            tags: ['open-source'],
          },
          {
            name: 'Augmented Steam',
            desc: 'Steam 商店页加史低、各区价格，一键跳第三方比价',
            url: 'https://augmentedsteam.com/',
            slug: 'augmentedsteam',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/dnhpnfgdlenaccegplpojghhmaamnnfp',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/augmented-steam/dnpjkgmekpilchdgolfifobohlohlioc',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/augmented-steam/',
            },
            tags: ['open-source'],
          },
          {
            name: 'SteamDB',
            desc: 'Steam 商店页直接显示史低、在线人数，点一下跳 SteamDB',
            url: 'https://steamdb.info/extension/',
            slug: 'steamdb',
            stores: {
              chrome: 'https://chromewebstore.google.com/detail/steam-database/kdbmhfkmnlmbkgbabkdealhhbfhlmmon',
              edge: 'https://microsoftedge.microsoft.com/addons/detail/steam-database/hjknpdomhlodgaebegjopkmfafjpbblg',
              firefox: 'https://addons.mozilla.org/zh-CN/firefox/addon/steam-database/',
            },
          },
        ],
      },
    ],
  },
];

const ICON_DIR = '/images/software/nav';

/** 商店详情页：三家商店各有一条地址，页面按 UA 选一条，选不到就落回官网 */
export interface StoreLinks {
  chrome?: string;
  edge?: string;
  firefox?: string;
}

export interface ResourceItem {
  name: string;
  desc: string;
  /** 官方站点；也是「当前浏览器那家商店没收录」时的兜底地址 */
  url: string;
  logo?: string;
  mark?: Mark;
  tags?: Tag[];
  stores?: StoreLinks;
}

export interface ResourceSection {
  id: string;
  label: string;
  items: ResourceItem[];
}

export interface ResourceGroup {
  id: string;
  title: string;
  kicker: string;
  subtitle: string;
  note?: { tone: 'info' | 'warn'; text: string };
  footnote?: string;
  sections: ResourceSection[];
  count: number;
}

const iconFor = (slug: string): string | undefined => {
  for (const ext of ['png', 'svg', 'webp']) {
    const rel = `${ICON_DIR}/${slug}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), 'public', rel))) return rel;
  }
  return undefined;
};

export const resourceGroups: ResourceGroup[] = raw.map((group) => {
  const sections = group.sections.map((section) => ({
    id: section.id,
    label: section.label,
    items: section.items.map(({ name, desc, url, slug, tags, stores }): ResourceItem => {
      const logo = iconFor(slug);
      return { name, desc, url, logo, mark: logo ? undefined : autoMark(name), tags: tags?.length ? resolveTags(tags) : undefined, stores };
    }),
  }));

  return {
    id: group.id,
    title: group.title,
    kicker: group.kicker,
    subtitle: group.subtitle,
    note: group.note,
    footnote: group.footnote,
    sections,
    count: sections.reduce((total, section) => total + section.items.length, 0),
  };
});

export const resourceCount = resourceGroups.reduce((total, group) => total + group.count, 0);
