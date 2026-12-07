import React from 'react';
import {useCurrentFrame} from 'remotion';

export interface ChapterTrackItem {
  /** 章节编号，如 '01'、'02' */
  num: string;
  /** 精简章节短名（2--5 字） */
  label: string;
}

export interface ShrinkChapterDeckBridgeProps {
  /** 可选显式帧号；省略时自动读取 useCurrentFrame() */
  frame?: number;
  /** 缩屏开始帧 */
  startFrame: number;
  /** 缩屏到位帧 */
  holdInFrame: number;
  /** 旧卡左滑出、新卡右滑入开始帧 */
  swapStartFrame: number;
  /** 双卡接棒完成帧 */
  swapEndFrame: number;
  /** 开始放大恢复全屏帧 */
  holdOutFrame: number;
  /** 完全铺满全屏帧 */
  endFrame: number;
  /** 全片章节轨道定义 */
  chapters: readonly ChapterTrackItem[];
  /** 退出章节在 chapters 中的索引（0-based） */
  fromIndex: number;
  /** 进入章节在 chapters 中的索引（0-based） */
  toIndex: number;
  /** 退出章节的副题标签 */
  fromSubtitle: string;
  /** 进入章节的副题标签 */
  toSubtitle: string;
  /** 右侧可选系列／主题微标注 */
  seriesLabel?: string;
  /** 退出章节语义主色 */
  accentFrom: string;
  /** 进入章节语义主色 */
  accentTo: string;
  /** 缩屏暗幕底色（默认 '#070A0F'） */
  backdropColor?: string;
  /** 缩屏后视口缩放比例（默认 0.72） */
  shrinkScale?: number;
  /** 缩屏后视口上移像素（默认 114，与底部进度条和口播字幕区零重叠） */
  shrinkTranslateY?: number;
  /** 进度条顶部坐标（默认 836，避开底部 952..1052 字幕安全区） */
  barTop?: number;
  /** 旧场景节点 */
  fromScene: React.ReactNode;
  /** 新场景节点（建议与旧场景采用不同明暗或空间构图，强化换景感） */
  toScene: React.ReactNode;
}

const SANS =
  '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "SF Pro Display", -apple-system, sans-serif';
const MONO =
  '"JetBrains Mono", "SF Mono", "Fira Code", Menlo, Monaco, Consolas, monospace';

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const easeOutCubic = (t: number): number => {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
};

const easeInOutCubic = (t: number): number => {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

/** 确定性计算跨章缩屏与双卡横移接棒状态（便于单测与外部同步） */
export const evalShrinkBridge = (
  frame: number,
  window: {
    startFrame: number;
    holdInFrame: number;
    swapStartFrame: number;
    swapEndFrame: number;
    holdOutFrame: number;
    endFrame: number;
  },
): {inBridge: boolean; shrink: number; slideT: number} => {
  const {startFrame, holdInFrame, swapStartFrame, swapEndFrame, holdOutFrame, endFrame} = window;
  const inBridge = frame >= startFrame && frame < endFrame;

  let shrink = 0;
  if (inBridge) {
    if (frame < holdInFrame) {
      shrink = easeInOutCubic((frame - startFrame) / Math.max(1, holdInFrame - startFrame));
    } else if (frame <= holdOutFrame) {
      shrink = 1;
    } else {
      shrink = 1 - easeInOutCubic((frame - holdOutFrame) / Math.max(1, endFrame - holdOutFrame));
    }
  }

  const slideT =
    frame < swapStartFrame
      ? 0
      : frame >= swapEndFrame
        ? 1
        : easeInOutCubic((frame - swapStartFrame) / Math.max(1, swapEndFrame - swapStartFrame));

  return {inBridge, shrink, slideT};
};

/**
 * 跨章缩屏双卡接棒 + 底部全片章节进度条桥（按帧确定性求值）。
 *
 * 用于替代正片顶部常驻章节胶囊：
 * - 跨大章时将整块舞台微缩上抬为圆角视口，底部浮出约 1.5s 全片章节进度条
 * - 游标滑入新章时，旧场景卡向左滑出、不同明暗或构图的新场景卡从右侧滑入接棒
 * - 新场景重新铺满全屏，进度条彻底收起，与底部口播字幕安全区零重叠
 */
export const ShrinkChapterDeckBridge: React.FC<ShrinkChapterDeckBridgeProps> = ({
  frame: explicitFrame,
  startFrame,
  holdInFrame,
  swapStartFrame,
  swapEndFrame,
  holdOutFrame,
  endFrame,
  chapters,
  fromIndex,
  toIndex,
  fromSubtitle,
  toSubtitle,
  seriesLabel,
  accentFrom,
  accentTo,
  backdropColor = '#070A0F',
  shrinkScale = 0.72,
  shrinkTranslateY = 114,
  barTop = 836,
  fromScene,
  toScene,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = explicitFrame ?? currentFrame;

  const {shrink, slideT} = evalShrinkBridge(frame, {
    startFrame,
    holdInFrame,
    swapStartFrame,
    swapEndFrame,
    holdOutFrame,
    endFrame,
  });

  const scale = 1 - shrink * (1 - shrinkScale);
  const translateY = -shrink * shrinkTranslateY;
  const radius = shrink * 24;

  const activeAccent = slideT > 0.45 ? accentTo : accentFrom;
  const barOpacity = clamp01((shrink - 0.1) / 0.65);
  const barTranslateY = (1 - barOpacity) * 24;

  const totalCount = String(chapters.length).padStart(2, '0');
  const fromNum = chapters[fromIndex]?.num ?? String(fromIndex + 1).padStart(2, '0');
  const toNum = chapters[toIndex]?.num ?? String(toIndex + 1).padStart(2, '0');
  const slideOffsetPx = 1520;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: backdropColor,
        overflow: 'hidden',
      }}
    >
      {shrink > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(960px 440px at 50% 82%, ${activeAccent}22 0%, transparent 72%)`,
            opacity: shrink,
            pointerEvents: 'none',
          }}
        />
      )}

      {slideT < 0.999 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '50% 50%',
            transform: `translate3d(${(-slideT * slideOffsetPx).toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${(
              scale * (1 - slideT * 0.05)
            ).toFixed(4)})`,
            borderRadius: radius,
            overflow: 'hidden',
            opacity: 1 - slideT * 0.28,
            boxShadow:
              shrink > 0.02
                ? `0 28px 86px rgba(0,0,0,0.72), 0 0 0 2px ${accentFrom}88`
                : 'none',
            willChange: 'transform',
          }}
        >
          {fromScene}
        </div>
      )}

      {slideT > 0.001 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '50% 50%',
            transform: `translate3d(${((1 - slideT) * slideOffsetPx).toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${(
              scale * (0.95 + slideT * 0.05)
            ).toFixed(4)})`,
            borderRadius: radius,
            overflow: 'hidden',
            boxShadow:
              shrink > 0.02
                ? `0 28px 86px rgba(0,0,0,0.72), 0 0 0 2.5px ${accentTo}CC`
                : 'none',
            willChange: 'transform',
          }}
        >
          {toScene}
        </div>
      )}

      {barOpacity > 0.01 && chapters.length > 0 && (
        <div
          style={{
            position: 'absolute',
            left: 140,
            right: 140,
            top: barTop,
            height: 92,
            opacity: barOpacity,
            transform: `translate3d(0, ${barTranslateY.toFixed(2)}px, 0)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 12,
            pointerEvents: 'none',
            zIndex: 70,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 4px',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: activeAccent,
                  padding: '3px 10px',
                  borderRadius: 6,
                  background: `${activeAccent}22`,
                  border: `1px solid ${activeAccent}77`,
                }}
              >
                {`CHAPTER ${slideT > 0.45 ? toNum : fromNum} / ${totalCount}`}
              </span>
              <span
                style={{
                  fontFamily: SANS,
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#F8FAFC',
                }}
              >
                {slideT > 0.45 ? toSubtitle : fromSubtitle}
              </span>
            </div>
            {seriesLabel ? (
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 14,
                  color: '#94A3B8',
                  letterSpacing: '0.08em',
                }}
              >
                {seriesLabel}
              </span>
            ) : null}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${chapters.length}, 1fr)`,
              gap: 12,
            }}
          >
            {chapters.map((ch, idx) => {
              const isPast = idx < fromIndex || (idx === fromIndex && slideT > 0.35);
              const isCurrent = idx === (slideT > 0.45 ? toIndex : fromIndex);
              const barColor =
                idx === toIndex && slideT > 0.3
                  ? accentTo
                  : idx <= fromIndex
                    ? accentFrom
                    : 'rgba(148,163,184,0.22)';
              const fillRatio =
                idx <= fromIndex
                  ? 1
                  : idx === toIndex && slideT > 0.08
                    ? easeOutCubic((slideT - 0.08) / 0.92)
                    : 0;

              return (
                <div key={ch.num} style={{display: 'flex', flexDirection: 'column', gap: 7}}>
                  <div
                    style={{
                      height: 6,
                      borderRadius: 99,
                      background: 'rgba(148,163,184,0.16)',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    {fillRatio > 0 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: `${(fillRatio * 100).toFixed(1)}%`,
                          borderRadius: 99,
                          background: barColor,
                          boxShadow: isCurrent ? `0 0 14px ${barColor}` : 'none',
                        }}
                      />
                    )}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      opacity: isCurrent ? 1 : isPast ? 0.72 : 0.34,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 13,
                        fontWeight: 700,
                        color: isCurrent ? barColor : '#94A3B8',
                      }}
                    >
                      {ch.num}
                    </span>
                    <span
                      style={{
                        fontFamily: SANS,
                        fontSize: 15,
                        fontWeight: isCurrent ? 700 : 500,
                        color: isCurrent ? '#F8FAFC' : '#94A3B8',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {ch.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
