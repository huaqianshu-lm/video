import type {CSSProperties, ReactNode} from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {springProgress, type Point} from '../lib/motion';

const progress = (frame: number, startFrame: number, durationFrames: number) => {
  if (!Number.isFinite(startFrame) || !Number.isFinite(durationFrames) || durationFrames <= 0) {
    throw new Error('语义动作必须提供有效起始帧和正数持续帧');
  }
  return interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

type MotionTime = {
  /** 可选显式帧号（用于未包 <Sequence> 的局部帧场景）；省略时自动读取 useCurrentFrame() */
  frame?: number;
  startFrame: number;
  durationFrames: number;
};
type Rect = {left: number; top: number; width: number; height: number};

/**
 * Frames must be resolved from the video's validated timing bindings. Rects use canvas pixels.
 * 凡在未包 `<Sequence from={sceneStart}>` 的局部帧场景中调用本文件原语时，必须显式传入 `frame={frame}`，
 * 避免子组件读取全局 `useCurrentFrame()` 导致 Scene 02 起步骤／接力／连线首帧齐亮或抢跑。
 */
export const FocusTransfer = ({
  frame: explicitFrame,
  from,
  to,
  startFrame,
  durationFrames,
  color,
  style,
}: MotionTime & {
  from: Rect;
  to: Rect;
  color: string;
  style?: CSSProperties;
}) => {
  const currentFrame = useCurrentFrame();
  const p = progress(explicitFrame ?? currentFrame, startFrame, durationFrames);
  const rect = Object.fromEntries(
    (['left', 'top', 'width', 'height'] as const).map((key) => [key, from[key] + (to[key] - from[key]) * p]),
  );
  return (
    <div
      style={{
        position: 'absolute',
        border: `2px solid ${color}`,
        borderRadius: 8,
        pointerEvents: 'none',
        ...rect,
        ...style,
      }}
    />
  );
};

/** Old content yields to the new state in the same visual region. */
export const StateReplacement = ({
  frame: explicitFrame,
  before,
  after,
  startFrame,
  durationFrames,
  style,
}: MotionTime & {
  before: ReactNode;
  after: ReactNode;
  style?: CSSProperties;
}) => {
  const currentFrame = useCurrentFrame();
  const p = progress(explicitFrame ?? currentFrame, startFrame, durationFrames);
  return (
    <div style={{position: 'relative', ...style}}>
      <div style={{opacity: 1 - p, pointerEvents: 'none'}}>{before}</div>
      <div style={{position: 'absolute', inset: 0, opacity: p, pointerEvents: 'none'}}>{after}</div>
    </div>
  );
};

/** The connection is revealed after its source and destination bindings are available. */
export const PathTransfer = ({
  frame: explicitFrame,
  d,
  startFrame,
  durationFrames,
  color,
  strokeWidth = 3,
}: MotionTime & {
  d: string;
  color: string;
  strokeWidth?: number;
}) => {
  const currentFrame = useCurrentFrame();
  const p = progress(explicitFrame ?? currentFrame, startFrame, durationFrames);
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeDasharray={1}
      strokeDashoffset={1 - p}
      opacity={p === 0 ? 0 : 1}
    />
  );
};

/* ============================================================================
 * 内容语义驱动原语：RelayReveal / StepChainWithWrap / GuideCursor
 * 所有颜色与表面通过 props 透传，时间点必须来自真实 Timeline。
 * ========================================================================== */

export type RelayItem = {
  id: string;
  revealFrame: number;
};

export type RelayItemState = {
  index: number;
  visible: boolean;
  active: boolean;
  enterProgress: number;
  activeProgress: number;
};

export type RelayOptions = {
  enterDurationFrames?: number;
  activeFadeFrames?: number;
  endActiveFrame?: number;
};

/**
 * 根据当前帧解析并列条目的渐进显形与唯一接力高亮状态。
 * 保证同一时刻最多只有当前最新揭晓的条目处于激活态，到达 endActiveFrame 后全部平滑回落常态。
 */
export const resolveRelayState = <T extends RelayItem>(
  frame: number,
  fps: number,
  items: readonly T[],
  options: RelayOptions = {},
): RelayItemState[] => {
  const enterDurationFrames = options.enterDurationFrames ?? 12;
  const activeFadeFrames = options.activeFadeFrames ?? 8;
  const endActiveFrame = options.endActiveFrame;

  if (!Number.isFinite(enterDurationFrames) || enterDurationFrames <= 0) {
    throw new Error('RelayReveal 需要正数 enterDurationFrames');
  }
  if (!Number.isFinite(activeFadeFrames) || activeFadeFrames <= 0) {
    throw new Error('RelayReveal 需要正数 activeFadeFrames');
  }

  for (let i = 0; i < items.length; i++) {
    const f = items[i].revealFrame;
    if (!Number.isFinite(f)) {
      throw new Error(`RelayReveal 第 ${i} 项缺少有效的 revealFrame`);
    }
    if (i > 0 && f < items[i - 1].revealFrame) {
      throw new Error('RelayReveal 的 revealFrame 须按非递减顺序排列');
    }
  }

  let activeIndex = -1;
  for (let i = 0; i < items.length; i++) {
    if (frame >= items[i].revealFrame) {
      activeIndex = i;
    }
  }
  if (endActiveFrame !== undefined && frame >= endActiveFrame) {
    activeIndex = -1;
  }

  return items.map((item, index) => {
    const visible = frame >= item.revealFrame;
    const enterProgress = visible
      ? springProgress(
          frame,
          fps,
          {startFrame: item.revealFrame, durationFrames: enterDurationFrames},
          {damping: 20, stiffness: 160, mass: 0.9},
        )
      : 0;

    const nextStopFrame =
      index + 1 < items.length
        ? endActiveFrame !== undefined
          ? Math.min(items[index + 1].revealFrame, endActiveFrame)
          : items[index + 1].revealFrame
        : endActiveFrame;

    let activeProgress = 0;
    if (visible) {
      const fadeIn = progress(frame, item.revealFrame, Math.min(activeFadeFrames, enterDurationFrames));
      if (nextStopFrame === undefined || frame < nextStopFrame) {
        activeProgress = fadeIn;
      } else {
        const fadeOut = 1 - progress(frame, nextStopFrame, activeFadeFrames);
        activeProgress = Math.min(fadeIn, fadeOut);
      }
    }

    return {
      index,
      visible,
      active: index === activeIndex,
      enterProgress,
      activeProgress,
    };
  });
};

export type RelayRevealProps<T extends RelayItem> = RelayOptions & {
  /** 可选显式帧号（用于自定义局部帧场景）；省略时自动读取 useCurrentFrame() */
  frame?: number;
  items: readonly T[];
  children: (item: T, state: RelayItemState) => ReactNode;
  style?: CSSProperties;
};

/** 并列条目按真实帧点逐项显形，且仅当前念到的条目处于高亮接力态。 */
export const RelayReveal = <T extends RelayItem>({
  frame: explicitFrame,
  items,
  enterDurationFrames = 12,
  activeFadeFrames = 8,
  endActiveFrame,
  children,
  style,
}: RelayRevealProps<T>) => {
  const currentFrame = useCurrentFrame();
  const frame = explicitFrame ?? currentFrame;
  const {fps} = useVideoConfig();
  const states = resolveRelayState(frame, fps, items, {
    enterDurationFrames,
    activeFadeFrames,
    endActiveFrame,
  });

  return <div style={style}>{items.map((item, i) => children(item, states[i]))}</div>;
};

export type CursorStop = Point & {
  frame: number;
  spotlightRadius?: number;
};

export type CursorPose = Point & {
  spotlightRadius: number;
  spotlightOpacity: number;
};

/** 根据站点数组确定性计算当前帧的引导光标位置与探照灯参数。 */
export const resolveCursorPose = (
  frame: number,
  fps: number,
  stops: readonly CursorStop[],
  options: {moveDurationFrames?: number; defaultSpotlightRadius?: number} = {},
): CursorPose => {
  if (stops.length === 0) {
    throw new Error('GuideCursor 至少需要一个站点');
  }
  const moveDurationFrames = options.moveDurationFrames ?? 12;
  const defaultRadius = options.defaultSpotlightRadius ?? 116;

  if (!Number.isFinite(moveDurationFrames) || moveDurationFrames <= 0) {
    throw new Error('GuideCursor 需要正数 moveDurationFrames');
  }

  for (let i = 0; i < stops.length; i++) {
    const s = stops[i];
    if (![s.frame, s.x, s.y].every(Number.isFinite)) {
      throw new Error(`GuideCursor 第 ${i} 个站点包含无效坐标或帧号`);
    }
    if (i > 0 && s.frame < stops[i - 1].frame) {
      throw new Error('GuideCursor 站点 frame 须按非递减顺序排列');
    }
  }

  if (stops.length === 1 || frame <= stops[0].frame) {
    const first = stops[0];
    return {
      x: first.x,
      y: first.y,
      spotlightRadius: first.spotlightRadius ?? defaultRadius,
      spotlightOpacity: 1,
    };
  }

  let currentIndex = 0;
  for (let i = 1; i < stops.length; i++) {
    if (frame >= stops[i].frame) {
      currentIndex = i;
    } else {
      break;
    }
  }

  if (currentIndex === 0) {
    const first = stops[0];
    return {
      x: first.x,
      y: first.y,
      spotlightRadius: first.spotlightRadius ?? defaultRadius,
      spotlightOpacity: 1,
    };
  }

  const from = stops[currentIndex - 1];
  const to = stops[currentIndex];
  const span = Math.max(1, to.frame - from.frame);
  const duration = Math.min(moveDurationFrames, span);
  const moveP = springProgress(
    frame,
    fps,
    {startFrame: to.frame, durationFrames: duration},
    {damping: 22, stiffness: 170, mass: 0.85},
  );

  const fromR = from.spotlightRadius ?? defaultRadius;
  const toR = to.spotlightRadius ?? defaultRadius;

  return {
    x: from.x + (to.x - from.x) * moveP,
    y: from.y + (to.y - from.y) * moveP,
    spotlightRadius: fromR + (toR - fromR) * moveP,
    // 移动途中点阵略收敛，停靠后完全点亮
    spotlightOpacity: 0.45 + 0.55 * moveP,
  };
};

export type GuideCursorProps = {
  /** 可选显式帧号（用于自定义局部帧场景）；省略时自动读取 useCurrentFrame() */
  frame?: number;
  stops: readonly CursorStop[];
  accentColor: string;
  spotlightColor?: string;
  strokeColor?: string;
  moveDurationFrames?: number;
  defaultSpotlightRadius?: number;
  dotSpacing?: number;
  dotRadius?: number;
  maxDotOpacity?: number;
  size?: number;
  canvasWidth?: number;
  canvasHeight?: number;
  visibleRange?: {startFrame: number; endFrame?: number; fadeFrames?: number};
  showSpotlight?: boolean;
};

/**
 * 画面内置引导光标 + 局部点阵探照灯。
 * 随真实站点帧点平滑滑行，在当前焦点附近局部显露细腻点阵网格。
 */
export const GuideCursor = ({
  frame: explicitFrame,
  stops,
  accentColor,
  spotlightColor,
  strokeColor = '#ffffff',
  moveDurationFrames = 12,
  defaultSpotlightRadius = 116,
  dotSpacing = 18,
  dotRadius = 2.1,
  maxDotOpacity = 0.52,
  size = 34,
  canvasWidth = 1920,
  canvasHeight = 1080,
  visibleRange,
  showSpotlight = true,
}: GuideCursorProps) => {
  const currentFrame = useCurrentFrame();
  const frame = explicitFrame ?? currentFrame;
  const {fps} = useVideoConfig();

  let visibility = 1;
  if (visibleRange) {
    const fadeFrames = visibleRange.fadeFrames ?? 6;
    if (frame < visibleRange.startFrame) {
      return null;
    }
    visibility *= progress(frame, visibleRange.startFrame, fadeFrames);
    if (visibleRange.endFrame !== undefined) {
      if (frame >= visibleRange.endFrame) {
        return null;
      }
      if (frame > visibleRange.endFrame - fadeFrames) {
        visibility *= 1 - progress(frame, visibleRange.endFrame - fadeFrames, fadeFrames);
      }
    }
  }

  const pose = resolveCursorPose(frame, fps, stops, {
    moveDurationFrames,
    defaultSpotlightRadius,
  });

  const dotColor = spotlightColor ?? accentColor;
  const radius = Math.max(0, pose.spotlightRadius);
  const dots: Array<{cx: number; cy: number; opacity: number}> = [];

  if (showSpotlight && radius > 0 && dotSpacing > 0) {
    const minX = Math.max(0, Math.floor((pose.x - radius) / dotSpacing) * dotSpacing);
    const maxX = Math.min(canvasWidth, Math.ceil((pose.x + radius) / dotSpacing) * dotSpacing);
    const minY = Math.max(0, Math.floor((pose.y - radius) / dotSpacing) * dotSpacing);
    const maxY = Math.min(canvasHeight, Math.ceil((pose.y + radius) / dotSpacing) * dotSpacing);

    for (let gx = minX; gx <= maxX; gx += dotSpacing) {
      for (let gy = minY; gy <= maxY; gy += dotSpacing) {
        const dist = Math.hypot(gx - pose.x, gy - pose.y);
        if (dist <= radius) {
          const falloff = Math.pow(1 - dist / radius, 1.55);
          const op = falloff * maxDotOpacity * pose.spotlightOpacity * visibility;
          if (op > 0.015) {
            dots.push({cx: gx, cy: gy, opacity: op});
          }
        }
      }
    }
  }

  const pointerScale = size / 32;

  return (
    <svg
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {dots.length > 0 ? (
        <g>
          {dots.map((d) => (
            <circle
              key={`${d.cx}-${d.cy}`}
              cx={d.cx}
              cy={d.cy}
              r={dotRadius}
              fill={dotColor}
              opacity={d.opacity}
            />
          ))}
        </g>
      ) : null}
      <g
        opacity={visibility}
        transform={`translate(${pose.x} ${pose.y}) scale(${pointerScale})`}
        style={{filter: 'drop-shadow(0 6px 12px rgba(15, 23, 42, 0.22))'}}
      >
        <path
          d="M 1 1 L 24 12.5 L 13.8 15.6 L 9.8 26.2 Z"
          fill={accentColor}
          stroke={strokeColor}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

export type StepChainItem = RelayItem & {
  label: string;
  badge?: string;
  icon?: ReactNode;
};

export type StepChainPalette = {
  nodeBg?: string;
  nodeBorder?: string;
  nodeText?: string;
  labelText?: string;
  badgeBg?: string;
  badgeText?: string;
  connectorColor?: string;
  wrapBg?: string;
  wrapLabelText?: string;
};

export type StepChainLayoutOptions = {
  originX: number;
  originY: number;
  nodeWidth?: number;
  nodeHeight?: number;
  gap?: number;
};

/** 计算横向步骤链中每个节点在画布中的中心坐标，方便与 GuideCursor 精准对齐。 */
export const getStepNodeCenters = (count: number, layout: StepChainLayoutOptions): Point[] => {
  if (!Number.isInteger(count) || count <= 0) {
    throw new Error('getStepNodeCenters 需要正整数节点数量');
  }
  const nodeWidth = layout.nodeWidth ?? 138;
  const gap = layout.gap ?? 56;
  const totalWidth = count * nodeWidth + (count - 1) * gap;
  const startX = layout.originX - totalWidth / 2 + nodeWidth / 2;

  return Array.from({length: count}, (_, i) => ({
    x: startX + i * (nodeWidth + gap),
    y: layout.originY,
  }));
};

export type StepChainWithWrapProps = {
  /** 可选显式帧号（用于自定义局部帧场景）；省略时自动读取 useCurrentFrame() */
  frame?: number;
  steps: readonly StepChainItem[];
  accentColor: string;
  wrapFrame?: number;
  wrapLabel?: string;
  palette?: StepChainPalette;
  nodeWidth?: number;
  nodeHeight?: number;
  gap?: number;
  enterDurationFrames?: number;
  connectorDurationFrames?: number;
  wrapDurationFrames?: number;
  style?: CSSProperties;
};

const defaultStepPalette: Required<StepChainPalette> = {
  nodeBg: '#1c2026',
  nodeBorder: 'rgba(148, 163, 184, 0.28)',
  nodeText: '#f8fafc',
  labelText: '#1e293b',
  badgeBg: '#111827',
  badgeText: '#ffffff',
  connectorColor: 'rgba(100, 116, 139, 0.45)',
  wrapBg: 'rgba(255, 255, 255, 0.42)',
  wrapLabelText: '#ffffff',
};

/**
 * 流程拆解 -> 整体收束组件：
 * 1) 节点按 revealFrame 依次弹入并仅高亮当前步；
 * 2) 当前步到位后向右绘制引路连线预告下一步；
 * 3) 到达 wrapFrame 后自动熄灭单节点高亮，展开统一强调色外框与顶部收束标签。
 */
export const StepChainWithWrap = ({
  frame: explicitFrame,
  steps,
  accentColor,
  wrapFrame,
  wrapLabel,
  palette,
  nodeWidth = 138,
  nodeHeight = 128,
  gap = 56,
  enterDurationFrames = 12,
  connectorDurationFrames = 10,
  wrapDurationFrames = 16,
  style,
}: StepChainWithWrapProps) => {
  const currentFrame = useCurrentFrame();
  const frame = explicitFrame ?? currentFrame;
  const {fps} = useVideoConfig();
  const colors = {...defaultStepPalette, ...palette};

  const states = resolveRelayState(frame, fps, steps, {
    enterDurationFrames,
    activeFadeFrames: 8,
    endActiveFrame: wrapFrame,
  });

  const wrapProgress =
    wrapFrame !== undefined && frame >= wrapFrame
      ? springProgress(
          frame,
          fps,
          {startFrame: wrapFrame, durationFrames: wrapDurationFrames},
          {damping: 20, stiffness: 150, mass: 0.9},
        )
      : 0;

  const totalWidth = steps.length * nodeWidth + Math.max(0, steps.length - 1) * gap;
  const padX = 46;
  const padTop = 36;
  const padBottom = 30;
  const labelHeight = 46;
  const rowHeight = nodeHeight + labelHeight;

  return (
    <div
      style={{
        position: 'relative',
        width: totalWidth + padX * 2,
        padding: `${padTop}px ${padX}px ${padBottom}px`,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {/* 总结收束外框与顶部胶囊 */}
      {wrapFrame !== undefined ? (
        <>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 28,
              border: `2.5px solid ${accentColor}`,
              background: colors.wrapBg,
              boxShadow: `0 18px 46px ${accentColor}1f`,
              opacity: wrapProgress,
              transform: `scale(${0.96 + 0.04 * wrapProgress})`,
              pointerEvents: 'none',
            }}
          />
          {wrapLabel ? (
            <div
              style={{
                position: 'absolute',
                top: -22,
                left: '50%',
                transform: `translateX(-50%) translateY(${(1 - wrapProgress) * 10}px) scale(${0.9 + 0.1 * wrapProgress})`,
                opacity: wrapProgress,
                background: accentColor,
                color: colors.wrapLabelText,
                fontSize: 22,
                fontWeight: 780,
                letterSpacing: 0.6,
                padding: '8px 26px',
                borderRadius: 999,
                boxShadow: `0 8px 22px ${accentColor}44`,
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
              }}
            >
              {wrapLabel}
            </div>
          ) : null}
        </>
      ) : null}

      {/* 引路连线层 */}
      <svg
        width={totalWidth}
        height={rowHeight}
        style={{
          position: 'absolute',
          left: padX,
          top: padTop,
          overflow: 'visible',
          pointerEvents: 'none',
        }}
      >
        {steps.slice(0, -1).map((step, i) => {
          const nextStep = steps[i + 1];
          const lineStart = Math.max(
            step.revealFrame + Math.round(enterDurationFrames * 0.35),
            nextStep.revealFrame - Math.round(connectorDurationFrames * 0.7),
          );
          const lineP = frame < lineStart ? 0 : progress(frame, lineStart, connectorDurationFrames);
          if (lineP <= 0) {
            return null;
          }
          const x1 = i * (nodeWidth + gap) + nodeWidth;
          const x2 = x1 + gap;
          const y = nodeHeight / 2;
          const highlightLine = Math.max(states[i + 1].activeProgress, wrapProgress);

          return (
            <g key={`conn-${step.id}`}>
              <line
                x1={x1}
                y1={y}
                x2={x1 + (x2 - x1) * lineP}
                y2={y}
                stroke={highlightLine > 0.25 ? accentColor : colors.connectorColor}
                strokeOpacity={highlightLine > 0.25 ? 0.55 + 0.45 * highlightLine : 0.72}
                strokeWidth={highlightLine > 0.25 ? 3 : 2.5}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>

      {/* 节点列 */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-start',
          gap,
        }}
      >
        {steps.map((step, i) => {
          const st = states[i];
          const activeGlow = st.activeProgress;
          const focusMix = Math.max(activeGlow, wrapProgress);
          const scale = (0.88 + 0.12 * st.enterProgress) * (1 + 0.04 * activeGlow);
          const translateY = (1 - st.enterProgress) * 14 - activeGlow * 4;
          const badgeText = step.badge ?? String(i + 1);
          const nodeOpacity = st.enterProgress * (0.56 + 0.44 * focusMix);

          return (
            <div
              key={step.id}
              style={{
                width: nodeWidth,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                opacity: nodeOpacity,
                visibility: st.visible ? 'visible' : 'hidden',
                transform: `translateY(${translateY}px) scale(${scale})`,
              }}
            >
              <div
                style={{
                  width: nodeWidth,
                  height: nodeHeight,
                  borderRadius: 24,
                  background:
                    activeGlow > 0.05
                      ? `linear-gradient(180deg, ${accentColor}26 0%, ${colors.nodeBg} 100%)`
                      : colors.nodeBg,
                  border: `${activeGlow > 0.05 ? 3 : 2}px solid ${focusMix > 0.05 ? accentColor : colors.nodeBorder}`,
                  boxShadow:
                    activeGlow > 0.05
                      ? `0 0 ${Math.round(34 * activeGlow)}px ${accentColor}66, 0 14px 28px rgba(15, 23, 42, 0.24)`
                      : '0 10px 24px rgba(15, 23, 42, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxSizing: 'border-box',
                }}
              >
                {step.icon ?? (
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 999,
                      background: focusMix > 0.05 ? accentColor : 'rgba(148, 163, 184, 0.22)',
                      color: focusMix > 0.05 ? colors.badgeText : accentColor,
                      border: focusMix > 0.05 ? 'none' : `2px solid ${accentColor}66`,
                      boxShadow: activeGlow > 0.05 ? `0 0 ${Math.round(18 * activeGlow)}px ${accentColor}88` : 'none',
                      fontSize: 24,
                      fontWeight: 820,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {badgeText}
                  </div>
                )}
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 24,
                  fontWeight: activeGlow > 0.05 ? 840 : 720,
                  color: colors.labelText,
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                }}
              >
                {step.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
