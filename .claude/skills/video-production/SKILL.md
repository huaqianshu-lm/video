---
name: video-production
description: Agent 依据原文同步设计口播视频的分镜和纯口播，由用户确认分镜。
---

# 视频制作

用于创建或修改分镜和口播。开始或恢复时读取 `CLAUDE.md`、`ROADMAP.md` 与 `docs/DIRECT-VIDEO-PRODUCTION.md`，依据本条 production-record.md 和实际产物确定工作位置及可修改范围；完成态保护、确认与变更处理按直接制作入口执行。

每条视频只维护一个 `videos/<slug>/` 工作目录，具体文件位置、原位返修和快照例外按直接制作入口「单条视频目录与固定审核入口」及「制作记录、用户确认与变更处理」执行。

1. 原文与封面：保存 `source.md`。按 `docs/AGENT-SERIES-COVER.md` 展示实际系列和封面，由用户选择并保存结果。
2. 导演决策（先定设计，再写分镜）：先读 `references/direction/storyboard-design-craft.md` 与一屏选型入口 `references/QUICK-PICK.md`；针对每场高光／机制戏的表达意图，先运行 `node scripts/ref-search.mjs "<表达意图>" --top 5` 从全部 124 篇 `references/techniques/`、16 个正式模板与共享原语中筛出 Top 5 候选，再只精准打开挑中的 1--2 篇技法正文细读（命令参数见 `scripts/README.md`）。在展开逐场细表前，先完成以下 5 项全片导演决策（随结构化分镜写入 `storyboard.json`，并在 `production-record.md` 简要留痕）：
   - **压缩、清屏拆镜与钉子**：结合受众与学习目标决定取舍和场次压缩，每场只打 1 个核心认知钉子；超过 15--20 秒或含多子要点的场次主动拆成独立清屏镜头（约 8--15 秒/镜）并大刀阔斧砍掉副标题与多行解释，绝不把拥挤画面推给后续运镜遮掩。
   - **视觉世界观、统一底板与真跨场换景**：全片默认采用项目共享背景组件 `src/components/GridRulerBackdrop.tsx` 作为统一底板（默认全片深墨暗室 `tone="dark"`；仅整片题材明确适用或用户要求时整片选浅色工程纸面 `tone="light"`，**单条视频内部保持统一明暗，禁止同片忽深忽浅来回切换**，每幕透传对应语义色 `accent`）；在此底板之上按本条内容气质原创 3--5 个语义色（色随概念走）、主体隐喻、3--5 个基础动作与跨场转场桥，并在相邻场次之间主动切换**空间构图、视角形态与语义色光晕**（如双管横向分流 → 上下全宽甲板与局部放大镜 → 3D 等距分层），配合 `ShrinkChapterDeckBridge`（跨章缩屏双卡接棒 + ~1.5s 底部进度条）或 `ScanWipeReveal`（全屏光刃扫帘）完成换景，禁止相邻场次套用同一左右分栏壳子只换框内文字。
   - **高光名场面**：明确锁定全片 2--3 个高光场，为抽象概念设计具体可感的物理或交互隐喻，其余场保持克制，形成节奏起伏。
   - **机制场因果化与技法点名**：标出所有讲「流程、拦截、匹配、配置联动、风险分支、代码推导」的场次，强制设计可见的因果过程动画（谁动、经过哪、在哪被拦或改变、实时反馈是什么），优先以「左因右果活演示 + 局部 `MagnifyingLoupe` 放大镜锁定关键字段／默认值」替代静态卡片墙；并为全片高光场与机制场在 `storyboard.json` 中显式点名检出的技法、共享原语（如 `CameraRig`、`ShrinkChapterDeckBridge`、`MagnifyingLoupe`、`ScanWipeReveal`、`RelayReveal`、`StepChainWithWrap`、`GuideCursor`）或匹配模板（允许按本片世界观自由改造或原创，不限死表达）。在清屏减法与紧凑安全构图前提下，统一规划共享 `CameraRig` 为各镜配齐**有明确焦点指向**的克制推拉摇移（既禁止无焦点盲目胀缩，也禁止全片退回死机位；每幕第 0 帧即出主体／引子，消除超过 3--5 秒的长静止段）。
   - **文字与声音骨架**：规划双层文字秩序（每场提要贴近对应主体并随事件浮现，非字幕文字在 `1920×1080` 下 `>= 20px` 保证手机端可读，一律禁止在顶部挂常驻章节胶囊，跨大章定位改用 `ShrinkChapterDeckBridge` 约 1.5s 缩屏底部进度条，口播字幕留在底部独立安全区）；并参照 `references/direction/procedural-bgm-and-sfx.md`，结合本条内容节奏与视觉底板从 5 种程序化基础风格（硬核科技脉冲融合、明快科技 Future Beats、暗夜极简 Chillhop、精密电子脉冲、暖调原声工作台）中单选 1 种或设计跨风格组合方案，同步标出与铺底分轨保真的关键动作／转场点音与 1--2 处情绪留白。
3. 分镜与口播同步收敛：依据 `source.md` 和上述导演构思逐幕同步设计画面与口播。分镜只维护唯一结构化文件 `storyboard.json`（不再生成文字版 `storyboard.md`），字段查 `contracts/video-production/current/storyboard.schema.json` 及同目录 `examples/storyboard.json`。口播全文在 `narration-script.md` 维护，Scene 正文只保存实际口播，分镜 JSON 使用对应的口播引用与锚点。
4. 口播审核与分镜红牌自审：
   - **口播审核**：Agent 对照实际资料核对事实、可朗读性和教学完整性，并修正问题。操作教程核对必要前提、输入或命令、预期结果及核对方式。
   - **分镜红牌自审**：换独立审片视角逐场核查 `references/direction/storyboard-design-craft.md` 的 6 条硬退回红牌（遮口播能否看懂机制因果、是否连续两场重复卡片套壳或同片忽深忽浅、是否照抄旧视频主体布局或构图松散溢边、文字是否叠车／复读／挂顶部常驻胶囊／字号过小、是否全程平推无高光或声音退化、是否首帧空屏／提前铺满剧透／低透明度鬼影占位／存在超 3--5 秒长静态或无焦点盲推）。命中红牌先在 `storyboard.json` 原位返修，并校验 JSON 与 `narration-script.md` 锚点及 Schema 一致。
5. 3 场景 HTML 分镜预览（默认必做，用户可显式跳过）：口播审核与分镜红牌自审通过后、提交用户确认分镜前，选取全片 **3 个代表场景**（优先覆盖高光因果机制、跨场构图变化与典型多镜头切换），在 `videos/<slug>/preview/storyboard-sketch.html` 生成单文件零依赖动态 HTML 预览（参考 `27-automation` 样式：`1920×1080` 等比画布，还原统一底板明暗、本片语义色、非字幕字号 `>= 20px`、紧凑黄金安全区、清屏多镜头切换、`CameraRig` 焦点运镜模拟、口播字幕对照与镜头状态 HUD；不触碰共享 `src/RenderInputRoot.tsx`）。Agent 先抽取代表帧完成视觉自检并修复构图／裁切／字号瑕疵，再通过 `open` 在浏览器打开供用户实看。该预览仅用于进 TTS 与 Remotion 编码前锁定视觉风格、构图密度与因果隐喻方向，不把估算节奏充当真实 Timeline，也不替代后续正式 Studio 1× 音画试听。
6. 用户确认与交接：首次和返修均以 3 场景 `storyboard-sketch.html` 预览（未跳过时）、同版已审核口播 `narration-script.md`、唯一结构化分镜 `storyboard.json` 及会话中的简短导演构思／修改与取舍说明交由用户确认，并记录准确确认范围。**3 场景 HTML 预览的本质是全局抽查：样本中暴露的明暗统一、画面密度、字号、运镜、节奏或结构类共性问题，必须一次推广排查并回写全片 `storyboard.json` 及同步更新草图，严禁只修被抽查的 3 个场次。**路径不变不代表确认自动延续。确认后进入 `.claude/skills/narrated-video-tts/SKILL.md`，完成真实音频与 Timeline 后进入 `.claude/skills/visual-prototype-remotion/SKILL.md`。

沿用本条的 `production-record.md` 记录口播审核、用户确认范围、变更与未验事项。返修同步原文件，只更新受影响的内容及下游。
