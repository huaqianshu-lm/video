import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

export interface MagnifyingLoupeProps {
  /** 可选显式帧号；省略时自动读取 useCurrentFrame() */
  frame?: number;
  /** 放大镜弹出起始帧 */
  inFrame: number;
  /** 放大镜收起起始帧 */
  outFrame: number;
  /** 放大镜镜体中心 X（画布坐标系） */
  cx: number;
  /** 放大镜镜体中心 Y（画布坐标系） */
  cy: number;
  /** 被放大的原目标锚点 X（绘制虚线光学引导线与脉冲瞄准圈） */
  anchorX: number;
  /** 被放大的原目标锚点 Y */
  anchorY: number;
  /** 镜体直径（px，默认 360） */
  diameter?: number;
  /** 右上角倍率角标（默认 '7×'） */
  badge?: string;
  /** 语义强调色（描边、十字准星与角标色，默认 '#F43F5E'） */
  accent?: string;
  /** 是否显示显微细网格底纹（默认 true） */
  showGrid?: boolean;
  /** 是否显示十字准星（默认 true） */
  showCrosshair?: boolean;
  /** 画布逻辑宽度（默认 1920） */
  canvasWidth?: number;
  /** 画布逻辑高度（默认 1080） */
  canvasHeight?: number;
  /** 镜内高清重绘的局部细节内容 */
  children: React.ReactNode;
}

const MONO =
  '"JetBrains Mono", "SF Mono", "Fira Code", Menlo, Monaco, Consolas, monospace';

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const easeOutCubic = (t: number): number => {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
};

/**
 * 局部精密圆形放大镜组件（按帧确定性求值）。
 *
 * 用于在不放大全屏、不破坏整体构图的前提下，以高清矢量重绘方式特写关键配置字段、
 * 隐式默认参数、报错行或界面微入口；自动计算源锚点到镜体边缘的光学虚线引导线。
 */
export const MagnifyingLoupe: React.FC<MagnifyingLoupeProps> = ({
  frame: explicitFrame,
  inFrame,
  outFrame,
  cx,
  cy,
  anchorX,
  anchorY,
  diameter = 360,
  badge = '7×',
  accent = '#F43F5E',
  showGrid = true,
  showCrosshair = true,
  canvasWidth = 1920,
  canvasHeight = 1080,
  children,
}) => {
  const currentFrame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const frame = explicitFrame ?? currentFrame;

  if (frame < inFrame || frame > outFrame + 16) return null;

  const popIn = spring({
    frame: frame - inFrame,
    fps: Math.max(1, fps),
    config: {damping: 16, stiffness: 190, mass: 0.85},
  });
  const popOut = frame >= outFrame ? easeOutCubic((frame - outFrame) / 14) : 0;

  const progress = clamp01(popIn * (1 - popOut));
  if (progress <= 0.005) return null;

  const scale = 0.72 + 0.28 * progress;
  const radius = diameter / 2;
  const reticlePulse = 0.72 + 0.28 * Math.sin(((frame - inFrame) / Math.max(1, fps)) * Math.PI * 2.8);

  // 自动指向镜体边缘接点
  const dx = cx - anchorX;
  const dy = cy - anchorY;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const edgeX = cx - (dx / dist) * (radius + 4);
  const edgeY = cy - (dy / dist) * (radius + 4);

  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 55}}>
      <svg
        width={canvasWidth}
        height={canvasHeight}
        style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: progress}}
      >
        <line
          x1={anchorX}
          y1={anchorY}
          x2={edgeX}
          y2={edgeY}
          stroke={accent}
          strokeWidth={2.5}
          strokeDasharray="7 5"
          opacity={0.9}
        />
        <circle
          cx={anchorX}
          cy={anchorY}
          r={9 + (1 - reticlePulse) * 4}
          fill="none"
          stroke={accent}
          strokeWidth={2.2}
        />
        <circle cx={anchorX} cy={anchorY} r={4} fill={accent} />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: cx - radius,
          top: cy - radius,
          width: diameter,
          height: diameter,
          borderRadius: '50%',
          transform: `scale(${scale.toFixed(4)})`,
          opacity: progress,
          background: 'radial-gradient(circle at 32% 28%, #162235 0%, #090E16 74%)',
          border: `3.5px solid ${accent}`,
          boxShadow: `0 28px 72px rgba(15, 23, 42, 0.56), 0 0 42px ${accent}44, inset 0 0 32px rgba(56, 189, 248, 0.16)`,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {showGrid ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(148,163,184,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.09) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        ) : null}

        <div style={{position: 'relative', zIndex: 2, width: '100%', padding: '0 26px'}}>
          {children}
        </div>

        {showCrosshair ? (
          <svg
            width={diameter}
            height={diameter}
            style={{position: 'absolute', inset: 0, zIndex: 4, opacity: 0.82}}
          >
            <line x1={radius} y1={14} x2={radius} y2={48} stroke={accent} strokeWidth={1.8} />
            <line
              x1={radius}
              y1={diameter - 48}
              x2={radius}
              y2={diameter - 14}
              stroke={accent}
              strokeWidth={1.8}
            />
            <line x1={14} y1={radius} x2={46} y2={radius} stroke={accent} strokeWidth={1.8} />
            <line
              x1={diameter - 46}
              y1={radius}
              x2={diameter - 14}
              y2={radius}
              stroke={accent}
              strokeWidth={1.8}
            />
            <circle
              cx={radius}
              cy={radius}
              r={radius - 10}
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth={1}
            />
          </svg>
        ) : null}

        <div
          style={{
            position: 'absolute',
            top: -diameter * 0.34,
            left: '10%',
            right: '10%',
            height: diameter * 0.52,
            borderRadius: '50%',
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.0) 100%)',
            zIndex: 5,
          }}
        />
      </div>

      {badge ? (
        <div
          style={{
            position: 'absolute',
            left: cx + radius * 0.62,
            top: cy - radius * 0.88,
            transform: `scale(${scale.toFixed(4)})`,
            opacity: progress,
            padding: '6px 14px',
            borderRadius: 99,
            background: accent,
            color: '#FFFFFF',
            fontFamily: MONO,
            fontSize: 18,
            fontWeight: 800,
            boxShadow: `0 8px 24px ${accent}66`,
            zIndex: 6,
          }}
        >
          {badge}
        </div>
      ) : null}
    </div>
  );
};
