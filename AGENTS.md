# AGENTS.md

本文件是本项目唯一的项目级规范源；全局规则来自 `~/.agents/AGENTS.md`。CLAUDE.md 仅做兼容软链，不复制维护规则。

## 项目定位

本项目维护「制作规范＋必要脚本＋Remotion」。Agent 与用户直接协作：保存原文、选择系列与封面 → 依据原文同步设计分镜与纯口播 → Agent 审核口播 → 3 场景 HTML 分镜预览（默认必做，可按需跳过） → 用户确认分镜 → TTS／字幕／真实 Timeline → Agent 编写 React／Remotion → Agent 完整观看、正常速度试听并修正问题 → 用户实际观看、试听并确认画面 → 明确授权渲染 → 用户验收成片。

只制作口播教程，使用 Scene → Shot → Event 分镜格式。

## 规则与 Skill 路由

- 当前制作入口、人工确认、变更范围及只读边界：`docs/DIRECT-VIDEO-PRODUCTION.md`。
- 原文、分镜与口播：`.claude/skills/video-production/SKILL.md`。
- TTS、字幕与 Timeline：`.claude/skills/narrated-video-tts/SKILL.md`。
- 分镜实现及观看／试听：`.claude/skills/visual-prototype-remotion/SKILL.md`。
- 输入包、Studio、本地／GitHub 交付：`.claude/skills/video-render/SKILL.md`。
- 系列选择、封面快照与统一片头：`docs/AGENT-SERIES-COVER.md`；先列实际名称和封面状态，由用户选择，不按文件名推断。
- TTS 环境与外发：`docs/TTS-SETUP.md`；渲染认证与成功基线：`docs/RENDER-DELIVERY-BASELINE.md`。
- 通用底板约定：后续所有新视频默认统一采用共享背景组件 `src/components/GridRulerBackdrop.tsx`（纯方案 A：极慢速同步卷动网格标尺 + 语义色扫描高亮；默认深墨暗室 `tone="dark"`，仅在整片题材明确适用或用户要求时整片切浅色工程纸面 `tone="light"`，单条视频内部保持统一明暗基调、不在同片内忽深忽浅反复切换，每幕透传 `accent` 语义光晕色）。分镜的主体画面、语义色、隐喻、镜头与表达方式仍由 Agent 根据本条内容自主设计。
- 程序化配乐与音效约定：默认采用程序化音频合成输出 `videos/<slug>/assets/sound/score.wav`，详细配方、分轨混音与响度基线见 `references/direction/procedural-bgm-and-sfx.md`；每条视频须结合内容节奏与视觉风格从 5 种基础风格（硬核科技脉冲融合、明快科技 Future Beats、暗夜极简 Chillhop、精密电子脉冲、暖调原声工作台）中单选 1 种或按需组合，并严格遵守先 BGM 铺底后置叠加 SFX 的分轨保真原则与 FFmpeg EBU R128 验收标准。

`docs/` 只存放与视频制作规则相关的文档，包括制作流程、交接与确认、TTS 及预览／交付规范；不得存放执行方案、实施方案、测试方案、迁移方案、改造计划等方案类文档。所有方案类文档统一保存到 `drafts/`，即使方案已经确认或实施，也不因此移入 `docs/`；确需形成长期规则时，只将收敛后的规则写入对应规范，不搬入整份方案。`drafts/` 中的方案本身不具有规范效力；`notes/` 是按需排障笔记。工具命令只在 `scripts/README.md` 维护。

## 仓库边界

长期维护并提交：`scripts/` 单项工具及其必要内部模块／测试，`src/components/`、`src/scenes/`、`src/lib/` 通用Remotion能力，`styles/`、`templates/`、`contracts/`、`references/`、当前Skills与docs，以及README和ROADMAP。

具体视频资料和资源只在本地，不提交：`videos/`、`src/videos/`、`assets/`、`series/`、`public/local-assets/`、`public/series-assets/`、`local/`、`out/`、`drafts/`、`notes/`、媒体及临时 `src/RenderInputRoot.tsx`。

每条视频的专属制作资料、代码、媒体、缓存、预览和交付产物统一放在 `videos/<slug>/`，目录职责及输入快照例外按 `docs/DIRECT-VIDEO-PRODUCTION.md` 执行；方案类文档放 `drafts/`，共享组件、模板、系列原始资料和环境共用。

`harness/` 中的记录、缓存及百炼虚拟环境原位保留；完成状态只读核对，TTS 配置按 `docs/TTS-SETUP.md` 执行。

具体视频不得成为远端唯一规范或模板来源。Schema／合法示例放 contracts。references 只收可复用设计方法、观察与必要来源，不收上游源码、媒体或具体视频业务资料。

## 项目底线

- 人工确认只能由用户明确决定；Agent 自检、机器检查或文件存在不能代替用户确认。
- `completed` 永久只读，覆盖内容、资料、代码、配置、媒体、字幕、Timeline／Manifest、审核、状态、进度、尝试次数、历史Job／任务及所有关联产物。只读检查和已有包预览允许；必须制作新版本时新建标识或独立副本，不回写原视频。
- 提交画面前完整观看并正常速度试听，如实记录未验范围，技术检查不能替代实际观看与试听。

## 直接制作与变更

制作记录、固定分镜审核入口、确认范围、原位返修及资料保护按 `docs/DIRECT-VIDEO-PRODUCTION.md` 执行。

视频制作授权与流程改造分开。新增强制生成器、工具、表达限制或依赖前须说明原方式、新方式、实际调用及影响，取得相应授权；不能以内部实现或阶段名称未变隐藏变更。已明确授权范围不重复请求确认。

## 预览与交付

正式渲染须用户明确授权当前输入；远程发布、代码提交推送和派发按各自明确授权执行。保护正在使用的预览，不因工具升级自动关闭或覆盖。

输入包、交付方式、认证、恢复及 Smoke 检查按 `docs/RENDER-DELIVERY-BASELINE.md` 执行，命令与路径查 `scripts/README.md`。

## 工程和质量沉淀

使用React、TypeScript和Remotion，Node.js18+，TypeScript固定 `~5.8.3`。不引入数据库、登录、后端服务、复杂状态管理或无关依赖。

按当前视频的表达需要选择、改造或编写组件；有复用价值的实现，再按 `templates/README.md` 的模板准入要求沉淀。历史认可不替代当前视频检查。

文档更新、代码实现与实际入口验证分别报告，不超出实际证据宣称完成。改动后主动验证当前改动及直接影响行为；整套回归仅在用户明确要求时运行。工程检查、排障及修复沉淀见 `scripts/README.md`。

## 进度与交付

开发、修复、文档补齐或重要调研后同步 ROADMAP，记录当前阶段、下一步、阻塞及验证缺口。未验证不写完成，待实际入口或跨视频验证须明确标注。

交付说明按 `docs/DIRECT-VIDEO-PRODUCTION.md` 执行，如实区分已验与未验、预期与实际结果。

按用户要求停用record-project-event，不生成Project Event，历史记录保留。
