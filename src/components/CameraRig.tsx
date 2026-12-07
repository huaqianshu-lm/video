import React from 'react';
import {useCurrentFrame} from 'remotion';

export type CameraRigTone = 'dark' | 'light';

export type CameraShot = {
  /** 镜头开始移动的局部帧（首镜通常为 0） */
  fromFrame: number;
  /** 本次推拉摇移耗时帧数（默认 24 帧，即 0.8s @ 30fps） */
  moveFrames?: number;
  /** 目标画布焦点中心 X（默认 1920×1080 画布坐标系） */
  x: number;
  /** 目标画布焦点中心 Y（默认 1920×1080 画布坐标系） */
  y: number;
  /** 目标放大倍率（1.0 = 全景，1.25~1.75 = 局部主画面特写） */
  zoom: number;
};

export type CameraState = {
  x: number;
  y: number;
  zoom: number;
};

export interface CameraRigProps {
  /** 可选显式帧号（便于 Freeze 或场间交叉过渡控帧）；省略时自动读取 useCurrentFrame() */
  frame?: number;
  /** 镜头关键帧序列，按 fromFrame 升序排列 */
  shots: readonly CameraShot[];
  /** 停留在焦点时的极轻呼吸微推比例（默认 0.012，传 0 关闭） */
  drift?: number;
  /** 可选瞬时微震偏移（px，用于撞击／警示高光点） */
  shake?: {x: number; y: number};
  /** 上下柔边渐隐主题：默认 dark（与 GridRulerBackdrop 深／浅底色配套） */
  tone?: CameraRigTone;
  /** 可选自定义上下柔边渐隐色，设置后覆盖 tone 默认底色 */
  edgeFadeColor?: string;
  /** 是否显示上下极柔边缘渐隐，避免特写时邻近卡片边缘生硬截断（默认 true） */
  showEdgeFade?: boolean;
  /** 视口顶部起点（px，默认 0） */
  viewportTop?: number;
  /** 视口高度（px，默认 942，避开底部字幕安全区） */
  viewportHeight?: number;
  /** 内部舞台逻辑宽度（px，默认 1920） */
  canvasWidth?: number;
  /** 内部舞台逻辑高度（px，默认 1080） */
  canvasHeight?: number;
  children: React.ReactNode;
}

const DEFAULT_EDGE_FADE: Record<CameraRigTone, string> = {
  dark: '#0E1218',
  light: '#F3F6FA',
};

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/** 五次 Ken Perlin smootherStep，保证运镜启停平滑零顿挫 */
const smootherStep = (t: number): number => {
  const c = clamp01(t);
  return c * c * c * (c * (c * 6 - 15) + 10);
};

const safeZoom = (zoom: number): number => {
  if (!Number.isFinite(zoom)) return 1;
  return Math.max(0.5, zoom);
};

/**
 * 确定性虚拟运镜计算：
 * 在对数缩放空间内做五次平滑插值，推拉摇移匀速自然；停留在焦点时附加极轻呼吸微推。
 */
export const evalCamera = (
  frame: number,
  shots: readonly CameraShot[],
  drift = 0.012,
  defaultCenter: {x: number; y: number} = {x: 960, y: 471},
): CameraState => {
  if (shots.length === 0) {
    return {x: defaultCenter.x, y: defaultCenter.y, zoom: 1};
  }

  let x = Number.isFinite(shots[0].x) ? shots[0].x : defaultCenter.x;
  let y = Number.isFinite(shots[0].y) ? shots[0].y : defaultCenter.y;
  let logZoom = Math.log(safeZoom(shots[0].zoom));

  for (let i = 1; i < shots.length; i++) {
    const sh = shots[i];
    const dur = Math.max(1, sh.moveFrames ?? 24);
    const t = smootherStep((frame - sh.fromFrame) / dur);
    if (t > 0) {
      const targetX = Number.isFinite(sh.x) ? sh.x : x;
      const targetY = Number.isFinite(sh.y) ? sh.y : y;
      const targetLog = Math.log(safeZoom(sh.zoom));
      x = x + (targetX - x) * t;
      y = y + (targetY - y) * t;
      logZoom = logZoom + (targetLog - logZoom) * t;
    }
  }

  // 找到当前激活 shot，给予极柔和的静态呼吸感（不晃眼、不偏移焦点）
  let activeIdx = 0;
  for (let i = 1; i < shots.length; i++) {
    if (frame >= shots[i].fromFrame) activeIdx = i;
  }
  const activeMove = activeIdx > 0 ? Math.max(1, shots[activeIdx].moveFrames ?? 24) : 0;
  const activeStart = shots[activeIdx].fromFrame + activeMove;
  const holdFrames = Math.max(0, frame - activeStart);
  const safeDrift = Number.isFinite(drift) ? Math.max(0, drift) : 0;
  const breathZoom = 1 + safeDrift * clamp01(holdFrames / 180);

  return {
    x,
    y,
    zoom: Math.exp(logZoom) * breathZoom,
  };
};

/**
 * HTML 舞台虚拟运镜容器（按需使用）：
 * 占据底部字幕安全区上方干净画布（默认 y: 0..942），通过平滑推拉摇移把多面板、代码或界面中的
 * 当前口播焦点放大为舞台主画面，邻近区域自然留边做空间参照；与 GridRulerBackdrop 深／浅底板天然配套。
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  frame: explicitFrame,
  shots,
  drift = 0.012,
  shake,
  tone = 'dark',
  edgeFadeColor,
  showEdgeFade = true,
  viewportTop = 0,
  viewportHeight = 942,
  canvasWidth = 1920,
  canvasHeight = 1080,
  children,
}) => {
  const currentFrame = useCurrentFrame();
  const activeFrame = explicitFrame ?? currentFrame;

  const centerX = canvasWidth / 2;
  const centerY = viewportHeight / 2;
  const cam = evalCamera(activeFrame, shots, drift, {x: centerX, y: centerY});

  const sx = shake?.x ?? 0;
  const sy = shake?.y ?? 0;
  const tx = centerX - cam.x * cam.zoom + sx;
  const ty = centerY - cam.y * cam.zoom + sy;
  const fadeBg = edgeFadeColor ?? DEFAULT_EDGE_FADE[tone];

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: viewportTop,
        width: canvasWidth,
        height: viewportHeight,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: canvasWidth,
          height: canvasHeight,
          transformOrigin: '0 0',
          transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${cam.zoom.toFixed(4)})`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>

      {/* 顶部与底部极柔边缘渐隐，避免特写镜头下邻近卡片边缘生硬截断 */}
      {showEdgeFade ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: 20,
              background: `linear-gradient(180deg, ${fadeBg} 0%, transparent 100%)`,
              pointerEvents: 'none',
              zIndex: 60,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: 28,
              background: `linear-gradient(0deg, ${fadeBg} 0%, transparent 100%)`,
              pointerEvents: 'none',
              zIndex: 60,
            }}
          />
        </>
      ) : null}
    </div>
  );
};
