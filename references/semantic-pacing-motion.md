# 内容语义驱动的讲解动效与引导光标规范

本文档总结一套面向结构化口播教程的可复用动效组织方法：用口播中的**语义关系**（并列、递进、收束、补充、转折）决定画面动作，而不是为装饰元素叠加孤立动画。本规范不绑定固定配色、固定皮肤或固定时长，所有触发帧必须来自当前视频的真实 Timeline。

## 适用范围与前提

- 适用于概念拆解、流程说明、应用场景列举、功能盘点与观点转折等讲解段落。
- 不适用于需要强空间物理模拟或真实操作录屏细读的镜头；遇到复杂代码走读、三维巡礼或实操演示时，按 [视频设计参考索引](README.md) 选择对应专题。
- 组件与视觉配色完全解耦，单段落建议只使用 **1 个主强调色** 承担高亮描边、激活序号、总结外框、重点词与引导光标，避免多色竞争焦点。

## 一、四种核心语义到动效的映射

| 口播语义 | 动效机制 | 视觉重点变化 | 对应通用原语 |
|---|---|---|---|
| **并列列举**（A、B、C、D 依次提到） | 逐项显形 + 接力聚光 | 上方语境保持静止锚点；下方条目按词点依次入场，**仅当前念到的条目高亮**，前一项立即回落常态 | `RelayReveal` + `GuideCursor` |
| **流程拆解**（步骤 1 → 2 → 3 → …） | 连线先引路，节点再生长 | 当前节点出现后即向右绘制水平引路连线，预告下一步方向；焦点随步骤逐一右移 | `StepChainWithWrap` + `GuideCursor` |
| **总结收束**（“全都能在一处完成”） | 熄灭单点，整体外框统合 | 到达收束词点时，**先撤掉所有单节点的激活高亮**，再用统一强调色外框包裹全部节点并弹出顶部结论胶囊 | `StepChainWithWrap` (`wrapFrame`) |
| **补充例证**（“比如短片、广告、特效”） | 保留主结构，下方轻量追加 | 不切新页，上方已收束的主结构原地留作上下文；下方按词点依次弹出视觉权重更轻的小胶囊，避免与主节点争抢层级 | `RelayReveal` + `GuideCursor` |

### 视觉权重约束

- **主论点与补充例证必须有层级差**：若主流程节点采用高对比实心块或重边框，下方补充胶囊应改用低对比浅面、细描边与更小字号，一眼区分“骨架”与“例子”。
- **绝不提前剧透未讲模块**：并列项、流程节点与补充胶囊默认隐藏，直到口播提及对应关键词的真实帧点才触发入场，消灭开场铺满后长时间静态干等。

## 二、引导光标与局部点阵探照灯

用画面内置的矢量引导光标替代无指向的视线漂移，把观众注意力稳定牵引到当前讲解对象：

1. **站点驱动而非持续乱晃**：光标只按明确语义站点 `{frame, x, y}` 移动，站间采用单次平滑阻尼滑行，到达后稳定停靠，不叠加高频抖动或无意义绕圈。
2. **局部点阵探照灯**：光标停靠在目标附近时，仅在其周围一定半径内显现径向渐隐的细腻点阵网格，形成柔和的焦点呼吸感与轻交互反馈，而非铺满全屏造成视觉噪点。
3. **语义切换时主动让位**：当段落进入「总结收束」或「大转折切屏」前，引导光标应同步移离单节点或退至画幅边缘安全区，不遮挡标题、核心结论和字幕区。

## 三、场间过渡的分档规则

| 叙事关系 | 推荐切换方式 | 原因与边界 | 对应入口 |
|---|---|---|---|
| **同大话题内换子模块**（简介 → 流程） | 先清空旧模块留短暂缓冲白/底场，过渡句落点再出新标题 | 避免上一页元素与下一页骨架撞车，给过渡句留呼吸空间 | `MotionTransition` (`fade`) 或分段退场 |
| **观点大转折 / 切入实证界面**（优势 → 门槛高 / 概念 → 真实界面） | **横向推屏**（旧页向左推走，新页从右切入），标题分段强调后接真实界面载体 | 用明确的方向位移告知观众“翻篇转折”，比普通淡化更有叙事力度 | `MotionTransition` (`presentation="slide"`) |

## 四、通用 Remotion 原语入口与参数原则

以下能力位于项目共享组件层，均按当前帧确定性求值（暂停、跳帧、回放结果严格一致），零外部额外依赖：

- `src/components/SemanticMotion.tsx`
  - `GuideCursor`：按站点数组 `{frame, x, y, spotlightRadius?}` 确定性插值光标轨迹，并绘制以光标为中心的径向渐隐点阵探照灯。
  - `RelayReveal`：按各条目 `revealFrame` 与可选 `endActiveFrame` 输出 `{visible, active, enterProgress, activeProgress}`，通过 render prop 适配任意卡片、胶囊或列表皮肤。
  - `StepChainWithWrap`：按各步 `revealFrame` 依序展开节点与引路连线，到达 `wrapFrame` 自动关闭单点高亮并展开整体收束框与顶部标签；提供 `getStepNodeCenters` 计算精确站点坐标供 `GuideCursor` 对齐。
- `src/components/MotionTransition.tsx`
  - 在 `fade`、`wipe` 基础上支持 `presentation="slide"` 与 `slideDirection`（默认 `'from-right'`）。

所有颜色、表面底色与强调色均由调用方通过 `accentColor` 与可选 `palette` 透传，组件本身不写死某一视频的专属皮肤。**时钟透传契约**：`SemanticMotion.tsx` 与 `ContinuousMotion.tsx` 的全部时间驱动原语均支持可选 `frame?: number`（省略时回落 `useCurrentFrame()`）；凡各幕组件采用父组件传入的局部 `frame`（未包 `<Sequence from={sceneStart}>`）时，调用这些原语**必须显式传入 `frame={frame}`**，避免 Scene 02 起全局帧直接压过局部 `revealFrame` / `startFrame` 导致步骤首帧全亮或光标消失。

### 最小组合用法示例

```tsx
const centers = getStepNodeCenters(steps.length, {originX: 960, originY: 470, nodeWidth: 148, gap: 58});
const stops = [
  ...steps.map((s, i) => ({frame: s.revealFrame, x: centers[i].x + 26, y: centers[i].y + 18})),
  {frame: wrapFrame, x: 620, y: 720, spotlightRadius: 90}, // 收束瞬间撤离单节点
];

// 1) 流程拆解 -> 整体收束（局部帧场景必传 frame={frame}）
<StepChainWithWrap frame={frame} steps={steps} accentColor={accent} wrapFrame={wrapFrame} wrapLabel="一套流程全打通" />
// 2) 下方轻量补充例证
<RelayReveal frame={frame} items={pills}>{(item, st) => /* 按 st.enterProgress / st.activeProgress 渲染 */}</RelayReveal>
// 3) 虚拟光标 + 局部点阵探照灯
<GuideCursor frame={frame} stops={stops} accentColor={accent} />
// 4) 大转折横推切屏
<MotionTransition before={...} after={...} beforeFrames={...} afterFrames={...} overlapFrames={18} presentation="slide" timing="spring" />
```

## 五、常见失败方式与自检清单

- **局部帧场景漏传 `frame` 导致 Scene 02 起首帧齐亮（高发回归）**：父组件直接传局部 `frame` 而未包 `<Sequence from={sceneStart}>` 时，若子原语省略 `frame={frame}`，会回落读取全局 `useCurrentFrame()`，导致 Scene 02 起所有步骤与接力项在首帧即被全局帧压过而同时全亮、`GuideCursor` 越界消失。修复与防回归：局部帧场景统一显式传 `frame={frame}`（源码静态扫描确认 0 漏传），且提交预览前必抽 Scene 02+ 的「第 1 步刚亮 → 第 2 步切换高亮（第 1 步退焦、第 3 步未现）→ 收束齐亮」三切面帧肉眼确认。
- **多项同时高亮**：前一项未在下一项入场时退回常态，导致观众分不清当下正在讲哪一项。
- **单点高亮与总结框打架**：进入 `wrapFrame` 后单节点仍亮着描边或光标仍停在单个节点上，削弱「合而为一」的收束感。
- **光标落点偏移或遮挡正文**：手工瞎猜坐标导致指针压住关键词，应由布局几何（如 `getStepNodeCenters`）统一推导目标点。
- **脱离真实 Timeline**：用均匀固定秒数硬拆节拍，导致口播语速变化时画面提前抢跑或滞后掉拍；正式制作必须绑定真实词级或字幕时间点。
- **验证状态说明**：对应通用原语（含局部帧 `frame?: number` 透传及退焦层次强化）已完成严格 TypeScript 检查、纯函数边界断言与实片多视频复用（含 `29-integrations` 全片 9 幕真实口播 Timeline 成片验收通过）。
