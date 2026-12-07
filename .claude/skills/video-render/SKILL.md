---
name: video-render
description: 准备并校验视频输入包与Studio预览，按用户选择和授权执行本地或GitHub渲染交付。
---

# 预览与交付

用于实现阶段的正式预览，以及画面确认后的渲染交付。开始或恢复时，读取 `docs/DIRECT-VIDEO-PRODUCTION.md`，依据 production-record.md 和实际产物确定工作位置及可操作范围，统一目录、完成态保护、用户确认与变更按该文档执行。输入快照、预览会话、本地任务及远端绑定资料按 `docs/RENDER-DELIVERY-BASELINE.md` 的对应章节保存；实际验证范围见 ROADMAP.md，命令与参数见 `scripts/README.md`。

1. 准备预览：按交付规范「独立输入」准备并校验当前包，明确 Composition ID 与输入；组件或导出名不唯一时明确指定，不猜测。使用自定义时长函数（如 `createNarratedTiming` + `contentDuration` 等不含 `videoConfig.scenes` 的配置）时，**每次 `video-input.mjs prepare`（含返修重打包）都必须显式传入 `--duration-export <导出名>`**，不继承历史包参数。按直接制作入口核对并保护已有 Studio，再调用预览入口生成 `src/RenderInputRoot.tsx` 后，须先实跑 `npx remotion compositions src/RenderInputRoot.tsx --public-dir <session-public>` 确认零报错且 Composition 帧数与真实 Timeline 一致，再交用户预览。记录本次包及预览入口，返回 `.claude/skills/visual-prototype-remotion/SKILL.md` 完成实际观看、试听和用户画面确认；仅准备预览时在此结束。
2. 确定交付范围：进入正式渲染前，按交付规范「范围与授权」核对用户已确认的当前画面／试听及当前输入的渲染授权，确认其与预览所用包一致。默认执行本地方式；用户明确选择 GitHub 时执行远程方式，两者择一，已有有效授权不重复询问。确定方式时查阅 `scripts/README.md` 的「本地检查与输出」及对应交付说明，核对当前工具支持的规格；不支持时说明缺口，不擅自更改画幅、帧率或交付方式。
3. 执行与恢复：本地按交付规范「本地」检查环境、渲染并核对结果，中断先调用 inspect 查询原进程和结果。本地预检的覆盖范围见工具说明；通过不代表组件已成功加载、浏览器已启动或实际画面已验证。GitHub 按「GitHub成功基线与认证」完成实际环境预检，再依「发布、代码与派发」核对各操作授权，执行发布、绑定、定向提交推送及派发；结果不确定时先调用 find／status 查询原派发。恢复与重渲染条件均按对应章节处理。
4. 交付收尾：沿用本条 production-record.md 保存实际输入、日志／结果或 Run／Artifact 位置及未验事项，核实有效结果后交用户验收；验收后按直接制作入口完成记录收尾，不自动标记通过。预览与结果查询不附带浏览器自动化授权。
