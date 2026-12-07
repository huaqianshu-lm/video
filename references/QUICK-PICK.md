# 高频技法与可复用原语速查表

本页是 `references/` 的**一屏选型入口**，配合本地零依赖检索脚本 `scripts/ref-search.mjs` 覆盖全部 **124 篇 `references/techniques/` 技法 + 16 个正式模板 + 共享原语 + 导演方法**，避免翻阅 53 KB 的 [全量设计参考索引](README.md) 耗光上下文。

## 按场检索命令（优先使用）

写分镜前，针对每场高光／机制戏的表达意图直接检索 Top 5 候选（实时扫描全库，零陈旧索引）：

```bash
node scripts/ref-search.mjs "流程 拆解 收束" --top 5
node scripts/ref-search.mjs "条件 筛选 拦截" --top 5
node scripts/ref-search.mjs --category resolution-and-ending --top 10
node scripts/ref-search.mjs --list-categories
```

## 使用方式（3 步闭环）

1. **分镜阶段先检索选招**：结合本页速查与 `scripts/ref-search.mjs`，为全片高光场、机制场和关键转场挑出 **2--3 个具体招式或现成原语／模板**，只精准打开挑中的那 1--2 篇正文细读，并在 `storyboard.json` 标出引用名称（可按本片世界观自由换皮和改造）。
2. **编码阶段按名复用**：写 Remotion 代码前，先核对分镜点名的 `src/components/` 原语与 `templates/visual/` 模板，优先组合调用，再补充当条视频专属动画。
3. **严守时间与视觉底线**：所有触发帧必须来自当前视频真实 Timeline，颜色通过参数随主题世界观透传，不照抄案例配色；在未包 `<Sequence>` 的局部帧场景调用 `SemanticMotion.tsx` / `ContinuousMotion.tsx` 原语时须显式传 `frame={frame}`，确保步骤与并列项按口播逐项点亮、不因全局帧抢跑全亮。

## 按表达任务速查（覆盖全部 11 个技法分类）

| 口播表达任务 | 优先直接调用的代码原语 / 视觉模板 | 首选技法参考（更多用 `ref-search.mjs` 检出） |
|---|---|---|
| **并列列举 / 要点接力** | 原语：`RelayReveal` + `GuideCursor`（`SemanticMotion.tsx`）<br>模板：`document-key-points`、`context-focus` | [语义驱动讲解动效](semantic-pacing-motion.md)、[列表逐项找位](techniques/organization-and-transfer/list-reveal.md)、[文档靠左与胶囊发牌](techniques/organization-and-transfer/doc-park-left-pill-deal.md) |
| **流程拆解 → 总结收束** | 原语：`StepChainWithWrap` + `GuideCursor`（`SemanticMotion.tsx`）；`PathReveal`（`ContinuousMotion.tsx`）<br>模板：`context-detail` | [语义驱动讲解动效](semantic-pacing-motion.md)、[详情对象逐字段形成](techniques/construction-and-transformation/product-card-progressive-assemble.md)、[翻面中枢与两拍接入](techniques/organization-and-transfer/integration-hub-map.md) |
| **概念对比 / 前后差异 / 模式切换** | 原语：`StateReplacement`（`SemanticMotion.tsx`）；`SvgStateChange`（`ContinuousMotion.tsx`）<br>模板：`aligned-comparison`、`object-comparison`、`material-comparison` | [前后对比滑杆](techniques/comparison-and-data/before-after-slider-scrub.md)、[分段控件切换主体](techniques/interaction-and-feedback/segmented-thumb-hero.md)、[单选与候选退让](techniques/interaction-and-feedback/chip-grid-single-select-blackout.md) |
| **条件筛选 / 权限拦截 / 操作反馈** | 原语：`ArrivalPulse`、`ProgressRing`（`ContinuousMotion.tsx`）<br>模板：`condition-filter`、`boundary-permission`、`operation-feedback`、`opening-questions` | [输入与筛选](techniques/interaction-and-feedback/type-and-filter.md)、[间距调节驱动布局](techniques/interaction-and-feedback/autolayout-gap-dial.md)、[口播分镜设计能力（因果机制）](direction/storyboard-design-craft.md) |
| **文档、代码与界面细读定位** | 原语：`MagnifyingLoupe`（`MagnifyingLoupe.tsx`，`7×` 圆形精密放大镜 + 源目标连线特写关键字段）；`CameraRig`（`CameraRig.tsx`，HTML 舞台多面板推拉摇移聚焦）；`FocusTransfer`、`GuideCursor`（`SemanticMotion.tsx`）；`MotionCamera`（`ContinuousMotion.tsx`，SVG 局部相机）<br>模板：`code-walkthrough`、`digital-workspace` | [光标导游与四站巡览](techniques/camera-and-space/cursor-flyover.md)、[扫过页面逐块命名](techniques/light-and-material/scanline-annotate-focus.md)、[四角准星收拢点名](techniques/light-and-material/fui-hud-moves.md)、[三站终端空间叙事](techniques/camera-and-space/terminal-3d.md) |
| **时间轴 / 数据变化 / 多源汇聚** | 原语：`PathMotion`、`SpringAssembly`（`ContinuousMotion.tsx`）<br>模板：`sources-to-brief` | [沿时间轴旅行](techniques/comparison-and-data/timeline-travel.md)、[活体图表三式](techniques/comparison-and-data/chart-live-moves.md)、[长卷急刹与准星咬合](techniques/comparison-and-data/scroll-brake-moves.md)、[多源曲线汇聚](techniques/organization-and-transfer/bezier-source-converge-merge.md) |
| **主体建立 / 多视角构图与聚焦** | 原语：`CameraRig`（`CameraRig.tsx`，按需全景↔局部特写）；`MotionCamera`、`SpringTransform`（`ContinuousMotion.tsx`） | [聚光主体展示](techniques/subject-and-composition/spotlight-hero-card.md)、[四宫并行](techniques/subject-and-composition/quad-split-parallel-scenes.md)、[升起揭示主体](techniques/subject-and-composition/crane-rise-reveal.md) |
| **节拍断句 / 定格圈注 / 节奏起伏** | 原语：`MotionWindow`、`FocusTransfer` | [流动、定格与圈注](techniques/timing-and-attention/speed-ramp-freeze.md)、[硬切作为节拍](techniques/timing-and-attention/beat-cut-moves.md)、[三级跳切推近](techniques/timing-and-attention/rhythm-interrupt-moves.md) |
| **章节标题 / 焦点切入 / 场间转折** | 原语：`ShrinkChapterDeckBridge`（`ShrinkChapterDeckBridge.tsx`，跨章缩屏双卡接棒 + ~1.5s 底部章节进度条，替代顶部常驻胶囊）；`ScanWipeReveal`（`ScanWipeReveal.tsx`，全屏／画布语义光刃扫帘，适合亮暗切场与 2D→3D 翻幕）；`MotionTransition`（`fade` / `wipe` / `slide`，`MotionTransition.tsx`）<br>模板：`chapter-title` | [镜头交棒三式](techniques/continuity-and-transition/shot-transitions.md)、[底边上推换章](techniques/continuity-and-transition/bottom-push-stack-wipe.md)、[标题降为节标签](techniques/typography/title-demote-to-label.md)、[逐词虚焦收敛](techniques/typography/blur-slide.md)、[急推点名](techniques/camera-and-space/crash-zoom-punch.md)、[证据胶片与动词接力](techniques/typography/word-relay-filmstrip.md) |
| **收尾落位 / 界面退场与结论定格** | 原语：`StepChainWithWrap`（外框收束） | [界面逐层退场](techniques/resolution-and-ending/ui-strip-away-outro.md)、[元素全家福收场](techniques/resolution-and-ending/outro-group-photo-launch.md)、[图标收束与字标落位](techniques/resolution-and-ending/logo-shrink-wordmark-lockup.md) |

## 共享 Remotion 动效原语一览

- **`src/components/GridRulerBackdrop.tsx`**：`GridRulerBackdrop`（后续所有新视频默认统一底板：纯方案 A 极慢速同步卷动网格与左侧数字标尺 + 语义色扫描光梭，默认深墨暗室 `tone="dark"`、支持浅色工程纸面 `tone="light"` 与每幕 `accent` 透传）。
- **`src/components/CameraRig.tsx`**：`CameraRig` 与 `evalCamera`（按需使用的 HTML 舞台虚拟运镜容器：对数缩放五次平滑推拉摇移、停留极轻呼吸微推、自动裁切底部字幕安全区与深／浅上下柔边渐隐，适用于多面板对照、代码／终端细读与界面操作特写）。
- **`src/components/ShrinkChapterDeckBridge.tsx`**：`ShrinkChapterDeckBridge` 与 `evalShrinkBridge`（跨章缩屏双卡横移接棒 + ~1.5s 底部全片章节进度条桥，正片全程零顶部常驻胶囊，严格避开底部字幕安全区）。
- **`src/components/MagnifyingLoupe.tsx`**：`MagnifyingLoupe`（局部精密圆形光学放大镜：支持倍率角标、红十字准星、自动光学虚线源锚点连线与矢量高清内联重绘，用于锁定关键配置字段、隐式默认值与报错行）。
- **`src/components/ScanWipeReveal.tsx`**：`ScanWipeReveal`（全屏或容器级语义色垂直光刃扫描擦除转场，支持 `ltr` / `rtl`，适用于亮暗切场、2D→3D 翻幕及参数生效原地刷开新状态）。
- **`src/components/SemanticMotion.tsx`**：`RelayReveal`（并列渐进与唯一接力高亮）、`StepChainWithWrap`（连线引路生长 + 外框收束 + `getStepNodeCenters` 坐标对齐）、`GuideCursor`（站点阻尼滑行光标 + 局部点阵探照灯）、`FocusTransfer`、`StateReplacement`、`PathTransfer`。
- **`src/components/ContinuousMotion.tsx`**：`MotionWindow`、`MotionCamera`、`SpringTransform`、`SpringAssembly`、`SvgFocusTransfer`、`PathReveal`、`PathMotion`、`ShapeMorph`、`SvgStateChange`、`ProgressRing`、`ArrivalPulse`。
- **`src/components/MotionTransition.tsx`**：`MotionTransition`（支持 `fade` / `wipe` / `slide` 与 `slideDirection`）、`transitionDuration`。
- **`src/lib/motion.ts`**：确定性时间与插值工具 `motionProgress`、`springProgress`、`pathPoint`、`isFrameVisible`、`cameraTransform`。
