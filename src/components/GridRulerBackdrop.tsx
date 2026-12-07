import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';

export type GridRulerTone = 'dark' | 'light';
export type GridRulerMode = 'ambient-scroll' | 'static';

export interface GridRulerBackdropProps {
  /** 当前幕语义光晕色与左侧扫描高亮色（支持标准 #RRGGBB 或 #RGB） */
  accent?: string;
  /** 明暗主题：默认深墨暗室，可选浅色工程纸面 */
  tone?: GridRulerTone;
  /** 左侧标尺动效模式：默认极慢速无缝卷动 + 扫描微亮 */
  rulerMode?: GridRulerMode;
  /** 标尺与水平网格同步卷动速度（px/s），默认 14 */
  scrollSpeed?: number;
  /** 单次扫描光梭从上到下周期（秒），默认 11 */
  scanCycleSeconds?: number;
  /** 标尺刻度间距（px，默认 64；水平细网格自动按半格对齐） */
  rulerStepPx?: number;
  /** 行号步进（默认 10，即 010、020、030...） */
  lineStep?: number;
  /** 起始行号偏移（默认 10） */
  startLine?: number;
  /** 可选自定义底色覆盖 */
  backgroundOverride?: string;
  /** 顶部安全留白（px，默认 40） */
  rulerTop?: number;
  /** 底部安全留白（px，默认 124，避开字幕区） */
  rulerBottom?: number;
  /** 是否显示顶部语义氛围光晕，默认 true */
  showTopGlow?: boolean;
}

const MONO_FONT =
  '"JetBrains Mono", "SF Mono", "Fira Code", Menlo, Monaco, Consolas, monospace';

const hexToRgb = (hex: string): [number, number, number] => {
  const clean = hex.trim().replace(/^#/, '');
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16) || 76,
      parseInt(clean[1] + clean[1], 16) || 154,
      parseInt(clean[2] + clean[2], 16) || 255,
    ];
  }
  if (clean.length >= 6) {
    return [
      parseInt(clean.slice(0, 2), 16) || 76,
      parseInt(clean.slice(2, 4), 16) || 154,
      parseInt(clean.slice(4, 6), 16) || 255,
    ];
  }
  return [76, 154, 255];
};

const rgba = (rgb: [number, number, number], alpha: number): string =>
  `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(4)})`;

const mixRgb = (
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] => {
  const k = Math.max(0, Math.min(1, t));
  return [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k),
  ];
};

/**
 * 通用视频网格标尺背景组件（纯方案 A，按帧确定性求值）。
 *
 * 提取自 26-git-github 的暗室底板骨架，作为后续新视频默认统一底板：
 * - 左侧行号标尺与水平坐标网格以 14 px/s 极慢速无缝同步卷动
 * - 扫描光梭随当前幕语义色 accent 柔和点亮经过的刻度与短线
 * - 默认深墨暗室（tone="dark"），按主题需要可切换浅色工程纸面（tone="light"）
 */
export const GridRulerBackdrop: React.FC<GridRulerBackdropProps> = ({
  accent = '#4C9AFF',
  tone = 'dark',
  rulerMode = 'ambient-scroll',
  scrollSpeed = 14,
  scanCycleSeconds = 11,
  rulerStepPx = 64,
  lineStep = 10,
  startLine = 10,
  backgroundOverride,
  rulerTop = 40,
  rulerBottom = 124,
  showTopGlow = true,
}) => {
  const frame = useCurrentFrame();
  const {fps, height} = useVideoConfig();

  const sec = frame / Math.max(1, fps);
  const isDark = tone === 'dark';
  const accentRgb = hexToRgb(accent);

  const isAnimated = rulerMode === 'ambient-scroll';
  const stepPx = Math.max(32, rulerStepPx);
  const halfGridPx = stepPx / 2;

  // 水平网格与左侧刻度同速匀速向上卷动，避免视觉割裂
  const totalScrollPx = isAnimated ? sec * scrollSpeed : 0;
  const baseIndex = Math.floor(totalScrollPx / stepPx);
  const subOffsetPx = totalScrollPx - baseIndex * stepPx;

  const trackHeight = Math.max(240, height - rulerTop - rulerBottom);
  const visibleCount = Math.ceil(trackHeight / stepPx) + 2;

  // 柔和下行扫描光梭（上下各预留一段缓冲，避免边界生硬跳变）
  const scanTravelSpan = trackHeight + 160;
  const scanPhase = isAnimated
    ? (sec % Math.max(2, scanCycleSeconds)) / Math.max(2, scanCycleSeconds)
    : 0.28;
  const scanY = -80 + scanPhase * scanTravelSpan;
  const scanSigma = 74;

  // 顶部光晕极缓呼吸（周期 10 秒）
  const glowPulse = isAnimated ? 1 + 0.045 * Math.sin((sec * Math.PI * 2) / 10) : 1;

  const palette = isDark
    ? {
        bg:
          backgroundOverride ??
          'radial-gradient(1200px 700px at 50% 24%, #162030 0%, #0E1218 70%)',
        gridMajorH: 'rgba(148, 163, 184, 0.045)',
        gridMinorH: 'rgba(148, 163, 184, 0.022)',
        gridV: 'rgba(148, 163, 184, 0.026)',
        railLine: 'rgba(148, 163, 184, 0.08)',
        baseInkRgb: [148, 163, 184] as [number, number, number],
        baseInkAlpha: 0.17,
        peakInkAlpha: 0.68,
        tickBaseAlpha: 0.16,
        tickPeakAlpha: 0.72,
        topGlowAlpha: 0.16,
      }
    : {
        bg:
          backgroundOverride ??
          'radial-gradient(1200px 720px at 50% 22%, #FFFFFF 0%, #F3F6FA 74%)',
        gridMajorH: 'rgba(15, 23, 42, 0.062)',
        gridMinorH: 'rgba(15, 23, 42, 0.030)',
        gridV: 'rgba(15, 23, 42, 0.036)',
        railLine: 'rgba(15, 23, 42, 0.10)',
        baseInkRgb: [71, 85, 105] as [number, number, number],
        baseInkAlpha: 0.24,
        peakInkAlpha: 0.78,
        tickBaseAlpha: 0.20,
        tickPeakAlpha: 0.76,
        topGlowAlpha: 0.13,
      };

  const gridYOffset = -(totalScrollPx % stepPx);
  const railMask =
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 10%, rgba(0,0,0,1) 88%, transparent 100%)';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: palette.bg,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* 主／次水平检阅标尺线 + 垂直网格，与左侧行号完全对齐并同速卷动 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: [
            `linear-gradient(${palette.gridMajorH} 1px, transparent 1px)`,
            `linear-gradient(${palette.gridMinorH} 1px, transparent 1px)`,
            `linear-gradient(90deg, ${palette.gridV} 1px, transparent 1px)`,
          ].join(', '),
          backgroundSize: `100% ${stepPx}px, 100% ${halfGridPx}px, 96px 100%`,
          backgroundPosition: `0px ${rulerTop + gridYOffset}px, 0px ${rulerTop + gridYOffset}px, 0px 0px`,
        }}
      />

      {/* 左侧动态数字标尺轨道 */}
      <div
        style={{
          position: 'absolute',
          left: 14,
          top: rulerTop,
          height: trackHeight,
          width: 68,
          overflow: 'hidden',
          userSelect: 'none',
          WebkitMaskImage: railMask,
          maskImage: railMask,
        }}
      >
        {/* 极细右侧基准竖线 */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 4,
            width: 1,
            background: palette.railLine,
          }}
        />

        {/* 沿基准竖线滑过的克制扫描光梭 */}
        {isAnimated ? (
          <div
            style={{
              position: 'absolute',
              right: 3,
              top: 0,
              width: 3,
              height: 112,
              borderRadius: 999,
              transform: `translate3d(0, ${(scanY - 56).toFixed(2)}px, 0)`,
              background: `linear-gradient(to bottom, transparent 0%, ${rgba(accentRgb, isDark ? 0.58 : 0.48)} 50%, transparent 100%)`,
              filter: isDark ? `drop-shadow(0 0 6px ${rgba(accentRgb, 0.45)})` : 'none',
            }}
          />
        ) : null}

        {/* 匀速滚动且与主水平网格对齐的行号刻度 */}
        {Array.from({length: visibleCount + 1}, (_, idx) => {
          const k = idx - 1;
          const lineIndex = baseIndex + k;
          const y = k * stepPx - subOffsetPx;
          const dist = y - scanY;
          const glow = isAnimated
            ? Math.exp(-(dist * dist) / (2 * scanSigma * scanSigma))
            : 0;

          const numberValue = Math.max(0, startLine + lineIndex * lineStep);
          const label = String(numberValue).padStart(3, '0');

          const inkRgb = mixRgb(palette.baseInkRgb, accentRgb, glow * 0.92);
          const inkAlpha =
            palette.baseInkAlpha + (palette.peakInkAlpha - palette.baseInkAlpha) * glow;
          const tickAlpha =
            palette.tickBaseAlpha + (palette.tickPeakAlpha - palette.tickBaseAlpha) * glow;
          const tickWidth = 6 + glow * 7;

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: 0,
                right: 4,
                top: 0,
                height: 20,
                transform: `translate3d(0, ${(y - 10).toFixed(2)}px, 0)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 7,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 13,
                  fontWeight: glow > 0.45 ? 600 : 400,
                  letterSpacing: '0.04em',
                  color: rgba(inkRgb, inkAlpha),
                  textShadow:
                    isDark && glow > 0.25
                      ? `0 0 10px ${rgba(accentRgb, glow * 0.36)}`
                      : 'none',
                }}
              >
                {label}
              </span>
              <span
                style={{
                  display: 'block',
                  width: `${tickWidth.toFixed(1)}px`,
                  height: glow > 0.4 ? 1.5 : 1,
                  borderRadius: 999,
                  background: rgba(inkRgb, tickAlpha),
                }}
              />
            </div>
          );
        })}
      </div>

      {/* 顶部语义微光氛围带 */}
      {showTopGlow ? (
        <div
          style={{
            position: 'absolute',
            top: -124,
            left: '18%',
            right: '18%',
            height: 248,
            transform: `scale(${glowPulse.toFixed(4)})`,
            background: `radial-gradient(ellipse at center, ${rgba(accentRgb, palette.topGlowAlpha)} 0%, transparent 72%)`,
          }}
        />
      ) : null}
    </div>
  );
};
