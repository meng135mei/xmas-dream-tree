#!/usr/bin/env node
// 将根目录的 4 个场景 HTML 同步到 docs/（GitHub Pages 的发布目录）。
// 用法：node sync-pages.mjs
// 说明：docs/index.html（导航首页）、docs/404.html、docs/assets/ 为手工维护，不会被本脚本覆盖。
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const docs = join(root, 'docs');
const MAP = [
  ['photoreal-market-xmas-mobile.html', 'mobile.html', '手机适配版'],
  ['photoreal-market-xmas.html', 'desktop.html', '桌面版'],
  ['photoreal-xmas.html', 'cabin.html', '木屋雪夜版'],
  ['index.html', 'classic.html', '低多边形初版'],
];

mkdirSync(docs, { recursive: true });
let bad = 0;

for (const [src, dst, label] of MAP){
  const from = join(root, src);
  const to = join(docs, dst);
  if (!existsSync(from)){
    console.error('✗ 缺少源文件：' + src);
    process.exitCode = 1;
    continue;
  }
  copyFileSync(from, to);
  const html = readFileSync(to, 'utf8');
  // GitHub Pages 项目站点挂在 /<repo>/ 子路径下：检查是否误用了“/ 开头”的本地资源
  const abs = [...html.matchAll(/(?:src|href)\s*=\s*["']\/(?!\/)[^"']*["']/g)].map(m => m[0]);
  const kb = (statSync(to).size / 1024).toFixed(0);
  console.log(`✓ ${label}：${src} → docs/${dst}（${kb} KB）` + (abs.length ? `  ⚠ 发现根绝对路径 ${abs.length} 处：${abs.slice(0, 3).join(' ')}` : ''));
  bad += abs.length;
}

if (!existsSync(join(docs, '.nojekyll'))) console.warn('提示：缺少 docs/.nojekyll，GitHub Pages 可能用 Jekyll 处理以 _ 开头的路径');
if (bad){
  console.error('存在以 / 开头的本地资源引用，部署到子路径会 404，请改成相对路径。');
  process.exitCode = 1;
} else {
  console.log('完成：docs/ 已同步（下一步 git add / commit / push，Pages 会自动重建）。');
}
