import fs from 'node:fs';
import path from 'node:path';

export const VALID_KINDS = ['all', 'technique', 'template', 'primitive', 'guide'];

export const CATEGORY_LABELS = {
  'camera-and-space': '机位与空间叙事',
  'comparison-and-data': '对比与数据变化',
  'construction-and-transformation': '构建与形态转换',
  'continuity-and-transition': '转场与镜头衔接',
  'interaction-and-feedback': '交互与状态反馈',
  'light-and-material': '光效与材质层次',
  'organization-and-transfer': '组织、列表与汇聚',
  'resolution-and-ending': '收束与结尾落位',
  'subject-and-composition': '主体建立与构图',
  'timing-and-attention': '节奏与注意力控制',
  typography: '动态文字与标题',
};

const PRIMITIVE_CATALOG = [
  {
    id: 'primitive/RelayReveal',
    kind: 'primitive',
    category: 'organization-and-transfer',
    title: 'RelayReveal（并列渐进显形与接力高亮）',
    question: '并列列举多个要点、应用场景或补充案例时，按口播词点逐项显现且只高亮当前项',
    summary: '根据 revealFrame 确定性依次入场，自动保证同一时刻仅当前项高亮，前一项平滑回落，到达 endActiveFrame 全部归常。',
    tags: ['并列', '列举', '接力', '高亮', '胶囊', '卡片', '渐进', '逐项', '补充例证', 'SemanticMotion'],
    path: 'src/components/SemanticMotion.tsx',
  },
  {
    id: 'primitive/StepChainWithWrap',
    kind: 'primitive',
    category: 'organization-and-transfer',
    title: 'StepChainWithWrap（流程连线递进与整体收束框）',
    question: '拆解流程步骤并在总结句将所有节点收成一个整体结论',
    summary: '节点按 revealFrame 依次弹出并绘制横向引路连线，到达 wrapFrame 自动熄灭单点高亮并展开统一强调色外框与顶部总结胶囊；附 getStepNodeCenters。',
    tags: ['流程', '步骤', '拆解', '连线', '收束', '总结', '外框', '工作流', '链路', 'SemanticMotion'],
    path: 'src/components/SemanticMotion.tsx',
  },
  {
    id: 'primitive/GuideCursor',
    kind: 'primitive',
    category: 'interaction-and-feedback',
    title: 'GuideCursor（引导光标与局部点阵探照灯）',
    question: '用画面内置矢量光标替观众领读焦点，并在停靠位置浮现局部点阵网格反馈',
    summary: '按站点数组 {frame, x, y} 阻尼滑行，停靠时在半径内渲染径向渐隐点阵网格，颜色全由 accentColor 透传。',
    tags: ['光标', '指针', '领读', '点阵', '探照灯', '聚焦', '点击', '交互', 'SemanticMotion'],
    path: 'src/components/SemanticMotion.tsx',
  },
  {
    id: 'primitive/FocusTransfer',
    kind: 'primitive',
    category: 'timing-and-attention',
    title: 'FocusTransfer（矩形焦点框平滑转移）',
    question: '在同一画布中把高亮焦点框从上一目标平滑移动到下一目标',
    summary: '按起止矩形像素坐标与时间窗线性转移高亮描边框，适合界面、文档或代码块内焦点切换。',
    tags: ['焦点', '转移', '框选', '高亮', '定位', 'SemanticMotion'],
    path: 'src/components/SemanticMotion.tsx',
  },
  {
    id: 'primitive/StateReplacement',
    kind: 'primitive',
    category: 'comparison-and-data',
    title: 'StateReplacement（同区域前后状态交替）',
    question: '在同一视觉位置平滑展示旧状态让位于新状态',
    summary: '将 before 与 after 叠于同一区域按帧淡出淡入替换，适合对比与状态更新。',
    tags: ['状态', '替换', '前后', '对比', '切换', 'SemanticMotion'],
    path: 'src/components/SemanticMotion.tsx',
  },
  {
    id: 'primitive/PathTransfer',
    kind: 'primitive',
    category: 'organization-and-transfer',
    title: 'PathTransfer / PathReveal / PathMotion（SVG 路径绘制与沿线运动）',
    question: '展示输入、数据或信号沿明确路径流向目标节点',
    summary: '支持 SVG 路径渐进描边与元素沿路径弧长精准移动，表达流向、传递与因果链路。',
    tags: ['路径', '连线', '流动', '传递', '汇聚', '轨迹', 'SVG', 'ContinuousMotion'],
    path: 'src/components/ContinuousMotion.tsx',
  },
  {
    id: 'primitive/CameraRig',
    kind: 'primitive',
    category: 'camera-and-space',
    title: 'CameraRig / evalCamera（HTML 多面板舞台虚拟运镜容器）',
    question: '在多面板对照、代码终端细读或实操界面演示中，按需推拉摇移把当前口播焦点放大为主画面并在收束时拉回全景',
    summary: '按 CameraShot 关键帧序列在对数缩放空间做五次平滑推拉摇移并附极轻停留微呼吸，严格裁切于底部字幕安全区上方并配深／浅上下柔边渐隐，与 GridRulerBackdrop 配套按需使用。',
    tags: ['运镜', '推拉', '摇镜', '特写', '聚焦', '放大', '多面板', '代码细读', '字幕安全区', 'CameraRig'],
    path: 'src/components/CameraRig.tsx',
  },
  {
    id: 'primitive/MotionCamera',
    kind: 'primitive',
    category: 'camera-and-space',
    title: 'MotionCamera / SpringTransform / SpringAssembly（镜头推拉与群体展开收拢）',
    question: '在同一画布中推近局部细节、拉远看总览或从中心展开并聚回多个组件',
    summary: '提供确定性 SVG 相机坐标变换、弹簧位移动缩放与同源群体展开收拢能力。',
    tags: ['镜头', '推拉', '相机', '缩放', '总览', '局部', '展开', '聚合', '弹簧', 'ContinuousMotion'],
    path: 'src/components/ContinuousMotion.tsx',
  },
  {
    id: 'primitive/ProgressRing-ArrivalPulse',
    kind: 'primitive',
    category: 'interaction-and-feedback',
    title: 'ProgressRing / ArrivalPulse / ShapeMorph（进度环、到达波纹与形态变形）',
    question: '表达处理进度、信号抵达反馈或载体在简略与详情形态间变形',
    summary: '封装环形进度描边、到达扩散波纹与 SVG 路径插值变形，均按帧确定性求值。',
    tags: ['进度', '反馈', '波纹', '到达', '脉冲', '变形', '处理中', 'ContinuousMotion'],
    path: 'src/components/ContinuousMotion.tsx',
  },
  {
    id: 'primitive/GridRulerBackdrop',
    kind: 'primitive',
    category: 'light-and-material',
    title: 'GridRulerBackdrop（通用网格标尺动态背景底板）',
    question: '为口播视频提供统一的频道级动态暗室或浅色工程纸面背景，左侧数字标尺与水平网格同步极慢卷动并随语义色扫描微亮',
    summary: '后续所有新视频默认统一底板：支持 dark（默认深墨暗室）与 light（浅色工程纸面）双模式，左侧行号标尺与水平网格以 14 px/s 无缝同步卷动，扫描光梭随当前幕 accent 语义色柔和点亮经过的刻度，避开底部字幕区。',
    tags: ['背景', '底板', '标尺', '网格', '暗室', '浅色', '光晕', '扫描', '滚动', 'GridRulerBackdrop'],
    path: 'src/components/GridRulerBackdrop.tsx',
  },
  {
    id: 'primitive/MotionTransition',
    kind: 'primitive',
    category: 'continuity-and-transition',
    title: 'MotionTransition（场间过渡：fade / wipe / slide 横推）',
    question: '同主题换模块用淡化/擦除，观点大转折用横向推屏切入新界面',
    summary: '封装 @remotion/transitions 的 fade、wipe 与 slide（支持 from-right/left/top/bottom）及重叠时长校验。',
    tags: ['转场', '切屏', '横推', '推屏', '滑动', '淡入淡出', '擦除', '转折', 'MotionTransition'],
    path: 'src/components/MotionTransition.tsx',
  },
  {
    id: 'primitive/ShrinkChapterDeckBridge',
    kind: 'primitive',
    category: 'continuity-and-transition',
    title: 'ShrinkChapterDeckBridge（跨章缩屏双卡接棒与底部进度条桥）',
    question: '跨大章换景时替代顶部常驻胶囊，缩屏露出约 1.5 秒全片章节进度条并完成深浅或不同构图场景卡片横移接棒',
    summary: '将当前舞台微缩上抬为圆角视口，底部浮出多段式全片章节进度条，旧场景卡向左滑出、新场景卡从右侧滑入后铺满全屏，严格避开底部字幕安全区；附 evalShrinkBridge。',
    tags: ['缩屏', '进度条', '章节', '跨章', '双卡', '接棒', '换景', '亮暗切换', '去顶栏', 'ShrinkChapterDeckBridge'],
    path: 'src/components/ShrinkChapterDeckBridge.tsx',
  },
  {
    id: 'primitive/MagnifyingLoupe',
    kind: 'primitive',
    category: 'camera-and-space',
    title: 'MagnifyingLoupe（局部精密圆形光学放大镜与准星连线）',
    question: '不破坏全局构图的前提下，用圆形放大镜高清特写关键配置字段、隐式默认值或报错细节',
    summary: '带倍率角标、显微网格、十字准星与自动源锚点光学虚线引导的圆形放大镜组件，内部通过矢量高清重绘呈现局部细节，避免位图拉伸模糊。',
    tags: ['放大镜', '特写', '局部', '聚焦', '默认值', '配置字段', '准星', '显微', '光学', 'MagnifyingLoupe'],
    path: 'src/components/MagnifyingLoupe.tsx',
  },
  {
    id: 'primitive/ScanWipeReveal',
    kind: 'primitive',
    category: 'continuity-and-transition',
    title: 'ScanWipeReveal（全屏／画布语义色光刃扫描擦除转场）',
    question: '用高能垂直光刃自左向右或自右向左扫过全屏，无缝完成亮暗切场、2D 到 3D 翻幕或参数生效原地解锁',
    summary: '通过 clipPath 与带辉光的语义色扫描光刃实时揭露新场景或新状态，支持 ltr 与 rtl 方向，彻底取代生硬硬切。',
    tags: ['扫帘', '光刃', '擦除', '扫描', '亮暗切场', '翻幕', '无缝转场', '解锁', 'ScanWipeReveal'],
    path: 'src/components/ScanWipeReveal.tsx',
  },
];

const CJK_RE = /[\u4e00-\u9fff]+/g;
const WORD_RE = /[a-z0-9]+(?:[-_][a-z0-9]+)*/g;

/**
 * 将中英文混合文本切分为可用于打分的规范化词项：
 * - 英文/数字按小写词元提取（连字符复合词同时拆分基础词）
 * - 中文连续片段同时提取 2 字 bigram、3 字 trigram 及短词本身，解决无分词器时的中文匹配
 */
export function tokenize(text) {
  if (!text) return [];
  const lower = String(text).toLowerCase();
  const tokens = [];

  for (const m of lower.matchAll(WORD_RE)) {
    const word = m[0];
    if (word.length >= 2 || /^\d+$/.test(word)) {
      tokens.push(word);
    }
    if (word.includes('-') || word.includes('_')) {
      for (const part of word.split(/[-_]+/)) {
        if (part.length >= 2) tokens.push(part);
      }
    }
  }

  for (const m of lower.matchAll(CJK_RE)) {
    const seq = m[0];
    if (seq.length === 1) {
      tokens.push(seq);
      continue;
    }
    if (seq.length <= 4) {
      tokens.push(seq);
    }
    for (let i = 0; i < seq.length - 1; i++) {
      tokens.push(seq.slice(i, i + 2));
    }
    for (let i = 0; i < seq.length - 2; i++) {
      tokens.push(seq.slice(i, i + 3));
    }
  }

  return tokens;
}

function extractQueryTerms(query) {
  const raw = String(query ?? '').trim();
  if (!raw) return {phrases: [], tokens: []};
  const phrases = raw
    .split(/[\s,，、/|+]+/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length >= 2);
  const tokens = Array.from(new Set(tokenize(raw)));
  return {phrases, tokens};
}

function stripMarkdown(line) {
  return line
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^>\s*/, '')
    .trim();
}

function parseMarkdownMeta(content) {
  const lines = content.split(/\r?\n/);
  let title = '';
  const headings = [];
  const summaryLines = [];
  let inFrontmatter = false;
  let seenTitle = false;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (i === 0 && trimmed === '---') {
      inFrontmatter = true;
      continue;
    }
    if (inFrontmatter) {
      if (trimmed === '---') inFrontmatter = false;
      continue;
    }

    if (!title && trimmed.startsWith('# ')) {
      title = stripMarkdown(trimmed.slice(2));
      seenTitle = true;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      if (headings.length < 8) {
        headings.push(stripMarkdown(trimmed.slice(3)));
      }
      if (summaryLines.length > 0) continue;
      continue;
    }

    if (seenTitle && headings.length === 0) {
      if (!trimmed) {
        if (summaryLines.length > 0) break;
        continue;
      }
      if (
        trimmed.startsWith('|') ||
        trimmed.startsWith('来源：') ||
        trimmed.startsWith('```') ||
        trimmed.startsWith('>')
      ) {
        if (summaryLines.length > 0) break;
        continue;
      }
      summaryLines.push(stripMarkdown(trimmed));
      if (summaryLines.join(' ').length >= 130) break;
    }
  }

  const rawSummary = summaryLines.join(' ').replace(/\s+/g, ' ').trim();
  const summary = rawSummary.length > 130 ? `${rawSummary.slice(0, 128)}…` : rawSummary;

  return {title, summary, headings};
}

function parseReadmeQuestions(readmePath) {
  const map = new Map();
  if (!fs.existsSync(readmePath)) return map;
  const text = fs.readFileSync(readmePath, 'utf8');
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('|')) continue;
    const cols = line
      .split('|')
      .map((c) => c.trim())
      .filter(Boolean);
    if (cols.length < 2) continue;
    const m = cols[1].match(/\[([^\]]+)\]\(([^)]+\.md)\)/);
    if (!m) continue;
    const relPath = m[2].replace(/^\.\//, '');
    const question = stripMarkdown(cols[0]);
    if (question && question !== '当前表达问题' && question !== '当前问题') {
      map.set(relPath, question);
    }
  }
  return map;
}

function parseTemplates(templatesReadmePath) {
  const entries = [];
  if (!fs.existsSync(templatesReadmePath)) return entries;
  const text = fs.readFileSync(templatesReadmePath, 'utf8');
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('| `')) continue;
    const cols = line
      .split('|')
      .map((c) => c.trim())
      .filter(Boolean);
    if (cols.length < 3) continue;
    const idMatch = cols[0].match(/`([^`]+)`/);
    if (!idMatch) continue;
    const tplId = idMatch[1];
    const task = stripMarkdown(cols[1]);
    entries.push({
      id: `template/${tplId}`,
      kind: 'template',
      category: 'visual-template',
      title: `模板 ${tplId}`,
      question: task,
      summary: task,
      headings: [],
      tags: ['模板', 'template', tplId],
      path: `templates/visual/${tplId}/index.tsx`,
    });
  }
  return entries;
}

/**
 * 实时扫描仓库中的全部参考文档、模板与共享原语，无需维护易过期的静态索引文件。
 */
export function loadReferenceCatalog(projectRoot) {
  const root = path.resolve(projectRoot);
  const refsDir = path.join(root, 'references');
  const readmeQuestions = parseReadmeQuestions(path.join(refsDir, 'README.md'));
  const entries = [];

  // 1. 共享代码原语
  for (const prim of PRIMITIVE_CATALOG) {
    if (fs.existsSync(path.join(root, prim.path))) {
      entries.push({...prim, headings: []});
    }
  }

  // 2. 正式视觉模板
  entries.push(...parseTemplates(path.join(root, 'templates', 'README.md')));

  // 3. references/techniques/<category>/*.md
  const techDir = path.join(refsDir, 'techniques');
  if (fs.existsSync(techDir)) {
    const cats = fs
      .readdirSync(techDir)
      .filter((d) => fs.statSync(path.join(techDir, d)).isDirectory())
      .sort();

    for (const cat of cats) {
      const catDir = path.join(techDir, cat);
      const files = fs
        .readdirSync(catDir)
        .filter((f) => f.endsWith('.md'))
        .sort();

      for (const file of files) {
        const relFromRefs = `techniques/${cat}/${file}`;
        const fullPath = path.join(catDir, file);
        const content = fs.readFileSync(fullPath, 'utf8');
        const {title, summary, headings} = parseMarkdownMeta(content);
        const slug = file.replace(/\.md$/, '');
        entries.push({
          id: `${cat}/${slug}`,
          kind: 'technique',
          category: cat,
          title: title || slug,
          question: readmeQuestions.get(relFromRefs) || '',
          summary,
          headings,
          tags: [cat, CATEGORY_LABELS[cat] || '', slug],
          path: `references/${relFromRefs}`,
        });
      }
    }
  }

  // 4. references/ 根目录与 direction/ 总纲方法文档
  const guideSources = [
    {dir: refsDir, prefix: '', skip: new Set(['README.md', 'QUICK-PICK.md'])},
    {dir: path.join(refsDir, 'direction'), prefix: 'direction/', skip: new Set()},
  ];

  for (const src of guideSources) {
    if (!fs.existsSync(src.dir)) continue;
    const files = fs
      .readdirSync(src.dir)
      .filter((f) => f.endsWith('.md') && !src.skip.has(f))
      .sort();

    for (const file of files) {
      const relFromRefs = `${src.prefix}${file}`;
      const fullPath = path.join(src.dir, file);
      const content = fs.readFileSync(fullPath, 'utf8');
      const {title, summary, headings} = parseMarkdownMeta(content);
      const slug = file.replace(/\.md$/, '');
      entries.push({
        id: `guide/${src.prefix}${slug}`,
        kind: 'guide',
        category: src.prefix ? 'direction' : 'topic-guide',
        title: title || slug,
        question: readmeQuestions.get(relFromRefs) || '',
        summary,
        headings,
        tags: [slug, src.prefix ? '导演方法' : '主题指南'],
        path: `references/${relFromRefs}`,
      });
    }
  }

  return entries;
}

export function summarizeCatalog(entries) {
  const byCategory = {};
  const byKind = {technique: 0, template: 0, primitive: 0, guide: 0};

  for (const e of entries) {
    byKind[e.kind] = (byKind[e.kind] || 0) + 1;
    if (e.kind === 'technique') {
      byCategory[e.category] = (byCategory[e.category] || 0) + 1;
    }
  }

  const categories = Object.keys(byCategory)
    .sort()
    .map((key) => ({
      category: key,
      label: CATEGORY_LABELS[key] || key,
      count: byCategory[key],
    }));

  return {
    total: entries.length,
    byKind,
    categories,
  };
}

function matchesCategory(entry, categoryFilter) {
  if (!categoryFilter) return true;
  const f = categoryFilter.trim().toLowerCase();
  const label = (CATEGORY_LABELS[entry.category] || '').toLowerCase();
  return entry.category.toLowerCase().includes(f) || label.includes(f);
}

/**
 * 基于多字段加权与逆文档频率（BM25 风格）检索匹配项。
 */
export function searchReferences(entries, options = {}) {
  const query = String(options.query ?? '').trim();
  const kind = options.kind ?? 'all';
  const category = options.category ? String(options.category).trim() : '';
  const top = options.top ?? 6;

  if (!VALID_KINDS.includes(kind)) {
    throw new Error(`无效 --kind：${kind}，可选值：${VALID_KINDS.join(', ')}`);
  }
  if (!Number.isInteger(top) || top <= 0 || top > 50) {
    throw new Error('--top 须为 1 到 50 之间的正整数');
  }
  if (!query && !category) {
    throw new Error('请提供查询关键词，或使用 --category / --list-categories');
  }

  const pool = entries.filter((e) => {
    if (kind !== 'all' && e.kind !== kind) return false;
    if (!matchesCategory(e, category)) return false;
    return true;
  });

  if (!query) {
    return pool.slice(0, top).map((entry) => ({
      ...entry,
      score: 1,
      matchedTerms: category ? [category] : [],
    }));
  }

  const {phrases, tokens} = extractQueryTerms(query);
  if (tokens.length === 0 && phrases.length === 0) {
    throw new Error('查询词缺少有效中英文字符');
  }

  // 构建文档词频与 IDF
  const docFreq = new Map();
  const prepared = pool.map((entry) => {
    const titleText = `${entry.title} ${entry.question} ${CATEGORY_LABELS[entry.category] || ''}`.toLowerCase();
    const bodyText = `${entry.summary} ${entry.headings.join(' ')} ${entry.tags.join(' ')} ${entry.id}`.toLowerCase();
    const titleTokens = new Set(tokenize(titleText));
    const bodyTokens = new Set(tokenize(bodyText));
    const allTokens = new Set([...titleTokens, ...bodyTokens]);

    for (const t of allTokens) {
      docFreq.set(t, (docFreq.get(t) || 0) + 1);
    }

    return {entry, titleText, bodyText, titleTokens, bodyTokens};
  });

  const N = Math.max(1, prepared.length);
  const scored = [];

  for (const doc of prepared) {
    let score = 0;
    const matched = new Set();

    // 1. 完整词组精确命中（最高权重，兼顾短中文意图词如「条件」「筛选」「收束」）
    for (const phrase of phrases) {
      if (doc.titleText.includes(phrase)) {
        score += 10 + Math.min(8, phrase.length * 1.5);
        matched.add(phrase);
      } else if (doc.bodyText.includes(phrase)) {
        score += 5 + Math.min(5, phrase.length);
        matched.add(phrase);
      }
    }

    // 2. 分词 / 二元切片 IDF 加权打分
    for (const tok of tokens) {
      const df = docFreq.get(tok) || 0;
      if (df === 0) continue;
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      const lenBoost = tok.length >= 3 ? 1.35 : 1;

      if (doc.titleTokens.has(tok)) {
        score += 3.2 * idf * lenBoost;
        matched.add(tok);
      } else if (doc.bodyTokens.has(tok)) {
        score += 1.6 * idf * lenBoost;
        matched.add(tok);
      }
    }

    if (score > 0) {
      // 可直接调用的原语与模板在同等相关度下略微优先，减少“看完文档还要重写”
      const kindBonus =
        doc.entry.kind === 'primitive' ? 1.12 : doc.entry.kind === 'template' ? 1.08 : 1.0;
      scored.push({
        ...doc.entry,
        score: Number((score * kindBonus).toFixed(2)),
        matchedTerms: Array.from(matched).slice(0, 6),
      });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return scored.slice(0, top);
}
