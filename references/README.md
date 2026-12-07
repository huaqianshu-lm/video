# 视频设计参考

> **制作选型先用速查表与本地检索**：一屏入口见 [高频技法与可复用原语速查表](QUICK-PICK.md)；检索全部 124 篇 `techniques/`、16 个模板与共享原语直接运行 `node scripts/ref-search.mjs "<表达意图>"`（完整参数见 [scripts/README.md](../scripts/README.md)），无需整篇翻阅下方长索引。

本目录是当前视频项目的设计参考层：从具体表达问题检索方法，再按当前内容设计画面。生产规则仍由 `CLAUDE.md` 路由到 `docs/`。本目录中的案例参数注明原文给定或观察依据，不是新的生产默认值。

## 目录分工

根目录主题文档负责表达选型与跨技法比较；`techniques/<设计问题>/` 保留独立技法的完整构图、美术、动作、参数关系、原创演绎和失败修正；`examples/` 保留完整应用及外部案例。`direction/` 保留跨镜头美术、段落、音乐、声音与实际画面评审方法。已有案例与技法相互引用，共用同一份详细解析，不为增加文件数重复写正文。

### 跨镜头导演方法

这些文章把单镜头技法接到内容、美术与完整段落，提供具体设计推导和可观察判据；属于研究参考，不代替当前生产规范与实际成片审查。

| 当前问题 | 文档 | 具体内容 |
|---|---|---|
| 怎样不套固定皮肤，仍稳定设计出高水准分镜 | [口播教程分镜设计能力](direction/storyboard-design-craft.md) | 压缩钉子、原创世界观与语义色、高光物理隐喻、静态卡改因果过程、双层文字秩序、声音骨架、跨风格反套壳对照与 5 条红牌；跨视频新主题实测待验 |
| 画面技术无错却仍像PPT，先改什么 | [从审美判例到可执行的画面设计](direction/aesthetic-casebook.md) | 字形／负空间／真实载体、材质和光向、关系构图、完整裁切教学；已研究原文，声音与原创成片未验 |
| 怎样指出能实际返修的画面问题 | [用实际画面评审视觉导演设计](direction/visual-review.md) | 静帧美术、正常速度焦点、真实内容／音轨、版本与证据、预算核对实例；已研究原文，声音与原创成片未验 |
| 怎样卡音乐却不牺牲口播与阅读 | [音乐节拍怎样服务口播与剪辑](direction/music-and-editing.md) | 拍网格／半倍拍、时间量化、输出偏移、真实Timeline与三镜接力；已研究原文，声音与原创成片未验 |
| 怎样组织整段，而非逐张炫技 | [段落能量、阅读窗口与镜头接力](direction/sequence-energy-and-pacing.md) | 结果画面先行、三种负荷、阅读／转场预算、跨镜身份与安静收束；已研究原文，声音与原创成片未验 |
| 怎样让声音解释动作，而不抢口播 | [声音怎样解释动作、材质与重点](direction/sound-to-action.md) | 介质音色／事件锚、连发主次、增益／攻击／尾音、真实输出试听；已研究原文，声音与原创成片未验 |
| 怎样用程序化合成稳定做出贴合内容的 BGM 与分轨音效 | [程序化背景音乐（BGM）与分轨音效规范](direction/procedural-bgm-and-sfx.md) | 5 种基础风格配方（单选或跨风格组合）、消除塑料感、先 BGM 铺底后置叠加 SFX 分轨架构、情绪静音留白与 FFmpeg EBU R128 量化基线 |

### 已展开的独立技法

| 当前表达问题 | 详细解析 | 研究范围 |
|---|---|---|
| 怎样从一组候选中抽出有选择依据的主角 | [成摞、展扇与抽卡](techniques/organization-and-transfer/card-stack.md) | 成摞／展扇／抽卡、纸面美术、叠压、相机包络与真实照片封面；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样以固定机位浏览圆环并转入一项真实内容 | [双面圆环画廊](techniques/organization-and-transfer/carousel-3d.md) | 双面同图、方位强调、混合转角、地面倒影、循环范围和照片选型；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让副本数量与最后保留的结果一致 | [克隆纵队](techniques/camera-and-space/cloner-depth-echo.md) | 消失点、纵队、远近材质、展开与吸回、槽位和真实多尺寸输出；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样把实体牌堆的规模感交给有用的目录 | [实体牌堆发入网格](techniques/organization-and-transfer/deck-deal-flyin.md) | 暗桌拉丝／纸边、加速cue、连续相机、照明、影滞后与资料导入；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让文档驻留后仍能核查结论的依据 | [文档靠左、结论慢发牌](techniques/organization-and-transfer/doc-park-left-pill-deal.md) | 双区版面、裁切比例、滚动投影、胶囊、字幕与真实修改理由；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让一圈描画交给真实对象内部的解释 | [带笔头的轮廓描画](techniques/construction-and-transformation/draw-svg-trace.md) | 纸墨版面、弧长笔尖、闭合交棒、上墨、下划线与真实裁切；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样用留在桌面的影子说明卡片真正离面 | [接触阴影与离面抬升](techniques/construction-and-transformation/element-body-moves.md) | 双影／法线、扫扫选、真实卡尺寸、受光、第三卡呼吸与裁切比较；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样从单页翻到中枢并解释真实关联 | [翻面中枢与两拍接入](techniques/organization-and-transfer/integration-hub-map.md) | 双面／侧棱、两拍齐接、瓷贴、光管方向、渐变坐标与引用关系；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让列表建立后交给实际导航结果 | [列表逐项找位与整体慢漂](techniques/organization-and-transfer/list-reveal.md) | 主次字体、局部找位、整体慢漂、图标跟随与图层可见性教学；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让落卡、压弹和计数对应同一接触事件 | [列表堆叠与压弹](techniques/organization-and-transfer/list-stack-press.md) | 正视列表、纹理补丁、数字带、压感、强调与真实证据累积；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让框先行与组件贴落共同服务一次界面建立 | [霓虹框先行与错峰贴落](techniques/light-and-material/neon-frame-forerun.md) | 四层霓虹、真实Z、同形影、点亮、五层回声与数据页原创；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样区分全页齐落和逐区巡礼 | [弧线转向与全页齐落](techniques/light-and-material/neon-frame-orbit-drop.md) | 中段包络、近似环绕、二维FloatWrap、drop映射与原创排版；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让差速页面墙从范围背景交给一份资料 | [差速页面瀑布墙](techniques/subject-and-composition/page-waterfall-wall.md) | 周期高度／间距、反向差速、材质、遮边、整体loop与来源接管；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让点阵传播和回波对应可解释的范围 | [点阵扩散与反向回波](techniques/interaction-and-feedback/radial-wave.md) | 距离几何、非等距索引、实际过冲、末帧残波与选区半径教学；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样从候选资料流中给一篇真正的阅读时间 | [论文卡连续叠流](techniques/organization-and-transfer/research-card-stack-scroll.md) | 逻辑缩放、先入后接焦、堆积轴、深度回收与真实原文核对；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让行进入真实槽位后与原页面无缝交棒 | [行内容嵌入页面](techniques/organization-and-transfer/row-embed.md) | 截图负取样、干净底、加速飞行、接触影／底缝与真实字段；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样把时间错峰与数值梯度分别讲清再组合 | [时间错峰与数值梯度](techniques/organization-and-transfer/value-stagger-gradient.md) | 高度／色相／距离／模糊、偶数中心、倒影与受控变量教学；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样按逐区认识或设计到实体选择整墙显形 | [整墙逐格点亮与蓝图实体化](techniques/subject-and-composition/wall-reveal-moves.md) | 宽窄bento／光效接力、蓝图配准／扫描、完整文章排版原创；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让三维站点旅行讲清来源到结果的关系 | [三维站点旅行](techniques/camera-and-space/basic-3d-scene.md) | 逆变换、总览先行、原生字阶、hop／采样与同源数据三站；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样选择急推回弹或撞停并让近景有真实证据 | [急推点名](techniques/camera-and-space/crash-zoom-punch.md) | 暖黑回弹／荧光撞停两式、高清、log倍率、采样和代码定位；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让光标导游在每站操作后留出真实结果阅读 | [光标导游与四站巡览](techniques/camera-and-space/cursor-flyover.md) | 世界屏幕投影、先手后眼、四响应、时长冲突与照片编辑；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让远近视差最终停在有内容的主体 | [多平面视差滑轨](techniques/camera-and-space/depth-layer-moves.md) | 三层速度／清晰度、固定字层、反算落点、材质与照片封面；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让贴面巡礼揭示真实图层、画布与属性关系 | [贴面巡礼与组件落回](techniques/camera-and-space/graze-face-tour.md) | 字体／浅景深、二维影错觉、错峰并行、三段接力与正视接棒；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样用俯仰建立单页或在桌面候选中选择一页 | [俯仰揭示与桌面滑降](techniques/camera-and-space/overhead-camera-moves.md) | 双变体美术、视点／铰链、栅格化、三通道扎入和真实版面；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让固定机位下的斜面自移服务真实局部 | [固定机位下的陡斜页面滑行](techniques/camera-and-space/steep-tilt-glide.md) | 固定透视、局部X、位置拖尾、揭亮、贴落与时间轴交接；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样用冻结审视结构或后拉收束已证明结果 | [冻结环绕与拉远孤立](techniques/camera-and-space/tension-camera-moves.md) | 双时钟积分／3D深度、侧视可读性、孤立次序与两种原创；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让终端三站分别说明命令、执行和核查结果 | [三站终端空间叙事](techniques/camera-and-space/terminal-3d.md) | 同构投影、拉远鼓包、确定性字符、输出状态与真实文件验证；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样分别设计实时事件、单位组成与量程变化 | [活体图表三式](techniques/comparison-and-data/chart-live-moves.md) | 三变体完整美术／公式、暂停范围、近似点权、颜色／轴及真实数据原创；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样区分扫针自检、容量上限和真实测量值 | [扫针自检与滚带定针](techniques/comparison-and-data/gauge-readout-moves.md) | 双仪表、阻尼、锁值／就绪先后、滚带坐标、单位与原创验证；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样从长历史定位一条值得解释的真实记录 | [长卷急刹与准星咬合](techniques/comparison-and-data/scroll-brake-moves.md) | 两变体版面、累积行高、纵向blur、反转／停稳、角标跟随与日志修复；已核原卡／实现，样片抽帧范围见正文，正常速度及原创实现未验 |
| 怎样让纸墨转场把阅读交给真实原文 | [墨渗揭示](techniques/continuity-and-transition/print-texture-transitions.md) | 遮罩与内容分离、湿晕／浓芯、半展开残句、引用定位原创取景；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样按时间跳转、空间浏览或内容归属选择接缝 | [镜头交棒三式](techniques/continuity-and-transition/shot-transitions.md) | 盖切／甩镜／穿窗三式，光峰、积分速度、索引同源、照片编辑原创；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让短促撕裂表达真实状态断裂 | [横条撕裂](techniques/continuity-and-transition/tear-streak-transitions.md) | 横条配准、能量分布、剪影重影、真实修复与验证；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样用前景、撞击或漏光藏切并保住因果 | [藏切点三式](techniques/continuity-and-transition/transition-hidden-cut.md) | 三式美术、全遮窗口、对照公平性、真实切点与结果取景；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样从章节字形进入它所归属的实际内容 | [字形穿越](techniques/continuity-and-transition/transition-travel.md) | 洞与盖板极性、实测锚点、指数尺度、拖尾、真实照片裁切；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样从材质演绎回到清楚的正式识别 | [冲白降维](techniques/continuity-and-transition/white-flash-logo-simplify-cut.md) | 金属分层、全白换场、字形注册、实际角标识别；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让翻换几何来自实际版面网格 | [百叶翻换](techniques/continuity-and-transition/wipe-transitions.md) | 双面叶片、共同透视、受光、收敛撤层、排版真实结果；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让低能量标题按语义进入再交给图像 | [逐词虚焦收敛](techniques/typography/blur-slide.md) | 主副字体与负空间、三通道同源、真实词数、照片阅读接棒；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让符号内缘真正控制内容揭示 | [括号拉幕](techniques/typography/brace-expand.md) | 括号几何、尺度乘积、峰值包络、代码字段与运行结果；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样把一个有口径的数量迁入完整结果句 | [表盘数字交接](techniques/typography/countdown-arc-scatter.md) | 极坐标／角窗、同一数值首槽、真实集合与可核查列表；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样展示文档形成而不牺牲关键句阅读 | [文档逐块写入](techniques/typography/document-typewriter-reveal.md) | 截图覆盖、笔尖、双栏、历史、空间相机与来源近景；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让纵深词云退在具体问题与证据之后 | [词语纵深隧道](techniques/typography/flying-words.md) | 投影平面、生命周期、主句遮挡、循环时间源、资料收束；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样在固定槽位切状态而不伪造任务进度 | [乱码状态轮播](techniques/typography/glitch-cycle.md) | 17字格、噪声浓度、明确可读窗、真实检查与问题定位；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样用一次词内光扫建立语义重音 | [关键词充能](techniques/typography/gradient-word-sweep.md) | 波前／尾迹、扩展光盒、闪电排期、真实参数结果；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让首词沿稳定支点组成完整句子 | [首词缩回组句](techniques/typography/lead-word-zoom-assemble.md) | 字体测量、基线、缩回与横移、选区实际结果；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样用一笔材质反差强调具体限定词 | [手绘下划线](techniques/typography/marker-underline-title.md) | 字底距离、变宽轮廓、干笔与飞白、条件作用范围；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让一次点亮确认有真实核对依据 | [空心字瞬时点亮](techniques/typography/outline-word-fill.md) | 双层字形、慢环与快缩、确认帧、真实宽高结果；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样用一句具体章题自然进入原文核对 | [纸面章节字卡](techniques/typography/paper-title-card.md) | 衬线排版、词数／数位预算、淡出合成、真实内容兑现；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让胶囊宽度变化与句法和实际结果一致 | [自适应胶囊轮换](techniques/typography/pill-chip-slot-cycle-handled.md) | 测宽、滚动位置、两侧响应、幽灵跳换、真实排序；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样在固定句干后枚举并收成一个实际选择 | [固定句干与句尾胶囊](techniques/typography/pill-slot-cycle.md) | 进出曲线、滚筒材质、速度模糊、完整句居中与导出结果；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样把唯一一次合拢留给有依据的揭晓 | [双词对峙合拢](techniques/typography/text-column-converge.md) | 固定锚点、实际字步、最后词停留、类别与边界例；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样按基线、空间或语义曲线选择文字集结 | [文字集结三式](techniques/typography/type-assembly-moves.md) | 裂升／漂移／沿线三式，实测步进、弧长、末态、三种原创；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让字有重量并用真实基线解释对齐 | [字符坠落与集体归正](techniques/typography/type-entrance-moves.md) | 重力、两跳、挤压、接触影、集体归正与实际排版；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样分别把文字绑到真实鼓点与口播词边界 | [文字与声音同步](techniques/typography/type-rhythm-sync.md) | 字重脉冲／跟读两式、字体支持、BPM漂移、真实音频与操作；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样把一次改口落实为可执行指令与结果 | [误删重打](techniques/typography/typewriter-moves.md) | 固定字槽、保留范围、打删速度、光标、条件与实际执行；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让固定句尾滚词接到具体文件内容 | [裸词滚轮](techniques/typography/vertical-word-roll-blur-cycle.md) | 距离模糊／染色、半帧速度、退场残影、真实类别验证；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让每次动词接力有对应的可读证据 | [证据胶片与动词接力](techniques/typography/word-relay-filmstrip.md) | 图文共同中线、635步进、接词时序、证据近景与回查；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让三种几何解释三步实际内容变化 | [三词与三种几何接力](techniques/typography/word-relay-geometry.md) | 相对转速、交点同源、金属收白、副句时间、原创版面组织；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样在固定焦点中切检查视角而不假称通过 | [对焦框角色轮换](techniques/organization-and-transfer/avatar-bracket-carousel.md) | 角色盘材质、距离驱动、标签、spring末态与真实作业；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样汇聚资料后保留真实论点与来源结构 | [多源曲线汇聚](techniques/organization-and-transfer/bezier-source-converge-merge.md) | 纯函数弧长、两段缩小、接收遮挡、平移、引用原创布局；已查原卡／准确实现／抽帧，未正常速度观看或原创实现 |
| 怎样让旧页分开为新状态让位，同时避免暗示虚假提升 | [对开门裂幕](techniques/continuity-and-transition/page-turn-transitions.md) | 双半页配准／缝光／加速、同槽位与缩放差异；原创文件组织与实际结果；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样用同一批内容重排出主次，而不丢失主体 | [同一批内容重排](techniques/continuity-and-transition/mosaic-reframe.md) | 三态构图／中心与尺寸、裁切焦点／层级／相纸；原创真实照片浏览与讲述；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让已有线条把观众带到下一幅内容 | [线条接力横移](techniques/continuity-and-transition/line-carry-transition.md) | 世界／相机同源、分段笔头位置、闭框／剪纸海报；原创尺寸测量与比例验证；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让渐变变化服从阅读，或真正解释参数关系 | [渐变参数变奏](techniques/continuity-and-transition/gradient-transition.md) | 三类形状／色标、小画布／scrim、透明度合成；原创受控参数与真实CSS输出；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样从一个圆形身份进入它的展开信息 | [圆心匹配开圈](techniques/continuity-and-transition/circle-match-iris.md) | 圆心与外轮廓分别配准、SVG内外沿、开圈／数据口径；原创项目完成范围；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让页卡群收束到共同结果，保持材质与运动衔接 | [页卡翻飞与向心收束](techniques/continuity-and-transition/card-flock-tumble.md) | 群组姿态／样条导数、收束／亮核／单环絮边／巨字；原创资料与论证关系；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样用卡片正反两面建立可核查的条件与结果 | [卡片翻面](techniques/continuity-and-transition/card-flip-reveal.md) | 双面透视／角度受光／倒影、翻转与条形满态；原创真实导出设置与文件；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让整幅章节共同换位，并由真实操作接管 | [底边上推换章](techniques/continuity-and-transition/bottom-push-stack-wipe.md) | 刚性接触／接缝光影、强色海报／UI、章内重叠；原创照片裁切到导出；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让短预览提出问题，再由标题和正文兑现 | [前置三连切与黑场](techniques/timing-and-attention/trailer-grammar-moves.md) | 三镜构图／近景锚点、纯黑断句／标题排印与稳定段；原创照片边缘变化预览；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样在流动中暂停解释，再保留标记归属 | [流动、定格与圈注](techniques/timing-and-attention/speed-ramp-freeze.md) | 源时间映射／方向模糊、冷白展台／笔迹、完整阅读窗口；原创照片对焦检视；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让作画拍数可见，并与速度变化分开解释 | [作画拍数切换](techniques/timing-and-attention/sakuga-timing-shift.md) | 完整姿势采样、纸面／摄影表、冲击与速度形变；原创同一姿势库的受控比较；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样连续收紧焦点而不丢失字段、单位与身份 | [三级跳切推近](techniques/timing-and-attention/rhythm-interrupt-moves.md) | 固定支点／布局zoom、近似坐标、两帧暗脉冲与冻结；原创真实表格单位；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样用四宫建立观察地图，再逐个解释 | [四宫并行](techniques/subject-and-composition/quad-split-parallel-scenes.md) | 象限美术／内容容量、焦点时间碰撞与保持口径；原创同一物体的四种光位；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让分格承担不同视角，再由最后一格接管 | [漫画分格与末格接管](techniques/subject-and-composition/panel-grid-moves.md) | 漫画边界／标题／图形光学、缝线／相机与接管差异；原创同一杯子的三种观察；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让固定焦点中的词与整幅主题对应 | [列表步进与主题联动](techniques/timing-and-attention/beat-step-list-theme-cycle.md) | 行高／透镜／胶囊、四次步进、主题换拍与文字满态；原创排版角色定位；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样用硬切改变观看距离，同时保持同一对象 | [硬切作为节拍](techniques/timing-and-attention/beat-cut-moves.md) | 全景／卡片／数字取景、闪光／对焦／真实状态边界；原创文件扩展名定位；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样把UI收成身份符号，同时保留形态与内容依据 | [UI变成身份符号](techniques/resolution-and-ending/ui-to-brand-morph.md) | 图标翻合／输入框分块两式、字标排版、残影／切分交接；原创资料入口与章节符号；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样从操作界面退到实际结果，而非只让UI消失 | [界面逐层退场](techniques/resolution-and-ending/ui-strip-away-outro.md) | 退场方向／父子时间、按钮身份／聚中和结果交接；原创裁切后的真实照片；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让已经出现的内容围成一个可追溯的结论 | [元素全家福收场](techniques/resolution-and-ending/outro-group-photo-launch.md) | 截图碎片／群组构图、落位／主字／光向与尾段；原创三份证据回扣结论；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样组织三行词墙的主次和退场 | [三行霓虹词墙](techniques/resolution-and-ending/neon-triple-marquee.md) | 窄体字／砖墙／玻璃层、反向滚动与逐行熄灭；原创观察／比较／判断回顾；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样把大图标收成稳定身份，再让文字接棒 | [图标收束与字标落位](techniques/resolution-and-ending/logo-shrink-wordmark-lockup.md) | 环形标记、组合宽度、缩移／字标错峰与阅读尾段；原创查证章节定位符；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让砂化与凝聚服务一个准确的收束结论 | [砂化与凝聚](techniques/resolution-and-ending/grain-dissolve.md) | 噪声位移与沙粒分工、字形／光晕／静止口径；原创文件名与格式的区别；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让文字成为进入真实内容的窗口 | [文字作为观看窗口](techniques/typography/text-as-mask.md) | alpha遮罩、逆变换配准、字腔取样与全屏覆盖；原创照片细节的真实纹理；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样从不完整笔画走向可辨字形，而非普通描边 | [断笔成字](techniques/construction-and-transformation/stroke-segment-build.md) | 管段／圆帽、实际错峰、识别阈值与材质；原创字形信息补齐与语义确认；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样陈列一组对象，同时给前景标题和后续内容留空间 | [环形陈列与前景标题](techniques/subject-and-composition/orbit-ring-title-open.md) | 平面轨道与深度近似、遮挡／碰撞、清晰交接；原创四种资料表示进入同一任务；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让一张卡的揭晓有完整构图，而不只会飞转 | [单卡魔术登场](techniques/subject-and-composition/magician-card-flourish.md) | 卡片比例／可见包络、旋转／残影与光束、正文阅读；原创完成的练习页；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让大字距题字逐笔形成，并接到有内容的证据 | [大字距同步描画](techniques/typography/letterspace-materialize.md) | 字形／笔顺、子路径描画、字距与水面光；原创中文题字与原文位置；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样用图标群表现组织变化，又不虚构启用状态 | [图标原野翻色](techniques/subject-and-composition/icon-field-colorize.md) | 网格密度、固定随机、翻色波与标题交接；原创真实入口的分类与局部接棒；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样让碎片仍属于同一完整图像，并在聚合后可读 | [碎片聚合与飞散](techniques/construction-and-transformation/fracture.md) | 整图反向取样、分圈落位、缝隙／清晰窗口与飞散；原创裁片回到原图；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样把多条来源组织成有远近与汇合关系的开场 | [数据景观开场](techniques/subject-and-composition/dataviz-landscape-open.md) | 透视河网／支流与主干、标签和标题交接；原创三份研究资料进入同一主题；已查原卡／实现／抽帧，未正常速度观看或原创实现 |
| 怎样从一条记录退到整体，又始终认得出同一对象 | [升起揭示主体](techniques/subject-and-composition/crane-rise-reveal.md) | 局部／全景美术、平面相机／身份裁切、越线洗光／模糊分层、计数／状态／静止口径；16帧及8帧放大复核，原创选中照片与集合范围，未动态观看或原创实现 |
| 怎样让品牌版面成立、读名后真正安静，再交给教程内容 | [品牌墨迹开场](techniques/light-and-material/brand-ink-open.md) | 衬线／等宽排印、留白／占位、准星／压落／短划／光标、实际保持与输出终点；16帧及8帧放大复核，原创中文阅读教程接棒，未动态观看或原创实现 |
| 怎样把真实收音、历史波形、转写与提交分别讲清 | [实时语音波形](techniques/interaction-and-feedback/voice-waveform-live.md) | 完整美术／控件几何、确定性信号、历史与即时状态、逐词转写／气泡／计时及十六帧；原创封面评审与回听接棒，未动态观看或原创实现 |
| 怎样让同一内容原位换主题，并看清哪些东西保持不变 | [同布局主题切换](techniques/interaction-and-feedback/theme-switch-moves.md) | 斜扫与命令涟漪两式完整美术／时间链、遮罩／相机／收缩、配准差异与二十八帧；原创照片库两种组织，未动态观看或原创实现 |
| 一次二选一切换怎样拍清楚，并回到内容证明变化 | [分段控件切换主体](techniques/interaction-and-feedback/segmented-thumb-hero.md) | 凹槽／白面／字形、按压／触点、双边形变、实际图标回流与十六帧观察；完整原创源码／预览取景与内容核对，未动态观看或原创实现 |
| 选项怎样在固定位置停靠，再用对应结果支持判断 | [固定焦点中的选项轮换](techniques/interaction-and-feedback/picker-carousel-feature-cycle.md) | 纸面／字形／图标、五次吸附的实际时序、呼吸与位置分层、遮罩／模糊及十五帧观察；完整原创同图适配比较，未动态观看或原创实现 |
| 输入词怎样变成标签，并在真实内容中发挥组织作用 | [输入词变成标签实体](techniques/construction-and-transformation/hashtag-to-pill-materialize.md) | 字体／图标／纸面、两次硬切、统一缩移、落地阴影与十二帧观察；完整原创标签归属与匹配集合，原卡差异单列，未动态观看或原创实现 |
| 怎样把一次单选讲清，再让选择产生有内容的结果 | [单选与候选退让](techniques/interaction-and-feedback/chip-grid-single-select-blackout.md) | 冷白／深色表面、候选排版、按压／反黑／勾选、锁位退弱、回中线与结果揭示、十一帧观察；完整原创文件排序，未动态观看或原创实现 |
| 怎样让输入条件改变集合，再有依据地选择结果 | [输入与筛选](techniques/interaction-and-feedback/type-and-filter.md) | 搜索区美术、输入与补丁、结果语义、退场／滑位、相机／指针／点击、九帧观察与完整原创资料辨认；计数及分类缺口单列，未动态观看或原创实现 |
| 字段怎样组成一个可用对象，关键值怎样有依据地改变 | [详情对象逐字段形成](techniques/construction-and-transformation/product-card-progressive-assemble.md) | 完整态排版、字段组／骨架／光标、关键值与高亮、实际参数及九帧观察；原创任务整理保留不确定条件，未实现或动态观看 |
| 怎样在同一位置证明前后差异，而不是只展示滑杆运动 | [前后对比滑杆](techniques/comparison-and-data/before-after-slider-scrub.md) | 素材配准、裁切与控件同源、速度／标签／中段、九帧观察、原卡差异及裁切构图原创演绎；未完成原创实现及正常速度观看 |
| 从密集页面中建立一个主体，再接到实际内容 | [聚光主体展示](techniques/subject-and-composition/spotlight-hero-card.md) | 主体造型与注记、圆光池到卡形亮区、同机位坐标、原位补丁、悬浮与收束、八帧观察及任务字段原创演绎；未完成原创实现及正常速度观看 |
| 改间距时，怎样证明是布局变化而非按钮缩放 | [间距调节驱动布局](techniques/interaction-and-feedback/autolayout-gap-dial.md) | 参数同源、居中布局与测量、读数排印与材质、极值／中段、原卡与样片差异，以及“按钮宽度不变”的完整原创演绎；未完成原创实现及正常速度观看 |
| 怎样在组成拆解与从总览降落到操作区之间选择 | [空间拆解与俯冲降落](techniques/camera-and-space/space-camera-moves.md) | 两式选型／已认可爆炸图案例、同一p／原点、地面影、高清与真实裁切；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样沿真实先后关系旅行，并给末站实际阅读 | [沿时间轴旅行并停在当下](techniques/comparison-and-data/timeline-travel.md) | 事件轴／时间比例、反查经过帧、视差月份、末站读窗与修改恢复；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样让骨架与内容分阶段成形，最后有实际成稿 | [先搭骨架，再让文字落位](techniques/construction-and-transformation/assemble-then-type-flyin.md) | 石墨排版、两段重叠／长文公式边界、确定性字符、照片海报原创；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样用明暗反转断句，并接到真实内容证据 | [极光升起与底色反转](techniques/light-and-material/aurora-bloom-bg-flip.md) | 四层极光／设计尺度、换句空档、相对漂移、文件格式原创；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样用同帧框色和真实状态建立模式切换 | [同帧翻色的模式画框](techniques/construction-and-transformation/brand-frame-snap.md) | 框带／内孔、四项同帧、窗口落位与真实编辑／导出状态；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样在完整页面中点名一个值得看的目标 | [四角准星收拢点名](techniques/light-and-material/fui-hud-moves.md) | 四角几何／实际bbox、飞入收拢解耦、标签跟随与真实单位；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样区分气氛、关系方向与到达后的空间响应 | [暗场光斑、飞线与事件共振](techniques/light-and-material/glow-flyline-moves.md) | 三式分别展开、玻璃／定向受光、路径参数／弧长、共振与引用来源；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样让图标召唤注意，并由真实任务接管 | [图标求关注与递增弹跳](techniques/interaction-and-feedback/icon-performance-moves.md) | 暖窗光／Dock、抛物线／最高包络、触地与通知分时、真实评论；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样用短暂停顿或一次冲击强调真实事件 | [连招计数与动漫冲击帧](techniques/interaction-and-feedback/impact-feedback.md) | 双时钟／累计冻结、计数口径、三帧负片窗口、数据去重原创；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样用光揭示字或材质，而非给所有卡加闪光 | [聚光扫字与单次金属扫光](techniques/light-and-material/light-play-moves.md) | 双文本／幕布、摆停包络、钛黑厚边／拉丝／蚀刻、单次扫光；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样建立移动端全貌，再转入可读的真实内容 | [同心圆背景中的手机与功能胶囊](techniques/interaction-and-feedback/radial-ripple-phone-chips.md) | 圆盘错相、手机材质／视口、定滚与胶囊、原文接棒；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样用纸上套印语汇表达一次对齐 | [双色套印错位与归准](techniques/light-and-material/riso-print-hits.md) | 双色multiply／半调、分版幅度／硬归准、原图同取景比较；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样让扫描表达检查过程，再交出真实问题 | [静止文档上的括号与往复扫描](techniques/light-and-material/scan-bracket-sweep.md) | 纸面表格、逻辑坐标、五趟／换向尾迹、预算漏行原创；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样让已存在页面被发现、命名，并回到真实来源 | [扫过页面后逐块命名](techniques/light-and-material/scanline-annotate-focus.md) | 原页面美术／机器蓝、下缘事件／排队、标签容量、原文回查；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样让扫描驱动装配，最终得到有内容的页面 | [扫描线驱动页面装配](techniques/construction-and-transformation/scanline-assemble-flyin.md) | 蓝图同槽、提前飞行／累计延误、裁切层、真实文章版式；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样选透视亮相、重量落定或关系传导 | [透视甩入、重砸与冲击传导](techniques/timing-and-attention/slam-entrance-moves.md) | 三式美术、姿态曲线、扩散消散解耦、传播反解、样式影响范围；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样以光承担显影、巡礼或建立全貌 | [用贴边光决定界面何时可见](techniques/light-and-material/spotlight-sweep-moves.md) | 醒睡／横摇／角落三式、贴边光／相对速度、半径与亮度、真实瑕疵检视；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样区分已有内容迁移与输入引出结构 | [从列表迁移到画布，与从输入长出结构](techniques/construction-and-transformation/canvas-materialize-moves.md) | 保留认可迁移案例、级联树／端口弧长、层间主次、真实论证结构；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样让协作身份有具体贡献，避免光标群抢戏 | [协作光标群演与真实编辑接棒](techniques/interaction-and-feedback/collab-cursor-moves.md) | 身份色／名牌包络、行内锚点／换行、状态时序、评论与正文原创；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样让玻璃输入条的光退给真实句子 | [玻璃听写条：让光退给文字](techniques/interaction-and-feedback/glass-pill-dictation-typing.md) | 真磨砂／背光、定宽／字容量、共享g／环境退光、输入与检索结果；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |
| 怎样选择直接降格或选区变体，并让多章保持秩序 | [标题降为节标签：整卡双变体与跨章节接棒](techniques/typography/title-demote-to-label.md) | 保留认可案例、A/B整卡、撤选／缩移、旧章让位与条件核查；已核固定原卡／相关实现与指定抽帧，正常速度／声音及原创成片未验 |

## 按问题阅读

| 当前问题 | 先读 | 对照案例 |
|---|---|---|
| 文字如何变成可见过程、如何推导导演设计 | [内容到画面](content-to-visual.md)（含主动筛选与范围比较的完整推导） | 按下方表达类型选择 |
| 主体太小、画面散、文字抢焦点 | [构图与字体](layout-and-typography.md) | [文档到要点](examples/document-to-key-points.md) |
| 背景、窗口和内容没有层次 | [配色与空间](color-and-depth.md) | [代码走读](examples/code-to-result.md) |
| 动画各自运动、焦点交接生硬 | [运动与转场](motion-and-transitions.md) | [多源汇聚](examples/sources-to-unified-structure.md) |
| 想用并列接力、连线递进、收束外框与引导光标组织口播讲解 | [语义驱动讲解动效与引导光标](semantic-pacing-motion.md) | `SemanticMotion.tsx`（`GuideCursor`、`RelayReveal`、`StepChainWithWrap`）与 `MotionTransition.tsx` |
| 不知道该用对比、拆解还是汇聚 | [场景表达](scene-patterns.md) | 按表达类型选择案例 |
| 知道方法，但写不出具体关键画面和动作链 | [镜头设计推导](shot-design-recipes.md) | 七类场景的构图变体、造型、实现对应及失败修正 |
| 主体、材质、动作仍显机械，缺少成片质感 | [Shotcraft／OpenMontage 研究](examples/shotcraft-openmontage-design.md) | 官方样片的关键状态与可迁移方法，结合官方动画和设计资料 |
| 不知道该移动相机、页面还是主体 | [机位与空间叙事](camera-and-staging.md) | 巡览、拆解、观察距离、冻结检视与原位关系 |
| 标题只会淡入，换词时排版跳动 | [动态文字](kinetic-typography.md) | 语义分组、稳定支点、词槽、标题让位及图文接力 |
| 点击、调参、生成、汇聚缺少因果 | [界面与数据动作](interface-and-data-motion.md) | 操作反馈、内容迁移、字段形成、参数联动及真实图表 |
| 光效只是装饰，扫描和反馈没有含义 | [光与介质](light-and-graphic-effects.md) | 材质受光、处理状态、信号抵达与临时效果收束 |
| 单镜头有动效，全片仍单调或嘈杂 | [段落与声音](sequence-and-sound.md) | 强弱、停留、切换间隔、汇总收束与声画对应 |

具象解释、比较、数据总览及交互情境可参考 [从概念解释到可见场景](examples/concept-to-visible-scene.md)：含同一操作在不同条件下的完整原创调度、对象造型与中段检查；旧录屏原媒体待追溯，不作为当前可复核成片基线。

### 外部案例扩展

| 要扩展的表达 | 案例入口 | 优先提取 |
|---|---|---|
| 简洁物体、几何关系、动态文字、空间阻力与短段落 | [造型、文字与视觉叙事](examples/external-motion-design.md) | 六个案例的造型／材质／构图观察与各自完整原创演绎；Gemini、Dreams、Spline、TED 已补官方风格图，设计探索不冒充连续成片 |
| 表示对应、系统拆解、部件必要性、光影变量 | [结构、原理与可见变化](examples/external-explanation-design.md) | 表示映射、先走通单元、按不足引入配置、薄面接触四套原创镜头；原文章／配图与未操作交互的边界分列，附线性视频的变量对照方法 |
| 代码差异、共同驱动、拆层合成、范围缩小与反馈传播 | [GitHub 解释动画案例](examples/github-explanatory-animation.md) | 七类场景的源码关系、构图／焦点／动作链／通过证据；分支补读与原固定版本分开，交互项目、未取回来源及未观看部分单列 |
| 完整动作弧、参数因果、视觉语言与对象质感 | [Shotcraft／OpenMontage 与官方方法](examples/shotcraft-openmontage-design.md) | 具体镜头、样片抽帧、视觉解释资料，以及 Material、School of Motion 等官方方法 |

案例正文标明资料支持范围与迁移建议。官方项目说明、静态设计图和完整原片观看各自支持不同判断；只有说明或静图的条目不能作为实际运动、节奏和声音已验证的依据。外部案例用于扩展教程设计思路，不恢复已退役宣传片生产路线。

Shotcraft 来源表帮助检索，不代表逐篇深化已经完成。独立镜头技法在 `techniques/` 或已有详细案例中展开，不能用主题页的一行概括替代；一张原卡有多个不同变体时，应分别核对覆盖范围。正文研究、样片抽帧、正常速度观看和原创实现分别判断，不用资料覆盖数代替画面水平。先查当前问题对应的设计段落，需要深入时再追溯来源。

分镜和实现按当前内容选用参考。

## 使用方法

### 可直接对照动作细节的案例

以下案例展开设计与实现关系，供设计具体镜头时使用。主题页帮助选型，案例正文负责解释怎样做；不是只查一行结论就进入实现。每篇均需看清依据范围，不能将来源未确认的旧记录或未观察的动态效果当作已验依据。

| 当前镜头问题 | 细节案例 | 可查的具体关系 |
|---|---|---|
| 主题宣布后怎样进入正文，同时保留章节身份 | [大标题变节标签](examples/title-to-section-label.md) | 准确 demo／视觉实现与样片对照；字体造型、负空间、正文关系接棒、“按需展开”原创设计，以及原有锚点／遮罩／选区／多节交接机制 |
| 界面怎样拆开解释组成，再可信地装回 | [界面拆层与复合](examples/exploded-interface-layers.md) | 准确 demo／视觉实现与样片对照；统一材质与光向、机位调度、信息容量、文档分区原创设计，以及原有原位／厚度／投影／注记／复合机制 |
| 同一内容怎样迁入结果，并形成有意义的画面 | [列表行迁入画布](examples/list-to-canvas-transfer.md) | 镜头卡与准确 demo／美术实现／样片／审美及序列资料对照；字体与表面、结果构图、主次动作、中段取景、层级教学原创推导，以及原有迁移机制 |
| 怎样让来源支持结论，而非出现三句摘要 | [文档到要点](examples/document-to-key-points.md) | 证据页与论点接力、原句定位与裁切映射、字体／页面／环境、单条与多条论证、完整调用边界原创设计及失败修正 |
| 怎样让代码解释到实际结果 | [代码走读与结果](examples/code-to-result.md) | Code Hike 源码与代码评审画面的分工；语义组、推近锚点、token 差异、字体／缩进／版本身份、平均值原创推导及运行证据边界 |
| 怎样将多个输入组织成有内容的结果 | [多源汇聚](examples/sources-to-unified-structure.md) | 准确 demo／坐标工具与样片对照；弧长查表、曲线共用、节点收缩与接收遮挡、保留来源的引用演绎、结果阅读及清场 |

案例中的原卡参数、源码机制、抽帧观察与制作推导分别标明；正文包含美术、完整原创设计与可观察判据，记录原卡／注释／代码的差异。文档、代码、汇聚三篇的旧版参数出处仍待确认，已与新增的可回查来源分开；Code Hike 连续预览未实际观察，代码评审页不能替代其过渡验证。上述案例尚未完成原创实现及正常速度观看验证，其他来源目前仍主要是主题归纳，不能视作已有同等深度的案例拆解。

参考条目围绕表达问题、关键状态、构图、运动、参数关系、适用条件和失败条件组织。案例中的尺寸和秒数用于解释效果，实际制作按当前内容、画幅、风格与真实 Timeline 调整。值得保留的方法与失败条件按主题更新到本目录，未观察的效果标为待验证；只有满足 [视觉模板库](../templates/README.md) 准入标准的可运行实现才进入模板目录。

## 后续案例的更新策略

学习新案例时先读本索引及相关主题文档，比较新增价值，再更新资料。主题用于检索与比较，案例保留足以指导具体画面制作的设计细节；合并不能丢掉独立的动作机制、视觉处理、参数关系和成立条件。不预设最终文档数量，也不要求每个来源机械对应一个文件。

1. **先筛选内容**：提取可解释、可迁移的构图、层级、配色、运动或表达方法；仅有表面风格差异、不支持新结论的内容无需收录。没有新增价值时明确说明，不为了记录而扩写。
2. **保留方法与具体机制**：通用判断进入对应主题；有独立价值的构图、动作阶段、曲线、坐标、材质和交接机制保留完整解释，可在案例中展开。不能把这些压成一句结论或来源表中的一格。重复方法可用链接复用，变体保留其差异；参数注明案例条件，不升级为通用默认值。
3. **处理差异与冲突**：不同做法分别写明内容、画幅、文字量和风格条件。没有足够依据时保留适用限制；修正旧结论时说明设计理由，不因新案例出现就直接覆盖旧方法。
4. **按检索和使用需要组织文档**：跨案例的共性进入主题；具体镜头的连续设计链进入 `examples/`，并从主题链接过去。不以减少文件数量为目标，也不把长篇镜头细节全部塞进通用主题。
5. **案例解析能指导制作**：保留关键状态、构图与阅读顺序、动作触发与重叠、运动曲线及锚点、空间／材质、实现关系、改造条件和失败修正。依据原资料的实际丰富程度展开；没有证据的维度明确留缺口，不为填栏目编造。原文给定、画面观察与原创推导要可区分。
6. **保持内容相关**：正文只保留视频设计和制作可直接使用的内容；沟通记录、研究过程、输入规格、指纹、本地路径和验证履历不放入参考文档。规则变更更新其权威来源，参考文档只引用。

更新完成后简要说明提取了什么、合并到哪里、为何需要新增文件，以及适用限制。检查重复内容、索引和链接，使目录更便于使用。此策略为资料维护约定，不增加每条视频的阶段、产物或 Gate，不要求制作时增加维护步骤。
