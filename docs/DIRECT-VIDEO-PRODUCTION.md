# Agent 直接制作视频

## 文档用途与使用方法

本文是口播教程制作的总入口，规定制作顺序、用户确认、变更处理和完成态保护。开始或恢复工作时，先核对本条视频的制作记录及实际产物，再按下表进入对应 Skill 和规范。工程能力及实际验证范围见 [ROADMAP](../ROADMAP.md)，工具命令统一查 [scripts/README.md](../scripts/README.md)。

## 制作流程、资料与文档入口

从原始资料到 MP4 的逐环节阅读范围、Skill 交接、工具与产物关系，见[文档使用地图](VIDEO-PRODUCTION-DOCUMENT-MAP.md)。下表保留总入口概览。

| 环节 | 当前工作与形成的资料 | 使用文档 |
| --- | --- | --- |
| 原文与封面 | 保存 `source.md`，展示实际系列及封面，由用户选择并保存结果。 | [制作 Skill](../.claude/skills/video-production/SKILL.md)、[系列与封面](AGENT-SERIES-COVER.md) |
| 分镜与口播 | 根据原文逐幕同步设计分镜和口播。Agent 完成口播审核与分镜红牌自审。 | [制作 Skill](../.claude/skills/video-production/SKILL.md)及本页「单条视频目录与固定审核入口」 |
| 3 场景 HTML 分镜预览 | 默认必做（用户可显式跳过）：选取 3 个代表场景生成单文件 `preview/storyboard-sketch.html`，抽帧自检后随同版已审核口播与唯一分镜 `storyboard.json`（及简短导演取舍摘要）交用户确认；共性问题须一次推广回写全片 `storyboard.json` 并同步更新草图。仅用于前置定调，不替代真实时间轴与正式预览试听。 | [制作 Skill](../.claude/skills/video-production/SKILL.md)第 5--6 步 |
| TTS、字幕与真实时间 | Agent 完成口播审核、用户确认分镜后，派生并校验独立 `tts-script.json`，据此生成实际音频、字幕、Audio／Subtitle／Timeline Manifest 及可取得的词级证据。 | [TTS Skill](../.claude/skills/narrated-video-tts/SKILL.md)、[TTS 环境与外发](TTS-SETUP.md) |
| Remotion 实现与预览 | 根据确认分镜和真实 Timeline，编写 React／Remotion，使用当前独立输入包正式预览。 | [实现 Skill](../.claude/skills/visual-prototype-remotion/SKILL.md)；输入包与预览按[交付 Skill](../.claude/skills/video-render/SKILL.md)及[渲染交付规范](RENDER-DELIVERY-BASELINE.md) |
| 观看、试听与画面确认 | Agent 完整观看并正常速度试听当前正式预览，修正问题并复看后，由用户实际观看、试听并确认。 | [观看、试听与画面确认](#观看试听与画面确认)、[实现 Skill](../.claude/skills/visual-prototype-remotion/SKILL.md) |
| 渲染与成片验收 | 用户确认画面并明确授权当前输入后执行渲染；默认本地，GitHub 为用户明确选择的替代方式。保留输入包、日志及结果位置，最终成片由用户验收。 | 交付 Skill、渲染交付规范；认证、发布、提交推送、派发及中断恢复细则均在该规范维护 |

视频专属资料统一按下节保存，保持本地忽略；仓库边界以 [CLAUDE.md](../CLAUDE.md) 为准。

打开或更新预览前，Agent 须核对已有 Studio 及其使用的入口，不覆盖或强制关闭正在使用的预览；工具改动验证使用隔离目录。

## 单条视频目录与固定审核入口

每条视频使用独立标识，只维护一个 `videos/<slug>/` 工作目录；审核和返修不改变标识或另建整套资料。按需创建下列位置，不预建空目录：

| 视频目录内位置 | 资料职责 |
| --- | --- |
| 根目录 | `source.md`、`narration-script.md`、`storyboard.json`、`tts-script.json`、`cover.json`、唯一的 `production-record.md` |
| `src/` | 本视频 React／Remotion 代码及配置 |
| `assets/` | 专属素材；封面快照在 `assets/cover/` |
| `generated/` | 当前有效音频、字幕、真实 Timeline、Manifest 和可取得的词级证据 |
| `preview/` | 分镜阶段 3 场景 HTML 预览（`storyboard-sketch.html`）、正式预览会话及观看／试听检查资料 |
| `render-input/` | 独立输入快照、ZIP、当前包指针及远端绑定资料 |
| `output/` | 独立渲染工作区、日志、任务结果及成片 |
| `work/` | 必要临时资料与可恢复缓存；TTS 缓存在 `work/tts/` |

执行、实施、测试等方案文档统一放 `drafts/`，本视频专属方案可放 `drafts/<slug>/`，制作记录引用其位置。共享组件、模板、系列原始配置及封面、参考和工具环境继续共用；本视频采用的封面快照保存在本视频目录。忽略的 `src/RenderInputRoot.tsx` 是共享运行入口，仍按已有预览保护要求使用，不作为视频专属源码的存放位置。

分镜只维护唯一结构化文件 `videos/<slug>/storyboard.json`（不再生成文字版 `storyboard.md`），字段查 [Schema](../contracts/video-production/current/storyboard.schema.json)及[示例](../contracts/video-production/current/examples/storyboard.json)。首次及后续分镜确认始终提交 3 个代表场景的单文件 `videos/<slug>/preview/storyboard-sketch.html`（用户可显式跳过）与同目录已审核口播 `narration-script.md`，并附 `storyboard.json` 链接及简短导演取舍说明。真实音频产生前，不将估计时间描述为已验证时间，也不以 HTML 草图替代正式 Remotion 预览与 1× 音画试听。

返修直接原位修改 `storyboard.json` 并同步更新 `preview/storyboard-sketch.html`。实现或真实时间核对引起可见设计变化时，同样回写原 `storyboard.json` 并重新确认受影响范围。每次沿用同一路径及简短修改说明，不另建审核报告或分镜副本；路径不变不代表变更后的内容自动获得确认。

## 制作记录、用户确认与变更处理

每条视频只用一份 `videos/<slug>/production-record.md`。简要保存当前工作、必要输入／输出、问题与修正、未验事项，以及用户确认的准确范围和原文或会话位置。确认仅由用户明确决定，工具检查或文件存在不构成确认。

口播、分镜、音频或实现发生变化时，先说明受影响内容及原确认的适用范围，仅返修真正受影响部分；口播变化由 Agent 重新审核，影响分镜时由用户重新确认受影响分镜；分镜变化同样由用户重新确认受影响部分。实现修复重看相关画面与衔接，保留仍有效的音频及其他产物。不能沿用已变化部分的批准。用户已明确授权的范围不重复请求确认；流程改造授权按[项目规则](../CLAUDE.md#直接制作与变更)处理。

返修确定影响范围后直接修改原文件，只更新受影响内容及必要下游。不因审核轮次创建 v2、redesign 等整套目录或重新生成仍有效的资料。修改说明沿用会话和唯一制作记录，简要记录排查范围、发现、本次改动、下游影响、仍有效及待重新确认的范围，不增加逐轮归档系统。已失效的产物即使还存在，也不能作为当前输入。

分镜退回但口播不变时，原位修改 `storyboard.json` 并同步更新 `preview/storyboard-sketch.html`，保留有效声音；口播改变时，更新受影响 TTS 输入、音频、字幕和 Timeline，时长变化须核对后续时间位置及相关实现；仅画面或实现变化时保留有效声音，更新相关设计／代码，并按现行要求重新观看及确认。

独立输入快照是原位修改的例外：源文件只有一套，返修后的新包放同一 `render-input/` 内的新快照目录，不覆盖已校验或正在使用的快照；只有成功校验并生成包后才更新当前指针，失败保留原有效指针。打包从枚举阶段只选必要输入，排除 `render-input/`、`output/`、`preview/`、`work/`，防止递归收录自身产物。新渲染任务放同一 `output/` 内的独立任务目录，仍遵守原授权与恢复规则；工具失败先检查原任务并复用有效结果，不另起视频目录。快照不是人工编辑或分镜审核入口。

用户验收成片后，先记录成片确认、交付结果及产物位置，最后将制作记录顶部状态改为 `状态：completed`。这次记录收尾不改变已验收的画面／音频输入，无需因此重新打包或渲染；标记完成后，制作记录也进入永久只读范围。

## 观看、试听与画面确认

请求用户确认画面前，Agent 须使用已校验的当前独立输入包，完整观看正式预览并以正常速度完整试听。核对画面是否实现已确认的分镜、关键信息是否清楚、口播是否听得清、字幕与关键动作是否与真实音频同步。截图、结构校验和媒体解码可用于排查问题，完整观看与试听须实际执行。

发现问题后检查同类问题、修正并复看受影响片段及衔接。影响全片时重新完整观看和试听。涉及口播或分镜变更时，按本页重新审核或确认受影响范围。

在 `production-record.md` 记录检查的版本和范围、问题和修正结果、未验事项。无法完成必要检查时记录缺口及影响，可提供未验预览说明情况，待检查完成且问题修正后再提交用户确认。用户实际观看、试听并明确确认当前版本后，按交付流程取得当前输入的渲染授权。

## 完成态与资料保护

任何写入前先核对本条制作记录；若存在 `harness/projects/<slug>/state.json`，一并只读核对。任一记录为 `completed` 即按完成态保护。状态冲突或无法确认时先停止写入、核实事实，不把状态识别视为工具已覆盖全部异常。

`completed` 视频的内容、资料、代码、配置、资源、音频、字幕、Timeline／Manifest、审核、状态、制作记录、任务及所有关联产物永久只读，不重包或重渲染；允许只读检查和已有包预览，预览不得向完成视频目录写入会话资料。必须制作独立版本时使用独立标识或副本，不回写已完成视频。

恢复制作时按同一工作目录及实际缺口继续，保留未受影响资料和有效确认；审核事实按实际发生范围记录，不因规则更新改写既有确认。

## 交付说明

交付时说明改动范围、预览方式、Composition ID，以及已验／未验范围。执行前可说明拟用的渲染命令；实际执行后才能报告本次输出位置与结果，不把预期产物说成已经生成。具体输入、日志与结果核对按[渲染交付规范](RENDER-DELIVERY-BASELINE.md)执行。
