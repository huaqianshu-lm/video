import React from 'react';

export interface ScanWipeRevealProps {
  /** 扫描擦除进度：0 = 全显 before，1 = 全显 after */
  progress: number;
  /** 扫描方向：'ltr'（自左向右，默认）或 'rtl'（自右向左） */
  direction?: 'ltr' | 'rtl';
  /** 扫描光刃语义色（默认 '#10B981'） */
  beamColor?: string;
  /** 光刃宽度（px，默认 96） */
  beamWidth?: number;
  /** 擦除前场景或画布 */
  before: React.ReactNode;
  /** 擦除后场景或画布 */
  after: React.ReactNode;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/**
 * 全屏／画布语义色扫描光刃擦除转场（按帧确定性求值）。
 *
 * 适用于亮暗切场、2D 平面翻入 3D 架构，或参数生效瞬间原地刷开新状态的无缝过渡；
 * 彻底告别 1 帧生硬硬切。
 */
export const ScanWipeReveal: React.FC<ScanWipeRevealProps> = ({
  progress,
  direction = 'ltr',
  beamColor = '#10B981',
  beamWidth = 96,
  before,
  after,
}) => {
  const p = clamp01(progress);
  const pct = p * 100;
  const beamVisible = p > 0.005 && p < 0.995;
  const isLtr = direction === 'ltr';

  const beforeClip = isLtr
    ? `inset(0 0 0 ${pct.toFixed(2)}%)`
    : `inset(0 ${pct.toFixed(2)}% 0 0)`;
  const afterClip = isLtr
    ? `inset(0 ${(100 - pct).toFixed(2)}% 0 0)`
    : `inset(0 0 0 ${(100 - pct).toFixed(2)}%)`;

  const beamLeft = isLtr
    ? `calc(${pct.toFixed(2)}% - ${Math.round(beamWidth * 0.88)}px)`
    : `calc(${(100 - pct).toFixed(2)}% - ${Math.round(beamWidth * 0.12)}px)`;

  const beamGradient = isLtr
    ? `linear-gradient(90deg, transparent 0%, ${beamColor}28 48%, ${beamColor}AA 90%, #FFFFFF 97%, transparent 100%)`
    : `linear-gradient(270deg, transparent 0%, ${beamColor}28 48%, ${beamColor}AA 90%, #FFFFFF 97%, transparent 100%)`;

  return (
    <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}>
      {p < 0.999 && (
        <div style={{position: 'absolute', inset: 0, clipPath: beforeClip}}>
          {before}
        </div>
      )}

      {p > 0.001 && (
        <div style={{position: 'absolute', inset: 0, clipPath: afterClip}}>
          {after}
        </div>
      )}

      {beamVisible && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: beamLeft,
            width: beamWidth,
            pointerEvents: 'none',
            zIndex: 45,
            background: beamGradient,
            filter: `drop-shadow(0 0 26px ${beamColor})`,
          }}
        />
      )}
    </div>
  );
};
