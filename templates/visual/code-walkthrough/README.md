# 代码走读

表达任务：建立代码结构，以连续入场和推近进入阅读位置；编辑器固定，行高亮滑向三处关键代码；高亮结束后连续拉回并退出。引导阅读，不展示执行结果或证明代码正确。

`artwork.ts` 提供唯一画面实现，`index.tsx` 提供 React／Remotion 组件，`example.tsx` 提供认可版中性代码示例及 Composition 参数。无章节标题、字幕和声音；文件名是编辑器对象标签。

## 使用

```tsx
import {CodeWalkthroughMotion} from './index';
import {exampleContent} from './example';

<CodeWalkthroughMotion content={exampleContent}/>
```

输入 `content`：`fileName`、`lines` 和 `focusLines`。每行由 `[TokenRole,string]` 片段组成，保留原始缩进；颜色角色为 `plain`、`keyword`、`name`、`string`、`number`。`focusLines` 为三个从零开始的行索引，需位于代码行范围内，按阅读顺序排列。文字转义后嵌入 SVG，不自动解析语法。

可选`timing`的每个字段均为`[起点秒数, 终点秒数]`，以当前Composition／Sequence起点为零。省略时使用`artwork.ts`导出的`defaultTiming`，即示例时序。

| 字段 | 作用 |
| --- | --- |
| `enter` | 入场位移与推近 |
| `appear` | 画面显现 |
| `highlightIn` | 高亮进入 |
| `next`、`last` | 高亮移向第二、第三处代码 |
| `highlightOut` | 高亮退出 |
| `exit` | 拉回与收起 |
| `fadeOut` | 画面淡出 |

组件读取实际fps，不读取Timeline；调用方按真实时间依据转换本地秒数，关联规则见[真实时间映射](../../../.claude/skills/visual-prototype-remotion/SKILL.md#真实时间映射)。

示例 Composition ID：`CodeWalkthroughExample`，1920×1080、30fps、198帧／6.6秒。时长由使用方设置，不由组件固定。本模板不修改共享 Root 或注册具体生产视频。

## 当前实现与改造边界

- 入场位移和推近共用连续进度；拉回与收起共用连续进度，避免分段停顿。
- 示例在推近完成后开始高亮，高亮退出后再拉回。逐行高亮期间编辑器位置、缩放和代码坐标不变，提供稳定阅读位置。
- 单条高亮背景与侧边标记连续滑动，文字明暗随焦点交接；非当前行仍保留上下文。
- 深蓝环境、细边代码窗、低饱和语法色与薄荷色焦点共同构成层次。颜色与造型在 artwork 中改造，不提供主题引擎。
- 当前按五行短代码布局，行距70px、字号32px；例中最长行仍留有右侧空间。更多行、长行或大字号必须改造窗口和排版并观看，不自动滚动、换行或缩字。
- 不适合全文代码阅读、多窗口切换、代码运行结果演示或用高亮代替必要解释。输入内容需由当前视频资料支持。
- 当前固定机位、配色及入出场方式均可按设计改造；同步调整代码、高亮和取景，保持焦点行与上下文可辨认，检查最后一行是否有必要的阅读时间。

## 实际验证范围

6.6秒独立 Shot 无声交互预览已获用户认可并明确要求入库；认可版包含固定编辑器的逐行高亮和连续入出场。提取前后198帧 SVG 一致，定向严格类型检查通过，详细检查保存于本地候选资料。

Remotion MP4渲染、完整视频观看／试听及用户确认、跨视频应用仍待验证。输入代码、时间、字体或画幅变化后仍需重新观看。
