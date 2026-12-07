# 从原始资料到 MP4：文档使用地图

## 框架总览图

先看制作主线、Skill、规范与产物的对应关系，再按下文定位具体章节。

![从原始资料到 MP4 的制作与文档框架](VIDEO-PRODUCTION-FRAMEWORK.svg)

[打开矢量图，可放大查看](VIDEO-PRODUCTION-FRAMEWORK.svg)。图中简称及具体章节以本文和原文为准。

## 用途与读法

本文用于定位每个制作环节的输入、产物、操作指引及交接要求。执行规则以链接指向的原文为准，工具命令在 [scripts/README.md](../scripts/README.md) 维护。

这里的「使用文档」指 Agent 在工作位置读取并落实要求，不表示脚本会自动读取这些 Markdown。脚本实际消费的是口播、JSON、音频、配置及代码等产物；读取规范、调用工具、检查结果是不同动作。

每次先定位当前环节，再读该环节列出的必读内容；「按需」项只在对应问题出现时展开。恢复制作时根据本条视频的制作记录及实际产物重新定位，不靠一次性通读后的记忆。下列编号用于查阅，可以在设计、实现和返修之间往返，不增加生产阶段或阅读打卡。

## 各类文档负责什么

下表列出各类流程文档的职责，后文按制作顺序定位。

| 文件或目录 | 在什么时候起作用 | 主要解决什么问题 |
|---|---|---|
| [CLAUDE.md](../CLAUDE.md)、[ROADMAP.md](../ROADMAP.md) | 开始／恢复制作，确认边界与当前能力时 | 项目规则、授权边界、当前进度及待验证能力 |
| `docs/` 中的各篇规范 | 从保存原文到交付，按当前任务查对应篇章 | 制作流程、确认与变更、TTS 环境及渲染交付；各篇职责见「按文件反查」 |
| `.claude/skills/` 中的四份制作 Skill | 进入各自阶段及交接时 | 指导 Agent 做哪些工作、何时读相关资料、怎样检查和交接；具体分工见下方 Skill 表 |
| `contracts/video-production/current/` 中的 Schema 与示例 | 编写、核对分镜以及实现读取分镜时 | 定义字段、结构及合法写法；结构合法不能证明视觉设计成立 |
| [scripts/README.md](../scripts/README.md) | 系列处理、TTS、输入包、预览、渲染及工具排障 | 说明命令、配置、输入输出与检查覆盖；工具执行成功不能证明画面质量合格 |
| 当前视频的资料、分镜与实现代码 | 各阶段生成、消费和返修时 | 保存本条视频的实际内容和实现，作为交接与返修依据 |

## 全程路线

```text
原始资料
  → ① 开始／恢复与范围核对
  → ② 保存原文、选择系列与封面
  → ③ 依据原文同步设计分镜与口播
  → ④ Agent 口播审核与 3 场景 HTML 分镜预览（storyboard-sketch.html，默认必做、可按需跳过）
  → ⑤ 用户对照分镜稿与 HTML 预览确认分镜
  → ⑥ TTS 输入 → 真实音频、字幕、Timeline
  → ⑦ 真实时间映射与 React／Remotion 实现
  → ⑧ 独立输入包与正式预览
  → ⑨ Agent 完整观看／试听、返修 → 用户确认画面
  → ⑩ 明确授权当前输入渲染 → 本地或 GitHub → MP4 → 用户验收
```

四份 Skill 的交接关系：

| Skill | 负责的工作 | 交接位置 |
|---|---|---|
| [video-production](../.claude/skills/video-production/SKILL.md) | 原文、分镜与口播及用户确认 | 分镜确认后交给 TTS Skill |
| [narrated-video-tts](../.claude/skills/narrated-video-tts/SKILL.md) | 派生 TTS 输入、调用生成脚本、核对真实音频／字幕／Timeline | 真实时间资料就绪后交给实现 Skill |
| [visual-prototype-remotion](../.claude/skills/visual-prototype-remotion/SKILL.md) | 正式 Remotion 实现、观看试听、返修及用户画面确认 | 中途调用交付 Skill 准备预览；画面确认并获渲染授权后交给交付 Skill |
| [video-render](../.claude/skills/video-render/SKILL.md) | 独立输入包、Studio 预览、本地或 GitHub 交付与恢复 | 准备预览后返回实现 Skill；正式交付后交用户验收 |

Skill 文件当前均较短，进入环节时读取整份；下面用步骤名称或编号定位其中的实际工作。

## ① 开始或恢复：确定正在做什么、可以改什么

**输入**：用户任务、原始资料；恢复时还包括已有制作记录、代码和媒体。

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">此时用它做什么</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">出现问题时对照什么</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><code style="white-space: normal; overflow-wrap: anywhere;">~/.claude/CLAUDE.md</code></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「动手前确认」「工具使用约束」「红线操作」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">核对任务和操作授权</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否越过讨论范围或执行未授权操作</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../CLAUDE.md" style="overflow-wrap: anywhere;">CLAUDE.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「项目定位」「规则与 Skill 路由」「仓库边界」「项目底线」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">确定项目流程、存放位置及规则入口</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否走错流程、写错位置或修改完成态视频</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../ROADMAP.md" style="overflow-wrap: anywhere;">ROADMAP.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「当前阶段」「进行中」「阻塞与待承接资料」「最近验证」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">核对工具实际能力与未验范围</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否把尚未接入或尚未验证的能力当作已可用</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="DIRECT-VIDEO-PRODUCTION.md" style="overflow-wrap: anywhere;">DIRECT-VIDEO-PRODUCTION.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「文档用途与使用方法」「制作记录、用户确认与变更处理」「完成态与资料保护」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">定位新建／恢复工作及允许修改的范围</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">当前版本、原确认和复用范围是否判断正确</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><code style="white-space: normal; overflow-wrap: anywhere;">videos/&lt;slug&gt;/production-record.md</code>；存在时只读核对 <code style="white-space: normal; overflow-wrap: anywhere;">harness/projects/&lt;slug&gt;/state.json</code></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">当前工作、确认范围、问题与未验事项、完成状态</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">根据本条视频事实定位进度</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">记录是否对应实际产物，是否遗漏已有确认或完成标记</td>
</tr>
</tbody>
</table>

**输出与去向**：确定本次工作位置及范围；沿用直接制作入口，在 `videos/<slug>/` 建立或复用唯一制作记录，再按实际工作位置继续。恢复视频从实际缺口进入后续对应环节，无需机械重走全部步骤。

## ② 保存原文与选择封面

**输入**：用户提供的文章、文档、示例及其他原始资料。

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">此时用它做什么</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">出现问题时对照什么</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../.claude/skills/video-production/SKILL.md" style="overflow-wrap: anywhere;">.claude/skills/video-production/SKILL.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">第 1 步「原文与封面」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">保存本条视频的原文快照</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">原文快照是否完整、是否对应用户提供的资料</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="AGENT-SERIES-COVER.md#系列选择与封面快照" style="overflow-wrap: anywhere;">AGENT-SERIES-COVER.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「系列选择与封面快照」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">展示实际选项，由用户选择并保存封面快照</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否自动猜测系列、选错封面或未保留本条快照</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../scripts/README.md#日常使用" style="overflow-wrap: anywhere;">scripts/README.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「日常使用」中的 <code style="white-space: normal; overflow-wrap: anywhere;">video-series</code> 命令</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">列出、创建、补封面及保存系列选择</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">命令参数和实际 <code style="white-space: normal; overflow-wrap: anywhere;">cover.json</code> 是否一致</td>
</tr>
</tbody>
</table>

**输出与去向**：`videos/<slug>/source.md`、`cover.json` 及 `assets/cover/` 中选中系列的封面快照。系列由用户选择，下一步以原文快照为依据同步设计分镜与口播。

## ③ 分镜与口播同步设计

按[制作 Skill](../.claude/skills/video-production/SKILL.md)第 2--3 步，依据原文逐幕同步设计画面和口播。分镜只维护唯一结构化文件 `storyboard.json`（不再生成文字版 `storyboard.md`）。字段查 [Schema](../contracts/video-production/current/storyboard.schema.json)及[示例](../contracts/video-production/current/examples/storyboard.json)。

## ④ Agent 审核口播与 3 场景 HTML 分镜预览

对照实际资料检查口播事实、可朗读性和教学完整性，并按制作 Skill 第 4 步完成分镜红牌自审。通过后默认按第 5 步选取全片 **3 个代表场景**（优先覆盖高光因果机制、跨场构图变化与典型多镜头切换），在 `videos/<slug>/preview/storyboard-sketch.html` 生成单文件零依赖 HTML 预览（还原统一底板、语义色、字号 `>= 20px`、紧凑安全区、清屏多镜头切换、`CameraRig` 焦点运镜模拟与字幕对照，不碰 `src/RenderInputRoot.tsx`），Agent 抽帧自检修复后再与同一版分镜、口播一并提交用户（用户可显式跳过 HTML 预览）。

## ⑤ 用户确认分镜，确定后续输入

**输入**：Agent 审核通过的口播、修订后的分镜、3 场景 `storyboard-sketch.html` 预览（未跳过时），以及理解方案所需的来源、素材和风格／封面信息。

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">此时用它做什么</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">出现问题时对照什么</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../.claude/skills/video-production/SKILL.md" style="overflow-wrap: anywhere;">.claude/skills/video-production/SKILL.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">第 5～6 步「3 场景 HTML 分镜预览」「用户确认与交接」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">提交 3 场景 `storyboard-sketch.html`、同版已审核口播与唯一 `storyboard.json`；共性问题一次推广全片</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否提交错版本或遗漏理解方案所需资料</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="DIRECT-VIDEO-PRODUCTION.md#制作记录用户确认与变更处理" style="overflow-wrap: anywhere;">DIRECT-VIDEO-PRODUCTION.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「制作记录、用户确认与变更处理」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">保存明确决定、版本与范围，判断变更后确认是否仍有效</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><code style="white-space: normal; overflow-wrap: anywhere;">production-record.md</code> 的确认能否对应当前输入</td>
</tr>
</tbody>
</table>

**输出与去向**：制作记录中的 Agent 口播审核结果、用户分镜确认及准确范围；每次确认沿用同一 `videos/<slug>/preview/storyboard-sketch.html` 与唯一真源 `videos/<slug>/storyboard.json`。返修原位修改 `storyboard.json` 并同步更新 HTML 预览，仅更新受影响下游，不另起审核目录；路径不变不代表修改后自动获得确认。分镜未确认时返回分镜修改；确认后进入 TTS。分镜确认不代替实际画面确认或渲染授权。

## ⑥ TTS、字幕与真实 Timeline：由 Agent 调脚本生成

**输入**：审核通过的纯口播、分镜确认记录、明确的服务配置和有效外发授权。

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">此时用它做什么</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">出现问题时对照什么</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../.claude/skills/narrated-video-tts/SKILL.md" style="overflow-wrap: anywhere;">.claude/skills/narrated-video-tts/SKILL.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">开头及第 1～5 步</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">核对输入，依次派生、生成、验证及交接</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否跳步、使用未审核口播或未交接完整产物</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="TTS-SETUP.md#环境与配置" style="overflow-wrap: anywhere;">TTS-SETUP.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「环境与配置」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">复用并核对 Python、TTS 模块、媒体工具和配置路径</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">缺依赖、路径错误或执行环境与既有成功环境不一致</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="TTS-SETUP.md#服务选择与外发授权" style="overflow-wrap: anywhere;">TTS-SETUP.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「服务选择与外发授权」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">核对服务目的地、发送内容和有效授权</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否选错服务、扩大外发范围或重复询问已有授权</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../scripts/README.md#tts-配置与结果" style="overflow-wrap: anywhere;">scripts/README.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「日常使用」中的 <code style="white-space: normal; overflow-wrap: anywhere;">video-tts build／generate／validate</code>；「TTS 配置与结果」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">调用脚本，核对配置优先级、返回结果与验证覆盖</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">实际参数、服务配置和结果是否符合本次输入</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="TTS-SETUP.md#产物交接与失败恢复" style="overflow-wrap: anywhere;">TTS-SETUP.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「产物交接与失败恢复」；显式使用百炼时读「百炼 ASR 文本与时间映射」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">核对新生成／缓存复用、产物一致性、失败恢复及 ASR 映射</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否复用过期音频、错误改写字幕、无效重试或漏交词级证据</td>
</tr>
</tbody>
</table>

**按需**：显式使用百炼时再读「百炼 ASR 文本与时间映射」。

**实际资料链**：

```text
videos/<slug>/narration-script.md
  → build → videos/<slug>/tts-script.json
  → generate + provider 配置 → 真实音频
  → 同一 TTS 文本与真实音频 → 字幕及真实 Timeline
  → 核对结果 → videos/<slug>/generated/
```

**输出与去向**：`videos/<slug>/generated/` 中的音频、逐幕字幕、`audio-manifest.json`、`subtitle-manifest.json`、`timeline-manifest.json`、完整 SRT／VTT，以及有可用边界时的 `word-timing.json`。临时稿与生成缓存放本视频 `work/tts/`，有效资料交给实现环节；实际发音与完整正常速度试听仍需后续感官检查。

## ⑦ 映射真实时间并编写 React／Remotion

**输入**：同版确认分镜、审核通过的口播、真实音频／字幕／Timeline、可用词级证据、本条风格与封面。

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">此时用它做什么</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">出现问题时对照什么</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../.claude/skills/visual-prototype-remotion/SKILL.md" style="overflow-wrap: anywhere;">.claude/skills/visual-prototype-remotion/SKILL.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">开头及第 1～3 步</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">根据确认分镜和真实 Timeline 编写组件</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否使用错版分镜、旧音频</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="AGENT-SERIES-COVER.md#片头与正文时间" style="overflow-wrap: anywhere;">AGENT-SERIES-COVER.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「片头与正文时间」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">由统一入口将正文画面、音频和字幕整体偏移一次</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否重复片头、重复偏移或正文声画进入不一致</td>
</tr>
</tbody>
</table>

**实现依据**：时间公共能力查 [src/lib/timing.ts](../src/lib/timing.ts)，按[实现 Skill「真实时间映射」](../.claude/skills/visual-prototype-remotion/SKILL.md#真实时间映射)核对词级证据与当前输入；文件中存在估算能力不代表可以用估算替代正式同步依据。

**输出与去向**：`videos/<slug>/src/` 中的正式 React／Remotion 组件、配置及必要时间绑定；专属素材位于本视频 `assets/`，播放引用为 `local-assets/<slug>/...`，由快照内素材提供。实现完成后准备当前快照，不使用失效输入代表当前代码。

## ⑧ 准备独立输入包并加载正式预览

**输入**：当前视频的正式代码、确认分镜、口播、真实媒体与 Manifest、素材及封面。

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">此时用它做什么</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">出现问题时对照什么</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../.claude/skills/visual-prototype-remotion/SKILL.md" style="overflow-wrap: anywhere;">.claude/skills/visual-prototype-remotion/SKILL.md</a>；<a href="../.claude/skills/video-render/SKILL.md" style="overflow-wrap: anywhere;">.claude/skills/video-render/SKILL.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">前者第 3 步；后者第 1 步「准备预览」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">准备当前包，加载后返回观看环节</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否把准备预览当作已完成观看或已获渲染授权</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="RENDER-DELIVERY-BASELINE.md#独立输入" style="overflow-wrap: anywhere;">RENDER-DELIVERY-BASELINE.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「独立输入」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">准备同版快照与 ZIP，统一预览和渲染输入</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否预览旧包、打包遗漏素材或实际渲染版本不同</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../scripts/README.md#日常使用" style="overflow-wrap: anywhere;">scripts/README.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「日常使用」中的 <code style="white-space: normal; overflow-wrap: anywhere;">video-input prepare／validate／install</code>、<code style="white-space: normal; overflow-wrap: anywhere;">video-preview</code> 命令及目录说明</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">明确组件、导出名及 Composition ID 后加载</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否指定错组件、配置、包目录或预览入口</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="DIRECT-VIDEO-PRODUCTION.md#制作流程资料与文档入口" style="overflow-wrap: anywhere;">DIRECT-VIDEO-PRODUCTION.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「制作流程、资料与文档入口」末段的 Studio 保护要求</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">操作前核对现有入口及正在使用的预览</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否覆盖共用入口或关闭正在使用的 Studio</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="AGENT-SERIES-COVER.md#核对与变更" style="overflow-wrap: anywhere;">AGENT-SERIES-COVER.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「核对与变更」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">对照选择、快照、分镜和输入包</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">封面选错、快照字节或封面信息不一致</td>
</tr>
</tbody>
</table>

**输出与去向**：`videos/<slug>/render-input/direct-<stamp>/`、同层 ZIP／SHA-256 和 `render-input/direct-current.json` 指针；预览会话及隔离 public 在本视频 `preview/<session>/`，共享入口为 `src/RenderInputRoot.tsx`。完成态包的只读预览会话放系统临时目录，不回写视频目录。记录本次包和 Composition ID，返回实现 Skill 观看试听。这里使用交付 Skill 不意味着已执行渲染。

## ⑨ 完整观看、正常速度试听、返修与画面确认

**输入**：当前独立包加载的正式动态画面、真实音频与字幕。

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">此时用它做什么</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">出现问题时对照什么</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../.claude/skills/visual-prototype-remotion/SKILL.md" style="overflow-wrap: anywhere;">.claude/skills/visual-prototype-remotion/SKILL.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">第 4～6 步</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">Agent 完整观看、试听、返修并记录，再交用户确认</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否跳过实际检查，或修后未重看衔接</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="AGENT-SERIES-COVER.md#核对与变更" style="overflow-wrap: anywhere;">AGENT-SERIES-COVER.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「核对与变更」中的实际观看要求</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">看封面结束和正文声画字幕进入</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否重复片头、时长不合适或声画错位</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="DIRECT-VIDEO-PRODUCTION.md" style="overflow-wrap: anywhere;">DIRECT-VIDEO-PRODUCTION.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「制作记录、用户确认与变更处理」「交付说明」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">说明当前预览、真实发现、修正、未验及确认范围</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否隐瞒未验、沿用失效确认或要求无关内容返工</td>
</tr>
</tbody>
</table>

**输出与去向**：修正后的当前版本、Agent 实际观看／试听记录；满足[观看、试听与画面确认](DIRECT-VIDEO-PRODUCTION.md#观看试听与画面确认)的提交条件后，再由用户明确确认画面。代码或媒体变化后按影响范围更新包和复查；影响口播或分镜时返回相应审核／确认位置。必要感官检查无法完成或仍有质量阻断时说明缺口、影响和待验范围，不报画面审查通过，不能用截图、解码或结构检查冒充完整观看／试听。

## ⑩ 渲染、MP4 交付与用户验收

**输入**：用户已确认画面的当前包、Composition ID，以及覆盖当前输入的明确渲染授权。

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">此时用它做什么</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">出现问题时对照什么</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../.claude/skills/video-render/SKILL.md" style="overflow-wrap: anywhere;">.claude/skills/video-render/SKILL.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">第 2～4 步</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">确定方式、执行与恢复、交付结果</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否越过授权、错误重启或未核实结果就称已交付</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="RENDER-DELIVERY-BASELINE.md#范围与授权" style="overflow-wrap: anywhere;">RENDER-DELIVERY-BASELINE.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「范围与授权」「独立输入」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">核对当前画面确认、渲染授权和同版输入</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">实际 MP4 是否来自用户确认的包和 Composition</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="DIRECT-VIDEO-PRODUCTION.md" style="overflow-wrap: anywhere;">DIRECT-VIDEO-PRODUCTION.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「交付说明」「制作记录、用户确认与变更处理」中的验收收尾</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">报告输出和未验范围，记录用户验收后再完成</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否把预期路径当实际产物，或用户未验收就标记完成</td>
</tr>
</tbody>
</table>

<table style="width: 100%; table-layout: fixed;">
<colgroup><col width="25%"><col width="25%"><col width="25%"><col width="25%"></colgroup>
<thead>
<tr>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">交付分支／使用条件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">使用文件</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">具体部分</th>
<th width="25%" style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">排查问题</th>
</tr>
</thead>
<tbody>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">本地渲染与中断恢复</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="RENDER-DELIVERY-BASELINE.md#本地" style="overflow-wrap: anywhere;">RENDER-DELIVERY-BASELINE.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「本地」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">预检失败、编码／音轨／解码错误、中断后重复启动</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">本地工具调用</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../scripts/README.md#本地渲染环境" style="overflow-wrap: anywhere;">scripts/README.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「日常使用」中的 <code style="white-space: normal; overflow-wrap: anywhere;">video-render check／render／inspect</code>；「本地渲染环境」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">参数、环境、原进程、日志和输出目录是否对应当前任务</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">明确选择 GitHub</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="RENDER-DELIVERY-BASELINE.md#github成功基线与认证" style="overflow-wrap: anywhere;">RENDER-DELIVERY-BASELINE.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「GitHub成功基线与认证」「发布、代码与派发」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">环境权限、成功基线、URL／SHA 绑定、代码分支、重复派发及 Artifact 有效性</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">GitHub 工具调用</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="../scripts/README.md#github-操作" style="overflow-wrap: anywhere;">scripts/README.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「GitHub 操作」中的发布、预检、绑定、派发和查询命令</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">实际参数及 dispatchId／Run 是否正确，是否查错运行</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">新系列或环境变化且需要 GitHub 检查</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="RENDER-DELIVERY-BASELINE.md#smoke-检查" style="overflow-wrap: anywhere;">RENDER-DELIVERY-BASELINE.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">「Smoke 检查」</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否误将 Smoke 作为每条视频必经流程</td>
</tr>
<tr>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">判断验证覆盖</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;"><a href="RENDER-DELIVERY-BASELINE.md#ci与验证" style="overflow-wrap: anywhere;">RENDER-DELIVERY-BASELINE.md</a>；<a href="../ROADMAP.md" style="overflow-wrap: anywhere;">ROADMAP.md</a></td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">前者「CI与验证」；后者当前验证与缺口</td>
<td style="vertical-align: top; white-space: normal; overflow-wrap: anywhere; word-break: normal;">是否把静态／模拟检查当真实远程交付成功</td>
</tr>
</tbody>
</table>

### 本地路径

读取交付基线「本地」，以及工具说明「日常使用」中的本地 check／render／inspect 和「本地渲染环境」。Agent 先预检，再按授权执行；中断时查询原进程与结果。

实际输出位置按本次工具结果核对，正常路径为 `videos/<slug>/output/<task>/<slug>.mp4`；独立工作区、日志和结果记录位于同一任务目录。机器检查覆盖规格、帧数、音轨及解码，不代替成片观看验收。

### GitHub 路径，仅明确选择时使用

依次读取交付基线的「GitHub成功基线与认证」「发布、代码与派发」，调用方式查工具说明「GitHub 操作」。Agent 在对应授权内完成实际工作区预检、输入发布与持久绑定、精确代码清单的提交推送及派发；结果不确定时查原 dispatchId／Run。

本地绑定保存于本视频 `render-input/`，预检与派发记录保存于 `output/github/<sha>/`；实际下载的 Artifact 放本视频 `output/`。实际 Run 成功且 Artifact 有效后交用户下载及验收；接受派发不等于 MP4 已完成。「Smoke 检查」只在新系列或环境变化且需要相应 GitHub 检查时按需读取，不是每条视频的必经环节。「CI与验证」用于区分静态检查和真实 Actions 结果。

### 验收后收尾

最终 MP4 由用户验收。按直接制作入口先保存成片确认、实际交付结果和产物位置，最后将制作记录顶部改为 `状态：completed`；此后关联产物及制作记录永久只读。

## 按文件反查：这份文档究竟什么时候用

下表同时说明每份文件负责什么、什么时候使用。①～⑩ 是本文的查阅编号；具体执行及排查对象见前面同号环节。同一文件会在不同环节使用不同部分，不要求每次整篇重读。

| 文件或目录入口 | 主要作用 | 使用环节 → 对应部分 |
|---|---|---|
| [CLAUDE.md](../CLAUDE.md) | 项目规则、授权与仓库边界 | ① 项目定位、规则路由、仓库边界、项目底线；发生流程改造时查「直接制作与变更」；⑧～⑩ 查「预览与交付」；维护可复用能力时查「工程和质量沉淀」 |
| [ROADMAP.md](../ROADMAP.md) | 当前进度、能力缺口与验证状态 | ① 定位当前阶段与能力缺口；⑥～⑩ 在依赖工具能力、报告验证结果时核对「进行中」「阻塞与待承接资料」「最近验证」 |
| [docs/DIRECT-VIDEO-PRODUCTION.md](DIRECT-VIDEO-PRODUCTION.md) | 直接协作流程、确认与变更、记录及交付说明 | ①「文档用途与使用方法」「完成态与资料保护」；⑤及所有返修「制作记录、用户确认与变更处理」；⑧「制作流程、资料与文档入口」末段；⑨～⑩「交付说明」；⑩ 验收后的记录收尾 |
| [docs/AGENT-SERIES-COVER.md](AGENT-SERIES-COVER.md) | 系列身份、封面选择与快照、统一片头及正文偏移 | ②「系列选择与封面快照」；⑦「片头与正文时间」；⑧⑨及封面变更「核对与变更」 |
| [docs/TTS-SETUP.md](TTS-SETUP.md) | TTS 环境、服务与外发条件、时间资料交接和恢复 | ⑥生成前「环境与配置」「服务选择与外发授权」；显式使用百炼时「百炼 ASR 文本与时间映射」；交接、复用或失败时「产物交接与失败恢复」 |
| [docs/RENDER-DELIVERY-BASELINE.md](RENDER-DELIVERY-BASELINE.md) | 预览与渲染输入一致性、交付执行与认证恢复 | ⑧「独立输入」「预览与会话资料」；⑩「范围与授权」，本地分支查「本地」，GitHub 分支查「GitHub成功基线与认证」「发布、代码与派发」；仅条件满足时「Smoke 检查」；判断验证覆盖查「CI与验证」 |
| [.claude/skills/video-production/SKILL.md](../.claude/skills/video-production/SKILL.md) | 保存原文、同步设计分镜与口播、3 场景 HTML 预览及交接用户确认 | ② 第 1 步；③ 第 2～3 步；④ 第 4～5 步；⑤ 第 6 步 |
| [.claude/skills/narrated-video-tts/SKILL.md](../.claude/skills/narrated-video-tts/SKILL.md) | 组织真实音频、字幕及 Timeline 的脚本生成与核对 | ⑥ 开头及第 1～5 步；修改口播或配置后重新核对范围 |
| [.claude/skills/visual-prototype-remotion/SKILL.md](../.claude/skills/visual-prototype-remotion/SKILL.md) | 把分镜和选用设计方法落实为画面，组织观看、试听和返修 | ⑦～⑧ 开头及第 1～3 步；⑨ 第 4～6 步；画面确认和渲染授权就绪后按第 6 步交接 |
| [.claude/skills/video-render/SKILL.md](../.claude/skills/video-render/SKILL.md) | 组织输入包、预览及正式渲染的执行和验收交接 | ⑧ 第 1 步，准备预览后返回实现 Skill；⑩ 第 2～4 步，执行渲染与验收交接 |
| [scripts/README.md](../scripts/README.md) | 工具调用、配置、输入输出及检查边界 | ②「日常使用」系列命令；⑥ TTS 命令及「TTS 配置与结果」；⑧ 输入包／预览命令；⑩ 本地命令及「本地渲染环境」，或「GitHub 操作」；工程排障查「检查」 |
| [contracts/video-production/current/storyboard.schema.json](../contracts/video-production/current/storyboard.schema.json) | 分镜字段与结构定义，不评判构图和审美 | ③ 编写、④核对及分镜返修：查当前字段的定义、必填项、类型与枚举 |
| [contracts/video-production/current/examples/storyboard.json](../contracts/video-production/current/examples/storyboard.json) | 字段合法组合的写法示例，不是视觉设计范本 | ③④ 字段写法不清楚时查相应对象的合法组合，⑦需核对分镜结构时回查 |
| 本条 `source.md`、`narration-script.md`、`storyboard.json`、`tts-script.json`、`production-record.md` | 本条视频的具体内容、设计决定与执行事实 | 是各环节产生并传给下游的本视频资料，具体生成／消费位置见各节「输入」「输出与去向」；出现问题须与规范同时核对，不能只查公共文档 |
| 本文 `docs/VIDEO-PRODUCTION-DOCUMENT-MAP.md` | 定位文档职责、使用时机及问题归属 | 开始当前工作或排查问题时定位文件及章节，再回到原文；本文不代替原文执行规则 |

根 [README.md](../README.md) 提供项目介绍、环境安装和首次制作的使用指引；本文用于按制作环节查找对应文档及章节。`drafts/` 保存全部执行、实施、测试等方案，`notes/` 是按需排障笔记，`legacy/` 是历史资料；这些不作为本流程的常规规范入口。

## 出现问题后，怎样判断该改哪份文档

按问题发生的环节核对制作入口、对应 Skill 和实际产物。

再沿实际产物往上查：问题最早出现在源资料、分镜和口播、音频、代码、预览包，还是最终 MP4。后续检查环节负责发现问题，不一定是问题产生的位置。

| 看到的问题 | 先查哪个环节、哪份文档的哪部分 | 再查哪里，判断是不是下游执行问题 |
|---|---|---|
| 教程讲不清、缺前提、缺具体操作或结果 | ③④制作 Skill 第 2～3 步 | 对照原文、分镜和口播 |
| 分镜在实现后效果降级 | ⑦实现 Skill | 对照确认分镜及实际画面，排查设计和实现 |
| 台词读出制作说明，口播／字幕文字不一致 | ③制作 Skill 第 2 步；⑥TTS Skill 第 2、4～5 步 | 对照纯口播、`tts-script.json`、实际音频及字幕，定位源文、派生或生成问题 |
| 动作与口播不同步、对象突然消失或重置 | ⑦实现 Skill「真实时间映射」 | 检查对象状态、代码帧位置及当前音频的时间证据 |
| 关键信息看不清、声音盖过口播 | ⑨[观看、试听与画面确认](DIRECT-VIDEO-PRODUCTION.md#观看试听与画面确认) | 对照确认分镜与正式预览，修正问题并复看 |
| 封面错、片头重复、正文声画延迟两次 | ②⑦⑧ `AGENT-SERIES-COVER.md` 的选择、时间与核对章节 | 对照 `cover.json`、输入包 `entry.cover`、统一入口及正文代码 |
| 用户看到旧画面、预览和 MP4 不同 | ⑧⑩ `RENDER-DELIVERY-BASELINE.md`「独立输入」；交付 Skill 第 1～2 步 | 对照当前代码、包指纹、Composition ID、用户确认版本和实际渲染输入 |
| TTS／渲染失败、重复执行、结果找不到 | ⑥ `TTS-SETUP.md`「产物交接与失败恢复」；⑩交付基线的本地或 GitHub 恢复规则 | `scripts/README.md` 对应命令、实际配置、日志、原进程／Run 与产物；属于工具行为时修工具 |

找到问题后，按直接制作入口处理变更与重新确认。涉及工具行为时，对照工具说明、实际日志和产物定位。

## 文档与工具之间目前仍存在的接入缺口

本图依据当前文档及脚本入口整理，说明应怎样执行；不表示从原始资料到 MP4 的全流程已在实片上全部验证。最新状态以 ROADMAP 为准。

| 当前事实 | 制作时怎样使用这些文档 |
|---|---|
| 独立工具尚未统一接入分镜 Schema、对象关联／生命周期及 Shot／Event 语义锚点校验 | 设计和实现时仍需 Agent 对照 Schema、实际时间证据及实现代码核对；输入包通过不等于分镜通过 |
| 词级证据读取及绑定／文本／时间校验能力尚未完整接入消费入口 | Agent 按[实现 Skill「真实时间映射」](../.claude/skills/visual-prototype-remotion/SKILL.md#真实时间映射)核对证据及实际落点；无有效证据不能宣称词级精确同步 |
| TTS validate 对完整 SRT／VTT 仅检查存在且非空，不检查实际发音或词级同步 | 按工具说明理解覆盖范围，后续通过实际画面及正常速度试听检查效果 |
| 预览写入前检查进程命令行，发现使用共享入口的 Studio 或无法读取进程信息时停止 | Agent 仍须依直接制作入口核对现有 Studio；命令行检查不证明覆盖全部启动方式 |
| 独立包动态观看／试听、本地完整交付、真实 GitHub 路径及跨视频验证仍有待验范围 | 查看 ROADMAP 的当前记录，分别报告文档核对、机器检查与实际执行证据 |
