#!/usr/bin/env node
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {
  CATEGORY_LABELS,
  VALID_KINDS,
  loadReferenceCatalog,
  searchReferences,
  summarizeCatalog,
} from './lib/ref-search.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const KIND_BADGE = {
  primitive: '原语',
  template: '模板',
  technique: '技法',
  guide: '方法',
};

function printHelp() {
  console.log(`用法：
  node scripts/ref-search.mjs "<表达意图或关键词>" [选项]
  node scripts/ref-search.mjs --list-categories

选项：
  --top <n>           返回结果条数（默认 6，范围 1--50）
  --kind <type>       按类型筛选：${VALID_KINDS.join(' | ')}
  --category <name>   按技法分类筛选（支持英文目录名或中文关键词）
  --list-categories   列出全部 11 个技法分类与资产统计
  --json              以 JSON 格式输出
  -h, --help          显示本说明

示例：
  node scripts/ref-search.mjs "流程 拆解 收束"
  node scripts/ref-search.mjs "条件 筛选 拦截" --top 5
  node scripts/ref-search.mjs --category resolution-and-ending --top 10`);
}

function parseArgs(argv) {
  const opts = {
    queryParts: [],
    top: 6,
    kind: 'all',
    category: '',
    listCategories: false,
    json: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      opts.help = true;
    } else if (arg === '--list-categories') {
      opts.listCategories = true;
    } else if (arg === '--json') {
      opts.json = true;
    } else if (arg === '--top') {
      const next = argv[++i];
      if (!next || !/^\d+$/.test(next)) {
        throw new Error('--top 需要正整数参数');
      }
      opts.top = Number(next);
    } else if (arg === '--kind') {
      const next = argv[++i];
      if (!next) throw new Error('--kind 缺少参数');
      opts.kind = next;
    } else if (arg === '--category') {
      const next = argv[++i];
      if (!next) throw new Error('--category 缺少参数');
      opts.category = next;
    } else if (arg.startsWith('-')) {
      throw new Error(`未知参数：${arg}`);
    } else {
      opts.queryParts.push(arg);
    }
  }

  return opts;
}

try {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  const catalog = loadReferenceCatalog(projectRoot);

  if (opts.listCategories) {
    const summary = summarizeCatalog(catalog);
    if (opts.json) {
      console.log(JSON.stringify(summary, null, 2));
    } else {
      console.log(
        `参考库总计 ${summary.total} 项（技法 ${summary.byKind.technique} / 模板 ${summary.byKind.template} / 原语 ${summary.byKind.primitive} / 方法 ${summary.byKind.guide}）\n`,
      );
      for (const c of summary.categories) {
        console.log(`- ${c.category}（${c.label}）：${c.count} 篇`);
      }
    }
    process.exit(0);
  }

  const query = opts.queryParts.join(' ').trim();
  const results = searchReferences(catalog, {
    query,
    kind: opts.kind,
    category: opts.category,
    top: opts.top,
  });

  if (opts.json) {
    console.log(JSON.stringify({query, kind: opts.kind, category: opts.category, count: results.length, results}, null, 2));
    process.exit(0);
  }

  if (results.length === 0) {
    console.log(`未找到匹配「${query || opts.category}」的参考项；可尝试拆分更短的中文意图词或运行 --list-categories 查看全部分类。`);
    process.exit(0);
  }

  console.log(`检索「${query || opts.category}」命中 Top ${results.length}（共扫描 ${catalog.length} 项参考）：\n`);
  results.forEach((item, idx) => {
    const badge = KIND_BADGE[item.kind] || item.kind;
    const catLabel = CATEGORY_LABELS[item.category] ? ` / ${CATEGORY_LABELS[item.category]}` : '';
    const desc = item.question || item.summary || '无摘要';
    console.log(`${idx + 1}. [${badge}${catLabel}] ${item.title}`);
    console.log(`   适用：${desc}`);
    console.log(`   路径：${item.path}`);
  });
} catch (err) {
  console.error(`ref-search 错误：${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
