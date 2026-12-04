// 一次性补丁脚本：机场详情页反馈按钮 + Sailing 图标 logo 行（用完删除）
import fs from 'node:fs';

const log = [];
function edit(file, fn) {
  const before = fs.readFileSync(file, 'utf8');
  const after = fn(before);
  if (after === before) {
    log.push(`SKIP ${file} (no change)`);
    return;
  }
  fs.writeFileSync(file, after);
  log.push(`OK   ${file}`);
}
function must(hay, needle, label) {
  if (!hay.includes(needle)) throw new Error(`anchor missing: ${label}`);
}

// 1) src/lib/feedback.ts
const feedbackTs = `/**
 * 资源反馈：跳转 Google 表单并预填「内容标题 + 链接地址」。
 * 表单题目顺序固定，entry 编号与题目一一对应，改表单要同步改这里。
 */
const FEEDBACK_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSeFmkJ9aXod2GQG5Qs-oFBJlutIrOPqYt-exbFhlu7HIHABRA/viewform?usp=pp_url';

const ENTRY_TITLE = 'entry.530237701';
const ENTRY_URL = 'entry.1089997770';

/** 生成带预填参数的反馈链接（标题、链接都做 encodeURIComponent） */
export function feedbackHref(title: string, url: string): string {
  return \`\${FEEDBACK_FORM}&\${ENTRY_TITLE}=\${encodeURIComponent(title)}&\${ENTRY_URL}=\${encodeURIComponent(url)}\`;
}
`;
fs.mkdirSync('src/lib', { recursive: true });
fs.writeFileSync('src/lib/feedback.ts', feedbackTs);
log.push('OK   src/lib/feedback.ts');

// 2) 详情页：import + 反馈按钮 + 提示小字
edit('src/pages/airports/[slug].astro', (s) => {
  if (!s.includes("from '../../lib/feedback'")) {
    const a = "import { withBase } from '../../lib/url';";
    must(s, a, 'import withBase');
    s = s.replace(a, `${a}\nimport { feedbackHref } from '../../lib/feedback';`);
  }
  if (!s.includes('btn--feedback')) {
    const b = `          {
            !isGone && airport.group && airport.group !== airport.channel && (
              <a class="btn" href={airport.group} target="_blank" rel="noopener noreferrer">
                交流群组
              </a>
            )
          }
        </div>`;
    must(s, b, 'detail-actions buttons');
    const nb = `          {
            !isGone && airport.group && airport.group !== airport.channel && (
              <a class="btn" href={airport.group} target="_blank" rel="noopener noreferrer">
                交流群组
              </a>
            )
          }
          {
            !isGone && hasSite && (
              <a
                class="btn btn--feedback"
                href={feedbackHref(airport.name, airport.site!)}
                target="_blank"
                rel="noopener noreferrer"
                title="信息有误或已失效？点这里提交反馈。表单托管在 Google，海外网络更稳定。"
              >
                反馈
                <Icon name="external" class="icon-arrow" />
              </a>
            )
          }
        </div>
        {
          !isGone && hasSite && (
            <p class="detail-feedback-note">
              发现信息有误？点「反馈」提交，表单托管在 Google，国内网络可能打不开。
            </p>
          )
        }`;
    s = s.replace(b, nb);
  }
  return s;
});

// 3) 全局样式：提示小字
edit('src/styles/global.css', (s) => {
  if (s.includes('.detail-feedback-note')) return s;
  const a = `.detail-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
}
`;
  must(s, a, '.detail-actions');
  return s.replace(a, a + `
.detail-feedback-note {
  margin-top: 10px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.6;
}
`);
});

// 4) changelog
edit('src/data/changelog.ts', (s) => {
  if (s.includes('机场详情页新增反馈入口')) return s;
  const a = 'export const changelog: ChangelogEntry[] = [\n';
  must(s, a, 'changelog head');
  const entry = `  {
    date: '2026-12-05',
    title: '机场详情页新增反馈入口',
    tags: ['站点'],
    items: [
      '机场详情页在官网、频道、群组旁边加了「反馈」按钮，点击新窗口打开 Google 表单，自动预填机场名称与官网链接，反馈类型留给访客自己选。',
      '标题和链接都做了 encodeURIComponent，中文机场名不会乱码；表单托管在 Google，国内网络可能打不开，按钮上加了悬停提示。',
      '已跑路机场不显示反馈入口。',
    ],
  },
`;
  return s.replace(a, a + entry);
});

// 5) sailing 图标 logo 行（mark 保留作兜底）
edit('src/data/airports/sailing.ts', (s) => {
  if (s.includes("logo: '/images/airports/sailing.png'")) return s;
  const a = "  mark: { text: '帆', from: '#0c1b48', to: '#1e3a8a' },\n";
  must(s, a, 'sailing mark');
  return s.replace(a, `  logo: '/images/airports/sailing.png',\n${a}`);
});

console.log(log.join('\n'));
