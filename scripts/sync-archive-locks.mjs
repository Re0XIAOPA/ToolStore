/**
 * 把「已归档页面」在 GitHub Discussions 里的讨论锁掉。
 *
 * 不用定时任务：归档状态就在源码里，每次 push 都会构建一次，构建时顺手同步即可。
 * 幂等：归档了但没锁 → 锁；解除归档但还锁着 → 解锁；没有讨论 → 不新建。
 *
 * 归档清单与 /archive 页同源：
 *   - 文档：src/content/docs/_archive/*.md       → /docs/<文件名>
 *   - 机场：src/data/airports/gone/*.ts（跑路）   → /airports/<slug>
 *   - 工具：src/data/tools.ts 里写了 archivedAt 的 → /tools/<slug>
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const DRY_RUN = process.argv.includes('--dry-run');
const TOKEN = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN;

const OWNER = 'Re0XIAOPA';
const REPO = 'ToolStore';
/** Discussions 里的 Comments 分类 id */
const CATEGORY_ID = 'DIC_kwDOMjhhxc4DM5OR';

const normalize = (value) => {
  try {
    const raw = value.trim();
    const pathname = raw.startsWith('http') ? new URL(raw).pathname : raw;
    return pathname.replace(/\/+$/, '');
  } catch {
    return value.trim().replace(/\/+$/, '');
  }
};

function archivedDocs() {
  const dir = 'src/content/docs/_archive';
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => `/docs/${file.replace(/\.md$/, '')}`);
}

function archivedAirports() {
  const dir = 'src/data/airports/gone';
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith('.ts') && file !== 'index.ts')
    .map((file) => {
      const match = readFileSync(`${dir}/${file}`, 'utf8').match(/slug:\s*['\"]([^'\"]+)['\"]/);
      return match ? `/airports/${match[1]}` : null;
    })
    .filter(Boolean);
}

function archivedTools() {
  const file = 'src/data/tools.ts';
  if (!existsSync(file)) return [];
  return readFileSync(file, 'utf8')
    .split(/\n  \{\n/)
    .filter((block) => /archivedAt\s*:/.test(block))
    .map((block) => {
      const match = block.match(/slug:\s*['\"]([^'\"]+)['\"]/);
      return match ? `/tools/${match[1]}` : null;
    })
    .filter(Boolean);
}

async function graphql(query, variables = {}) {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      authorization: `bearer ${TOKEN}`,
      'content-type': 'application/json',
      'user-agent': 'toolstore-archive-locks',
    },
    body: JSON.stringify({ query, variables }),
  });
  const payload = await response.json();
  if (!response.ok || payload.errors) {
    throw new Error(`GraphQL 失败 ${response.status}: ${JSON.stringify(payload.errors ?? payload)}`);
  }
  return payload.data;
}

async function listDiscussions() {
  const nodes = [];
  let after = null;
  for (let page = 0; page < 10; page += 1) {
    const data = await graphql(
      `query ($after: String) {
        repository(owner: "${OWNER}", name: "${REPO}") {
          discussions(first: 100, after: $after, categoryId: "${CATEGORY_ID}") {
            pageInfo { hasNextPage endCursor }
            nodes { id title locked url }
          }
        }
      }`,
      { after },
    );
    const { nodes: pageNodes, pageInfo } = data.repository.discussions;
    nodes.push(...pageNodes);
    if (!pageInfo.hasNextPage) break;
    after = pageInfo.endCursor;
  }
  return nodes;
}

/** 锁 / 解锁；不传 lockReason，避免枚举值的兼容问题 */
async function setLocked(id, locked) {
  const mutation = locked
    ? `mutation ($id: ID!) { lockLockable(input: { lockableId: $id }) { lockedRecord { locked } } }`
    : `mutation ($id: ID!) { unlockLockable(input: { lockableId: $id }) { lockedRecord { locked } } }`;
  await graphql(mutation, { id });
}

const archived = new Set([...archivedDocs(), ...archivedAirports(), ...archivedTools()].map(normalize));
console.log(`归档页面 ${archived.size} 个：${[...archived].join('、') || '（无）'}`);

if (DRY_RUN) process.exit(0);
if (!TOKEN) {
  console.log('没有 GH_TOKEN / GITHUB_TOKEN，跳过锁定。');
  process.exit(0);
}

const discussions = await listDiscussions();
console.log(`Comments 分类下现有讨论 ${discussions.length} 条`);

let locked = 0;
let unlocked = 0;

for (const discussion of discussions) {
  const path = normalize(discussion.title);
  // 只处理站点页面路径的讨论，别人手开的闲聊不碰
  if (!/\/(docs|airports|tools)\//.test(path)) continue;

  if (archived.has(path) && !discussion.locked) {
    await setLocked(discussion.id, true);
    locked += 1;
    console.log(`锁定 ${path}（${discussion.url}）`);
  } else if (!archived.has(path) && discussion.locked) {
    await setLocked(discussion.id, false);
    unlocked += 1;
    console.log(`解锁 ${path}（${discussion.url}）`);
  }
}

console.log(`完成：锁定 ${locked} 条，解锁 ${unlocked} 条。`);
