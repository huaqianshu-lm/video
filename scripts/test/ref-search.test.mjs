import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {
  loadReferenceCatalog,
  searchReferences,
  summarizeCatalog,
} from '../lib/ref-search.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const cliPath = path.join(projectRoot, 'scripts/ref-search.mjs');

const catalog = loadReferenceCatalog(projectRoot);

test('loadReferenceCatalog 完整覆盖 11 个分类技法、模板、原语与方法文档', () => {
  const summary = summarizeCatalog(catalog);
  assert.equal(summary.categories.length, 11);
  assert.equal(summary.byKind.technique, 124);
  assert.equal(summary.byKind.template, 16);
  assert.ok(summary.byKind.primitive >= 9);
  assert.ok(summary.byKind.guide >= 10);

  for (const item of catalog) {
    assert.ok(fs.existsSync(path.join(projectRoot, item.path)), `路径不存在：${item.path}`);
  }
});

test('searchReferences 能按中文表达意图精准命中原语、模板与技法', () => {
  const pipelineHits = searchReferences(catalog, {query: '流程 拆解 收束', top: 5});
  assert.equal(pipelineHits[0].id, 'primitive/StepChainWithWrap');

  const filterHits = searchReferences(catalog, {query: '条件 筛选 拦截', top: 5});
  const filterIds = filterHits.map((h) => h.id);
  assert.ok(filterIds.includes('template/condition-filter'));
  assert.ok(filterIds.includes('interaction-and-feedback/type-and-filter'));

  const outroHits = searchReferences(catalog, {query: '界面 退场 收尾', top: 5});
  assert.equal(outroHits[0].id, 'resolution-and-ending/ui-strip-away-outro');

  const cursorHits = searchReferences(catalog, {query: '光标 点阵 探照灯', top: 5});
  assert.equal(cursorHits[0].id, 'primitive/GuideCursor');

  const bridgeHits = searchReferences(catalog, {query: '缩屏 章节 进度条 跨章', top: 5});
  assert.equal(bridgeHits[0].id, 'primitive/ShrinkChapterDeckBridge');

  const loupeHits = searchReferences(catalog, {query: '放大镜 默认值 准星 特写', top: 5});
  assert.equal(loupeHits[0].id, 'primitive/MagnifyingLoupe');

  const wipeHits = searchReferences(catalog, {query: '光刃 扫帘 亮暗切场 擦除', top: 5});
  assert.equal(wipeHits[0].id, 'primitive/ScanWipeReveal');
});

test('searchReferences 支持按 kind、英文／中文 category 与 top 过滤', () => {
  const onlyTech = searchReferences(catalog, {query: '横推 转场', kind: 'technique', top: 3});
  assert.equal(onlyTech.length, 3);
  assert.ok(onlyTech.every((h) => h.kind === 'technique'));

  const byCatEn = searchReferences(catalog, {category: 'resolution-and-ending', top: 20});
  assert.equal(byCatEn.length, 6);

  const byCatZh = searchReferences(catalog, {category: '收束与结尾', top: 20});
  assert.equal(byCatZh.length, 6);
});

test('searchReferences 对无效输入抛出明确错误且无命中不崩溃', () => {
  assert.throws(() => searchReferences(catalog, {query: ''}), /关键词/);
  assert.throws(() => searchReferences(catalog, {query: '转场', kind: 'invalid'}), /无效 --kind/);
  assert.throws(() => searchReferences(catalog, {query: '转场', top: 0}), /正整数/);
  assert.throws(() => searchReferences(catalog, {query: '转场', top: 99}), /正整数/);

  const none = searchReferences(catalog, {query: 'zzzxxyyqqq998877'});
  assert.deepEqual(none, []);
});

test('references/QUICK-PICK.md 中全部相对链接均存在', () => {
  const quickPickPath = path.join(projectRoot, 'references/QUICK-PICK.md');
  const text = fs.readFileSync(quickPickPath, 'utf8');
  const links = [...text.matchAll(/\[[^\]]+\]\(([^)#]+)(?:#[^)]+)?\)/g)]
    .map((m) => m[1])
    .filter((target) => !/^https?:\/\//.test(target));
  assert.ok(links.length >= 25);
  for (const target of links) {
    const resolved = path.resolve(path.dirname(quickPickPath), target);
    assert.ok(fs.existsSync(resolved), `QUICK-PICK.md 断链：${target}`);
  }
});

test('CLI 支持 --list-categories --json、正常检索及错误参数非零退出', () => {
  const raw = execFileSync(process.execPath, [cliPath, '--list-categories', '--json'], {
    encoding: 'utf8',
  });
  const parsed = JSON.parse(raw);
  assert.equal(parsed.byKind.technique, 124);
  assert.equal(parsed.categories.length, 11);

  const searchRaw = execFileSync(
    process.execPath,
    [cliPath, '并列 接力 高亮', '--top', '3', '--json'],
    {encoding: 'utf8'},
  );
  const searchParsed = JSON.parse(searchRaw);
  assert.equal(searchParsed.results[0].id, 'primitive/RelayReveal');

  assert.throws(() => {
    execFileSync(process.execPath, [cliPath, '--unknown-flag'], {stdio: 'pipe'});
  });
});
