#!/usr/bin/env node
/**
 * 给每个带评论区的详情页预建 GitHub Discussion。
 *
 * 背景：giscus 用 pathname 绑定页面，首次加载会先向 giscus.app 查一次
 * 「这个 term 对应哪个 discussion」。还没人评论过的页面查不到，接口就返回 404，
 * 浏览器控制台里会飘一条红色的 `GET https://giscus.app/api/discussions ... 404`。
 * 功能上不影响（有人评论时会自动创建），但控制台一直红着不好看。
 *
 * 做法：构建完成后遍历 dist 里的详情页，把还没有 discussion 的路径挨个建出来。
 * 由部署 workflow 在 build 之后调用，需要 GITHUB_TOKEN 带 discussions: write。
 */
import fs from 'node:fs';
import path from 'node:path';

const TOKEN = process.env.GITHUB_TOKEN;
const REPO = process.env.GITHUB_REPOSITORY;
const DIST = process.env.DIST_DIR ?? 'dist';
const SECTIONS = ['airports', 'tools', 'docs'];

const die = (message) => {
  console.warn(`[giscus-seed] ${message}`);
  process.exit(0);
};

if (!TOKEN || !REPO) die('缺少 GITHUB_TOKEN / GITHUB_REPOSITORY，跳过');

const [owner, name] = REPO.split('/');

const graphql = async (query, variables) => {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `bearer ${TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'toolstore-giscus-seed',
      },
      body: JSON.stringify({ query, variables }),
    });

    if (res.status === 502 || res.status === 503 || res.status === 429) {
      await new Promise((resolve) => setTimeout(resolve, 1500 * (attempt + 1)));
      continue;
    }

    const json = await res.json();
    if (json.errors?.length) throw new Error(json.errors.map((error) => error.message).join('; '));
    return json.data;
  }

  throw new Error('GitHub GraphQL 连续失败');
};

const collectTerms = () => {
  const terms = [];
  for (const section of SECTIONS) {
    const dir = path.join(DIST, section);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.html')) continue;
      if (file === 'index.html') continue;
      terms.push(`${section}/${file.slice(0, -'.html'.length)}`);
    }
  }
  return terms.sort();
};

const main = async () => {
  const terms = collectTerms();
  if (terms.length === 0) die(`${DIST} 里没找到详情页，跳过`);

  const meta = await graphql(
    `query ($owner: String!, $name: String!) {
      repository(owner: $owner, name: $name) {
        id
        discussionCategories(first: 20) { nodes { id name } }
      }
    }`,
    { owner, name }
  );

  const repository = meta.repository;
  const category = repository.discussionCategories.nodes.find((node) => node.name === 'Comments');
  if (!category) die('仓库里没有名为 Comments 的讨论分类，跳过');

  const existing = new Set();
  let cursor = null;
  for (let page = 0; page < 30; page += 1) {
    const data = await graphql(
      `query ($owner: String!, $name: String!, $cursor: String) {
        repository(owner: $owner, name: $name) {
          discussions(first: 100, after: $cursor) {
            pageInfo { hasNextPage endCursor }
            nodes { title }
          }
        }
      }`,
      { owner, name, cursor }
    );
    const discussions = data.repository.discussions;
    for (const node of discussions.nodes) existing.add(node.title);
    if (!discussions.pageInfo.hasNextPage) break;
    cursor = discussions.pageInfo.endCursor;
  }

  const missing = terms.filter((term) => !existing.has(term));
  console.log(`[giscus-seed] 详情页 ${terms.length} 个，已存在 ${terms.length - missing.length} 个，待创建 ${missing.length} 个`);
  if (missing.length === 0) return;

  let created = 0;
  for (const term of missing) {
    try {
      await graphql(
        `mutation ($input: CreateDiscussionInput!) {
          createDiscussion(input: $input) { discussion { url } }
        }`,
        {
          input: {
            repositoryId: repository.id,
            categoryId: category.id,
            title: term,
            body: `\`/${term}\` 的页面评论。由部署流程预先创建，方便 giscus 直接挂载。`,
          },
        }
      );
      created += 1;
    } catch (error) {
      console.warn(`[giscus-seed] 创建 ${term} 失败：${error.message}`);
    }
  }

  console.log(`[giscus-seed] 已创建 ${created} 个 discussion`);
};

main().catch((error) => {
  console.warn(`[giscus-seed] 中断：${error.message}`);
});
