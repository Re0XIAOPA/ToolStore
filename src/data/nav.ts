import fs from 'node:fs';
import path from 'node:path';
import type { NavCategory, NavItem } from './types';
import { autoMark } from './mark-palette';

/**
 * 导航数据源：只写「分类 / 子类 / 名称 / 一句话用途 / 网址 / 图标文件名」。
 * 图标文件放在 public/images/software/nav/<slug>.png|svg，存在就挂，缺失自动回落到彩色字母块，
 * 因此这里不需要手写 logo 与配色。
 */
interface RawItem {
  name: string;
  desc: string;
  url: string;
  slug: string;
  sub: string;
}

interface RawCategory {
  id: string;
  title: string;
  subtitle: string;
  subs: Array<{ id: string; label: string }>;
  items: RawItem[];
}

const raw: RawCategory[] = [
  {
    id: 'ai',
    title: 'AI',
    subtitle: '对话、生成与检索，常用的人工智能服务。',
    subs: [
      { id: 'text', label: '文本' },
      { id: 'code', label: '编程' },
      { id: 'vision', label: '视觉' },
    ],
    items: [
      { name: 'ChatGPT', desc: 'OpenAI 对话助手', url: 'https://chatgpt.com/', slug: 'chatgpt', sub: 'text' },
      { name: 'Gemini', desc: 'Google 多模态 AI', url: 'https://gemini.google.com/', slug: 'gemini', sub: 'text' },
      { name: 'Claude', desc: 'Anthropic 长文本助手', url: 'https://claude.ai/', slug: 'claude', sub: 'text' },
      { name: 'Perplexity', desc: '带引用的 AI 搜索', url: 'https://www.perplexity.ai/', slug: 'perplexity', sub: 'text' },
      { name: 'Copilot', desc: 'Microsoft AI 助手', url: 'https://copilot.microsoft.com/', slug: 'copilot', sub: 'text' },
      { name: 'DeepSeek', desc: '深度求索的对话与推理模型', url: 'https://www.deepseek.com/', slug: 'deepseek', sub: 'text' },
      { name: 'Kimi', desc: '月之暗面，长文本助手', url: 'https://www.kimi.com/', slug: 'kimi', sub: 'text' },
      { name: '千问', desc: '阿里通义千问', url: 'https://www.qianwen.com/', slug: 'qianwen', sub: 'text' },
      { name: '豆包', desc: '字节跳动的对话助手', url: 'https://www.doubao.com/', slug: 'doubao', sub: 'text' },
      { name: 'DeepSeek Harness', desc: 'DeepSeek 智能体工作台', url: 'https://www.deepseek.com/harness/', slug: 'harness', sub: 'code' },
      { name: 'BigModel', desc: '智谱 GLM 开放平台', url: 'https://bigmodel.cn/', slug: 'bigmodel', sub: 'code' },
      { name: 'MiMo', desc: '小米 MiMo 大模型', url: 'https://mimo.xiaomi.com/zh/', slug: 'mimo', sub: 'code' },
      { name: 'Cursor', desc: '内置 AI 的代码编辑器', url: 'https://cursor.com/', slug: 'cursor', sub: 'code' },
      { name: 'GitHub Copilot', desc: 'GitHub 的补全与代码助手', url: 'https://github.com/features/copilot', slug: 'githubcopilot', sub: 'code' },
      { name: 'Midjourney', desc: 'AI 图像生成', url: 'https://www.midjourney.com/', slug: 'midjourney', sub: 'vision' },
      { name: 'MiniMax', desc: '对话、语音与视频生成', url: 'https://minimax.cn/', slug: 'minimax', sub: 'vision' },
      { name: '可灵 AI', desc: '快手可灵，图生视频与数字人', url: 'https://klingai.com/', slug: 'kling', sub: 'vision' },
      { name: '海螺 AI', desc: 'MiniMax 的视频与语音生成', url: 'https://hailuoai.video/', slug: 'hailuo', sub: 'vision' },
    ],
  },
  {
    id: 'email',
    title: '电子邮件',
    subtitle: '个人主力信箱、域名邮箱、自建邮局、发信 API、营销订阅、临时邮箱与隐私别名，一条链路收全。',
    subs: [
      { id: 'mainbox', label: '常用邮箱' },
      { id: 'domain', label: '域名邮箱' },
      { id: 'selfhost', label: '自建邮局' },
      { id: 'api', label: '发信 API' },
      { id: 'edm', label: '营销 EDM' },
      { id: 'temp', label: '临时邮箱' },
      { id: 'alias', label: '别名转发' },
    ],
    items: [
      { name: 'Gmail', desc: 'Google 个人邮箱', url: 'https://mail.google.com/mail', slug: 'gmail', sub: 'mainbox' },
      { name: 'Outlook', desc: '微软个人邮箱', url: 'https://outlook.live.com/', slug: 'outlook', sub: 'mainbox' },
      { name: 'Proton Mail', desc: '瑞士端到端加密邮箱', url: 'https://proton.me/mail', slug: 'protonmail', sub: 'mainbox' },
      { name: 'iCloud Mail', desc: '苹果生态原生邮箱', url: 'https://www.icloud.com/mail', slug: 'icloud', sub: 'mainbox' },
      { name: 'QQ 邮箱', desc: '腾讯个人邮箱', url: 'https://mail.qq.com/', slug: 'qqmail', sub: 'mainbox' },
      { name: '网易 163 邮箱', desc: '网易个人邮箱', url: 'https://mail.163.com/', slug: 'mail163', sub: 'mainbox' },
      { name: 'Google Workspace', desc: '企业邮与协同办公标准', url: 'https://workspace.google.com/', slug: 'gworkspace', sub: 'domain' },
      { name: 'Microsoft 365', desc: '企业级 Exchange 邮件', url: 'https://www.microsoft.com/microsoft-365', slug: 'm365', sub: 'domain' },
      { name: 'Zoho Mail', desc: '免费版支持自定义域名', url: 'https://www.zoho.com/mail/', slug: 'zoho', sub: 'domain' },
      { name: 'Cloudflare Email Routing', desc: '免费无限别名，只转发不发信', url: 'https://developers.cloudflare.com/email-routing/', slug: 'cfemail', sub: 'domain' },
      { name: '飞书邮箱', desc: '字节企业邮箱，含免费版', url: 'https://www.feishu.cn/product/email', slug: 'larkmail', sub: 'domain' },
      { name: '腾讯企业邮', desc: '国内企业托管邮箱', url: 'https://exmail.qq.com/', slug: 'exmail', sub: 'domain' },
      { name: '阿里企业邮', desc: '阿里云企业邮箱', url: 'https://mail.aliyun.com/', slug: 'aliyunmail', sub: 'domain' },
      { name: 'Stalwart Mail Server', desc: 'Rust 写的高性能全能邮局', url: 'https://stalw.art/', slug: 'stalwart', sub: 'selfhost' },
      { name: 'Mailcow', desc: 'Docker 化开源邮件套件', url: 'https://mailcow.email/', slug: 'mailcow', sub: 'selfhost' },
      { name: 'iRedMail', desc: '老牌开源邮件服务器方案', url: 'https://www.iredmail.org/', slug: 'iredmail', sub: 'selfhost' },
      { name: 'Poste.io', desc: '容器化部署，带 Web 后台', url: 'https://poste.io/', slug: 'poste', sub: 'selfhost' },
      { name: 'Postal', desc: '开源自建的事务性发信平台', url: 'https://docs.postalserver.io/', slug: 'postal', sub: 'selfhost' },
      { name: 'Amazon SES', desc: 'AWS 底层发信，性价比高', url: 'https://aws.amazon.com/ses/', slug: 'ses', sub: 'api' },
      { name: 'Resend', desc: '开发者友好的现代发信 API', url: 'https://resend.com/', slug: 'resend', sub: 'api' },
      { name: 'Postmark', desc: '事务性邮件送达率标杆', url: 'https://postmarkapp.com/', slug: 'postmark', sub: 'api' },
      { name: 'SendGrid', desc: 'Twilio 旗下老牌发信平台', url: 'https://sendgrid.com/', slug: 'sendgrid', sub: 'api' },
      { name: 'Mailgun', desc: '高并发邮件 API 与路由', url: 'https://www.mailgun.com/', slug: 'mailgun', sub: 'api' },
      { name: 'Mailjet', desc: '欧洲老牌，每日免费额度', url: 'https://www.mailjet.com/', slug: 'mailjet', sub: 'api' },
      { name: 'Brevo', desc: '原 Sendinblue，营销+事务', url: 'https://www.brevo.com/', slug: 'brevo', sub: 'api' },
      { name: 'Mailchimp', desc: '邮件营销与自动化平台', url: 'https://mailchimp.com/', slug: 'mailchimp', sub: 'edm' },
      { name: 'Substack', desc: '创作者付费电子周刊', url: 'https://substack.com/', slug: 'substack', sub: 'edm' },
      { name: 'Kit', desc: '原 ConvertKit，创作者订阅', url: 'https://kit.com/', slug: 'kit', sub: 'edm' },
      { name: 'Beehiiv', desc: 'Newsletter 增长与变现', url: 'https://www.beehiiv.com/', slug: 'beehiiv', sub: 'edm' },
      { name: 'Listmonk', desc: '开源自托管邮件列表系统', url: 'https://listmonk.app/', slug: 'listmonk', sub: 'edm' },
      { name: '10 Minute Mail', desc: '10 分钟后自动销毁', url: 'https://10minutemail.com/', slug: '10minmail', sub: 'temp' },
      { name: 'Temp Mail', desc: '访问量最高的一次性邮箱', url: 'https://temp-mail.org/', slug: 'tempmail', sub: 'temp' },
      { name: 'Guerrilla Mail', desc: '老牌匿名临时邮箱', url: 'https://www.guerrillamail.com/', slug: 'guerrilla', sub: 'temp' },
      { name: 'YOPmail', desc: '免注册，保留时间较长', url: 'https://yopmail.com/', slug: 'yopmail', sub: 'temp' },
      { name: 'SimpleLogin', desc: 'Proton 旗下开源别名服务', url: 'https://simplelogin.io/', slug: 'simplelogin', sub: 'alias' },
      { name: 'Addy.io', desc: '原 AnonAddy，开源匿名转发', url: 'https://addy.io/', slug: 'addy', sub: 'alias' },
      { name: 'Apple 隐藏邮件地址', desc: 'iCloud+ 生成随机转发地址', url: 'https://support.apple.com/102425', slug: 'hideemail', sub: 'alias' },
      { name: 'Firefox Relay', desc: 'Mozilla 邮箱保护与转发', url: 'https://relay.firefox.com/', slug: 'relay', sub: 'alias' },
      { name: 'DuckDuckGo Email Protection', desc: '生成 @duck.com 别名并去追踪', url: 'https://duckduckgo.com/email/', slug: 'ddgemail', sub: 'alias' },
    ],
  },
  {
    id: 'monitor',
    title: '网络监控',
    subtitle: '只收自己能在 VPS 上部署、或直接注册就能用的在线率监控、服务器探针与统计工具。',
    subs: [
      { id: 'uptime', label: '在线率监控' },
      { id: 'probe', label: '服务器探针' },
      { id: 'speed', label: '测速与统计' },
    ],
    items: [
      { name: 'Uptime Kuma', desc: '开源自建监控，报警渠道多', url: 'https://uptime.kuma.pet/', slug: 'kuma', sub: 'uptime' },
      { name: 'UptimeRobot', desc: '老牌在线率 SaaS，50 项免费', url: 'https://uptimerobot.com/', slug: 'uptimerobot', sub: 'uptime' },
      { name: 'Better Stack', desc: '告警与对外状态页一体', url: 'https://betterstack.com/', slug: 'betterstack', sub: 'uptime' },
      { name: '哪吒监控 Nezha', desc: '多机状态、流量与 WebSSH', url: 'https://nezha.wiki/', slug: 'nezha', sub: 'probe' },
      { name: 'Beszel', desc: '极轻量，带历史图表与 Docker', url: 'https://beszel.dev/', slug: 'beszel', sub: 'probe' },
      { name: 'Prometheus + Grafana', desc: '云原生指标采集与可视化', url: 'https://prometheus.io/', slug: 'prometheus', sub: 'probe' },
      { name: 'Netdata', desc: '秒级单机性能排障面板', url: 'https://www.netdata.cloud/', slug: 'netdata', sub: 'probe' },
      { name: 'Ping.pe', desc: '全球多节点 Ping 与端口探测', url: 'https://ping.pe/', slug: 'pingpe', sub: 'speed' },
      { name: 'ITDOG', desc: '国内多线路测速与路由追踪', url: 'https://www.itdog.cn/', slug: 'itdog', sub: 'speed' },
      { name: 'Cloudflare Web Analytics', desc: '免 Cookie 的站点访问统计', url: 'https://www.cloudflare.com/web-analytics/', slug: 'cfanalytics', sub: 'speed' },
      { name: 'Umami', desc: '开源自托管流量统计', url: 'https://umami.is/', slug: 'umami', sub: 'speed' },
      { name: 'Vercount', desc: '博客用的总访问/今日计数', url: 'https://vercount.one/', slug: 'vercount', sub: 'speed' },
    ],
  },
  {
    id: 'dev',
    title: '代码与开发',
    subtitle: '代码放哪、怎么上线、在哪儿跑起来。',
    subs: [
      { id: 'repo', label: '代码托管' },
      { id: 'deploy', label: '项目部署' },
      { id: 'cloud', label: '云端与发现' },
    ],
    items: [
      { name: 'GitHub', desc: '全球最大开源社区与托管', url: 'https://github.com/', slug: 'github', sub: 'repo' },
      { name: 'GitLab', desc: '企业级 DevOps 与 CI/CD', url: 'https://gitlab.com/', slug: 'gitlab', sub: 'repo' },
      { name: 'Gitee 码云', desc: '国内访问快的代码托管', url: 'https://gitee.com/', slug: 'gitee', sub: 'repo' },
      { name: 'Codeberg', desc: '非营利纯开源 Git 托管', url: 'https://codeberg.org/', slug: 'codeberg', sub: 'repo' },
      { name: 'Gitea', desc: '轻量开源自建 Git 服务', url: 'https://gitea.com/', slug: 'gitea', sub: 'repo' },
      { name: 'Forgejo', desc: 'Gitea 社区分叉，轻量自建', url: 'https://forgejo.org/', slug: 'forgejo', sub: 'repo' },
      { name: 'Cloudflare Pages', desc: '无限带宽的静态与全栈托管', url: 'https://pages.cloudflare.com/', slug: 'cfpages', sub: 'deploy' },
      { name: 'Vercel', desc: '前端与全栈部署体验标杆', url: 'https://vercel.com/', slug: 'vercel', sub: 'deploy' },
      { name: 'Netlify', desc: '老牌自动化静态托管', url: 'https://www.netlify.com/', slug: 'netlify', sub: 'deploy' },
      { name: 'Render', desc: '连仓库一键部署后端与数据库', url: 'https://render.com/', slug: 'render', sub: 'deploy' },
      { name: 'Railway', desc: '拉仓库部署服务与数据库', url: 'https://railway.com/', slug: 'railway', sub: 'deploy' },
      { name: 'GitHub Codespaces', desc: '浏览器里的云端开发环境', url: 'https://github.com/features/codespaces', slug: 'codespaces', sub: 'cloud' },
      { name: 'StackBlitz', desc: '浏览器内跑 Node 的在线沙盒', url: 'https://stackblitz.com/', slug: 'stackblitz', sub: 'cloud' },
      { name: 'Hugging Face', desc: '模型、数据集与 Demo 中心', url: 'https://huggingface.co/', slug: 'huggingface', sub: 'cloud' },
      { name: 'GitHub Trending', desc: '每日/每周热门开源风向标', url: 'https://github.com/trending', slug: 'ghtrending', sub: 'cloud' },
      { name: 'HelloGitHub', desc: '中文开源项目月刊社区', url: 'https://hellogithub.com/', slug: 'hellogithub', sub: 'cloud' },
    ],
  },
  {
    id: 'game',
    title: '游戏平台',
    subtitle: 'PC 商店、主机与手游、免下载的网页小游戏。',
    subs: [
      { id: 'pc', label: 'PC 商店' },
      { id: 'console', label: '主机与手游' },
      { id: 'web', label: '网页小游戏' },
    ],
    items: [
      { name: 'Steam', desc: '最大的 PC 游戏分发与社区', url: 'https://store.steampowered.com/', slug: 'steam', sub: 'pc' },
      { name: 'Epic Games Store', desc: '每周免费游戏与虚幻引擎', url: 'https://store.epicgames.com/', slug: 'epic', sub: 'pc' },
      { name: 'GOG.com', desc: '主打 DRM-Free 与经典老游戏', url: 'https://www.gog.com/', slug: 'gog', sub: 'pc' },
      { name: 'Xbox PC / Game Pass', desc: '微软 PC 平台与订阅游戏库', url: 'https://www.xbox.com/games/pc-game-pass', slug: 'xboxpc', sub: 'pc' },
      { name: 'WeGame', desc: '腾讯国内 PC 游戏平台', url: 'https://www.wegame.com.cn/', slug: 'wegame', sub: 'pc' },
      { name: 'Ubisoft Connect', desc: '育碧官方启动器与商店', url: 'https://ubisoftconnect.com/', slug: 'ubisoft', sub: 'pc' },
      { name: 'EA App', desc: 'EA 官方 PC 游戏平台', url: 'https://www.ea.com/ea-app', slug: 'eaapp', sub: 'pc' },
      { name: '战网 Battle.net', desc: '暴雪官方启动器与商店', url: 'https://download.battle.net/zh-tw/desktop', slug: 'battlenet', sub: 'pc' },
      { name: 'Rockstar Games Launcher', desc: 'R 星官方启动器与商店', url: 'https://socialclub.rockstargames.com/rockstar-games-launcher', slug: 'rockstar', sub: 'pc' },
      { name: 'PlayStation Store', desc: '索尼 PS4/PS5 数字商店', url: 'https://store.playstation.com/', slug: 'psstore', sub: 'console' },
      { name: 'Nintendo eShop', desc: 'Switch 数字游戏与 DLC', url: 'https://www.nintendo.com/store/', slug: 'eshop', sub: 'console' },
      { name: 'Xbox Store', desc: 'Xbox 主机官方数字商店', url: 'https://www.xbox.com/', slug: 'xboxstore', sub: 'console' },
      { name: 'TapTap', desc: '高品质手游与独立游戏社区', url: 'https://www.taptap.cn/', slug: 'taptap', sub: 'console' },
      { name: '好游快爆', desc: '新游抢先体验与攻略社区', url: 'https://www.3839.com/', slug: 'haoyou', sub: 'console' },
      { name: 'Google Play Games', desc: '安卓游戏商店与 PC 端运行', url: 'https://play.google.com/store/games', slug: 'gplay', sub: 'console' },
      { name: 'Apple Arcade', desc: '苹果无内购订阅游戏服务', url: 'https://www.apple.com/apple-arcade/', slug: 'arcade', sub: 'console' },
      { name: 'Poki', desc: '免下载网页休闲小游戏', url: 'https://poki.com/', slug: 'poki', sub: 'web' },
      { name: 'CrazyGames', desc: '浏览器端 3D 与多人小游戏', url: 'https://www.crazygames.com/', slug: 'crazygames', sub: 'web' },
      { name: 'Itch.io', desc: '独立游戏聚集地，可直接试玩', url: 'https://itch.io/', slug: 'itch', sub: 'web' },
      { name: 'Armor Games', desc: '老牌欧美策略与塔防小游戏', url: 'https://armorgames.com/', slug: 'armor', sub: 'web' },
      { name: 'Kongregate', desc: '老牌网页游戏社区', url: 'https://www.kongregate.com/', slug: 'kongregate', sub: 'web' },
      { name: '4399', desc: '国内老牌网页小游戏门户', url: 'https://www.4399.com/', slug: '4399', sub: 'web' },
      { name: '7k7k', desc: '国内老牌休闲小游戏站', url: 'https://www.7k7k.com/', slug: '7k7k', sub: 'web' },
    ],
  },
  {
    id: 'social',
    title: '社交媒体',
    subtitle: '即时通讯、图文动态与视频社区；影视、音乐、直播统一收到「流媒体」，不在这类重复出现。',
    subs: [
      { id: 'im', label: '即时通讯' },
      { id: 'feed', label: '图文动态' },
      { id: 'video', label: '视频与社区' },
    ],
    items: [
      { name: '微信', desc: '国内覆盖率最高的即时通讯', url: 'https://www.wechat.com/', slug: 'wechat', sub: 'im' },
      { name: 'QQ', desc: '腾讯综合即时通讯与大群聊', url: 'https://im.qq.com/', slug: 'qq', sub: 'im' },
      { name: 'Telegram', desc: '加密通讯、超大群组与频道', url: 'https://telegram.org/', slug: 'telegram', sub: 'im' },
      { name: 'Discord', desc: '语音开黑与主题服务器', url: 'https://discord.com/', slug: 'discord', sub: 'im' },
      { name: 'WhatsApp', desc: '全球用户量最大的通讯工具', url: 'https://www.whatsapp.com/', slug: 'whatsapp', sub: 'im' },
      { name: 'Messenger', desc: 'Facebook 配套即时通讯', url: 'https://www.messenger.com/', slug: 'messenger', sub: 'im' },
      { name: 'LINE', desc: '日台泰常用即时通讯', url: 'https://line.me/', slug: 'line', sub: 'im' },
      { name: 'KakaoTalk', desc: '韩国国民级即时通讯', url: 'https://www.kakaocorp.com/page/service/service/KakaoTalk', slug: 'kakao', sub: 'im' },
      { name: 'Signal', desc: '端到端加密开源通讯标杆', url: 'https://signal.org/', slug: 'signal', sub: 'im' },
      { name: 'Slack', desc: '频道式团队沟通与集成', url: 'https://slack.com/', slug: 'slack', sub: 'im' },
      { name: '飞书 Lark', desc: '企业协同与组织沟通', url: 'https://www.feishu.cn/', slug: 'lark', sub: 'im' },
      { name: '钉钉', desc: '阿里企业协同办公平台', url: 'https://www.dingtalk.com/', slug: 'dingtalk', sub: 'im' },
      { name: '企业微信', desc: '腾讯企业通讯与客户联系', url: 'https://work.weixin.qq.com/', slug: 'wecom', sub: 'im' },
      { name: 'Element', desc: 'Matrix 协议官方客户端', url: 'https://element.io/', slug: 'element', sub: 'im' },
      { name: 'X', desc: '实时新闻与公共讨论场', url: 'https://x.com/', slug: 'x', sub: 'feed' },
      { name: '小红书', desc: '生活方式分享与消费决策', url: 'https://www.xiaohongshu.com/', slug: 'xhs', sub: 'feed' },
      { name: '微博', desc: '国内热点资讯传播平台', url: 'https://weibo.com/', slug: 'weibo', sub: 'feed' },
      { name: 'Instagram', desc: '图片与短视频分享', url: 'https://www.instagram.com/', slug: 'instagram', sub: 'feed' },
      { name: 'Facebook', desc: '熟人社交与本地群组', url: 'https://www.facebook.com/', slug: 'facebook', sub: 'feed' },
      { name: 'LinkedIn 领英', desc: '职场人脉与求职平台', url: 'https://www.linkedin.com/', slug: 'linkedin', sub: 'feed' },
      { name: 'Threads', desc: 'Meta 的轻量文字动态平台', url: 'https://www.threads.com/', slug: 'threads', sub: 'feed' },
      { name: 'Bluesky', desc: '基于 AT 协议的去中心化微博', url: 'https://bsky.app/', slug: 'bluesky', sub: 'feed' },
      { name: 'Mastodon 长毛象', desc: '开源联邦制去中心化社交', url: 'https://joinmastodon.org/', slug: 'mastodon', sub: 'feed' },
      { name: 'Pinterest', desc: '视觉灵感与图片瀑布流', url: 'https://www.pinterest.com/', slug: 'pinterest', sub: 'feed' },
      { name: 'Tumblr', desc: '轻博客与亚文化图文社区', url: 'https://www.tumblr.com/', slug: 'tumblr', sub: 'feed' },
      { name: '豆瓣', desc: '书影音评分与兴趣小组', url: 'https://www.douban.com/', slug: 'douban', sub: 'feed' },
      { name: '抖音', desc: '国内算法推荐短视频与直播', url: 'https://www.douyin.com/', slug: 'douyin', sub: 'video' },
      { name: '快手', desc: '短视频与直播社交平台', url: 'https://www.kuaishou.com/', slug: 'kuaishou', sub: 'video' },
      { name: 'Reddit', desc: '按兴趣版块划分的综合论坛', url: 'https://www.reddit.com/', slug: 'reddit', sub: 'video' },
      { name: 'Quora', desc: '英文知识问答与经验分享', url: 'https://www.quora.com/', slug: 'quora', sub: 'video' },
      { name: '知乎', desc: '中文专业知识问答社区', url: 'https://www.zhihu.com/', slug: 'zhihu', sub: 'video' },
      { name: 'V2EX', desc: '开发者与极客技术社区', url: 'https://www.v2ex.com/', slug: 'v2ex', sub: 'video' },
      { name: 'Hacker News', desc: 'YC 旗下硬核科技资讯社区', url: 'https://news.ycombinator.com/', slug: 'hn', sub: 'video' },
      { name: '百度贴吧', desc: '按关键词聚合的垂直论坛', url: 'https://tieba.baidu.com/', slug: 'tieba', sub: 'video' },
      { name: '虎扑', desc: '体育赛事与直男社区', url: 'https://www.hupu.com/', slug: 'hupu', sub: 'video' },
      { name: 'NGA', desc: '硬核游戏玩家论坛', url: 'https://bbs.nga.cn/', slug: 'nga', sub: 'video' },
      { name: 'Product Hunt', desc: '新产品首发与投票社区', url: 'https://www.producthunt.com/', slug: 'ph', sub: 'video' },
    ],
  },
  {
    id: 'hardware',
    title: '硬件与驱动',
    subtitle: '检测看参数、驱动少踩坑、烤机验稳定性。',
    subs: [
      { id: 'check', label: '硬件检测' },
      { id: 'driver', label: '驱动管理' },
      { id: 'bench', label: '烤机与工具箱' },
    ],
    items: [
      { name: 'HWiNFO', desc: '硬件参数与传感器监控', url: 'https://www.hwinfo.com/', slug: 'hwinfo', sub: 'check' },
      { name: 'CPU-Z', desc: 'CPU 主板内存规格检测', url: 'https://www.cpuid.com/softwares/cpu-z.html', slug: 'cpuz', sub: 'check' },
      { name: 'GPU-Z', desc: '显卡参数与实时负载监测', url: 'https://www.techpowerup.com/gpuz/', slug: 'gpuz', sub: 'check' },
      { name: 'CrystalDiskInfo', desc: '硬盘健康度与温度检测', url: 'https://crystalmark.info/en/software/crystaldiskinfo/', slug: 'cdi', sub: 'check' },
      { name: 'AIDA64', desc: '系统诊断与传感器面板套件', url: 'https://www.aida64.com/', slug: 'aida64', sub: 'check' },
      { name: 'Speccy', desc: '简洁的系统硬件概览', url: 'https://www.ccleaner.com/speccy', slug: 'speccy', sub: 'check' },
      { name: 'AS SSD Benchmark', desc: 'SSD 4K 对齐与性能评估', url: 'https://www.alex-is.de/PHP/fusion/downloads.php', slug: 'asssd', sub: 'check' },
      { name: 'TestUFO', desc: '显示器刷新率与拖影检测', url: 'https://testufo.com/', slug: 'testufo', sub: 'check' },
      { name: 'BatteryInfoView', desc: '笔记本电池损耗与循环次数', url: 'https://www.nirsoft.net/utils/battery_information_view.html', slug: 'biv', sub: 'check' },
      { name: 'Snappy Driver Installer Origin', desc: '开源纯净离线万能驱动', url: 'https://www.snappy-driver-installer.org/', slug: 'sdio', sub: 'driver' },
      { name: 'DDU', desc: '显卡驱动彻底卸载工具', url: 'https://www.wagnardsoft.com/', slug: 'ddu', sub: 'driver' },
      { name: 'NVCleanstall', desc: 'NVIDIA 驱动精简定制安装', url: 'https://www.techpowerup.com/nvcleanstall/', slug: 'nvc', sub: 'driver' },
      { name: 'Radeon Software Slimmer', desc: 'AMD 驱动包精简工具', url: 'https://github.com/GSDragoon/RadeonSoftwareSlimmer', slug: 'rsslim', sub: 'driver' },
      { name: 'NVIDIA App', desc: 'N 卡官方驱动与性能中心', url: 'https://www.nvidia.cn/software/nvidia-app/', slug: 'nvapp', sub: 'driver' },
      { name: 'AMD Adrenalin', desc: 'A 卡官方驱动与控制中心', url: 'https://www.amd.com/zh-cn/support/download/drivers.html', slug: 'adrenalin', sub: 'driver' },
      { name: 'Intel DSA', desc: '英特尔自动检测更新驱动', url: 'https://www.intel.cn/content/www/cn/zh/support/detect.html', slug: 'inteldsa', sub: 'driver' },
      { name: 'DriverStore Explorer', desc: '清理系统残留旧驱动包', url: 'https://github.com/lostindark/DriverStoreExplorer', slug: 'rapr', sub: 'driver' },
      { name: '驱动总裁', desc: '国内补齐冷门硬件驱动', url: 'https://www.sysceo.com/', slug: 'qudong', sub: 'driver' },
      { name: '联想驱动管理', desc: '联想原厂驱动与 BIOS 更新', url: 'https://iknow.lenovo.com.cn/', slug: 'lenovo', sub: 'driver' },
      { name: 'Dell SupportAssist', desc: '戴尔原厂驱动与检测', url: 'https://www.dell.com/support/contents/zh-cn/article/product-support/self-support-knowledgebase/software-and-downloads/supportassist', slug: 'dell', sub: 'driver' },
      { name: '图吧工具箱', desc: '国内 DIY 圈硬件工具合集', url: 'https://www.tbtool.cn/', slug: 'tbtool', sub: 'bench' },
      { name: '卡硬工具箱', desc: '纯净装机检测工具整合包', url: 'https://www.kzyjs.com/', slug: 'kaying', sub: 'bench' },
      { name: '微PE工具箱', desc: '纯净 Windows PE 维护系统', url: 'https://www.wepe.com.cn/', slug: 'wepe', sub: 'bench' },
      { name: 'Ventoy', desc: '多系统镜像启动盘制作', url: 'https://www.ventoy.net/', slug: 'ventoy', sub: 'bench' },
      { name: 'FurMark', desc: '显卡高负载烤机压测', url: 'https://geeks3d.com/furmark/', slug: 'furmark', sub: 'bench' },
      { name: 'Prime95', desc: 'CPU 与内存极限稳定性测试', url: 'https://www.mersenne.org/download/', slug: 'prime95', sub: 'bench' },
      { name: 'OCCT', desc: 'CPU/显卡/电源分项压测', url: 'https://www.ocbase.com/', slug: 'occt', sub: 'bench' },
      { name: 'MemTest86', desc: '内存颗粒错误深度检测', url: 'https://www.memtest86.com/', slug: 'memtest86', sub: 'bench' },
      { name: 'TestMem5 TM5', desc: '超频圈常用的内存稳定性测试', url: 'https://github.com/1usmus/TM5', slug: 'tm5', sub: 'bench' },
      { name: 'Cinebench', desc: 'CPU 单核多核渲染跑分', url: 'https://www.maxon.net/cinebench', slug: 'cinebench', sub: 'bench' },
      { name: '3DMark', desc: '显卡与整机游戏性能基准', url: 'https://www.3dmark.com/', slug: '3dmark', sub: 'bench' },
      { name: 'CrystalDiskMark', desc: '硬盘顺序与随机读写跑分', url: 'https://crystalmark.info/en/software/crystaldiskmark/', slug: 'cdm', sub: 'bench' },
      { name: 'Geekbench 6', desc: '跨平台 CPU/GPU 基准跑分', url: 'https://www.geekbench.com/', slug: 'geekbench', sub: 'bench' },
      { name: 'FanControl', desc: '开源风扇转速曲线控制', url: 'https://getfancontrol.com/', slug: 'fancontrol', sub: 'bench' },
      { name: 'ThrottleStop', desc: 'Intel 笔记本降压防降频', url: 'https://www.techpowerup.com/download/techpowerup-throttlestop/', slug: 'throttlestop', sub: 'bench' },
      { name: 'Ryzen Master', desc: 'AMD 锐龙官方超频调校', url: 'https://www.amd.com/zh-cn/products/software/ryzen-master.html', slug: 'ryzenmaster', sub: 'bench' },
    ],
  },
  {
    id: 'streaming',
    title: '流媒体',
    subtitle: '影视、音乐与直播。',
    subs: [
      { id: 'video', label: '影视' },
      { id: 'music', label: '音乐' },
      { id: 'live', label: '直播' },
    ],
    items: [
      { name: 'YouTube', desc: '全球最大的中长视频平台', url: 'https://www.youtube.com/', slug: 'youtube', sub: 'video' },
      { name: 'Netflix', desc: '影视剧集订阅', url: 'https://www.netflix.com/', slug: 'netflix', sub: 'video' },
      { name: 'Disney+', desc: '迪士尼与漫威内容', url: 'https://www.disneyplus.com/', slug: 'disneyplus', sub: 'video' },
      { name: 'Prime Video', desc: 'Amazon 影视服务', url: 'https://www.primevideo.com/', slug: 'primevideo', sub: 'video' },
      { name: 'Apple TV+', desc: '苹果原创剧集与电影', url: 'https://tv.apple.com/', slug: 'appletv', sub: 'video' },
      { name: '哔哩哔哩', desc: '国内长视频与弹幕社区', url: 'https://www.bilibili.com/', slug: 'bilibili', sub: 'video' },
      { name: 'Spotify', desc: '在线音乐与播客', url: 'https://www.spotify.com/', slug: 'spotify', sub: 'music' },
      { name: 'Apple Music', desc: '苹果音乐订阅', url: 'https://music.apple.com/', slug: 'applemusic', sub: 'music' },
      { name: 'YouTube Music', desc: '谷歌音乐流媒体', url: 'https://music.youtube.com/', slug: 'ytmusic', sub: 'music' },
      { name: 'Twitch', desc: '游戏直播与实时互动', url: 'https://www.twitch.tv/', slug: 'twitch', sub: 'live' },
      { name: '斗鱼直播', desc: '国内游戏与娱乐直播', url: 'https://www.douyu.com/', slug: 'douyu', sub: 'live' },
    ],
  },
];

const NAV_ICON_DIR = '/images/software/nav';

/** 图标只认「真有这个文件」，避免 404 与半截图裂图 */
const iconFor = (slug: string): string | undefined => {
  for (const ext of ['png', 'svg', 'webp']) {
    const rel = `${NAV_ICON_DIR}/${slug}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), 'public', rel))) return rel;
  }
  return undefined;
};

export const navCategories: NavCategory[] = raw.map((category) => ({
  id: category.id,
  title: category.title,
  subtitle: category.subtitle,
  subs: category.subs,
  items: category.items.map(({ name, desc, url, slug, sub }): NavItem => {
    const logo = iconFor(slug);
    return { name, desc, url, sub, logo, mark: logo ? undefined : autoMark(name) };
  }),
}));

export const navItemCount = navCategories.reduce((total, category) => total + category.items.length, 0);
