export type StageId = 'brand' | 'showcase' | 'six-grid' | 'board-strip';

export interface ScrollState {
  progress: number;
  mouseX: number;
  mouseY: number;
  targetMouseX: number;
  targetMouseY: number;
  stage: StageId;
  activeProjectIndex: number;
  hoveredProjectIndex: number | null;
}

/**
 * Trạng thái cuộn (0% - 100% của riêng phần trải nghiệm 3D) & vị trí chuột dùng chung cho Three.js.
 */
export const scrollState: ScrollState = {
  progress: 0,
  mouseX: 0,
  mouseY: 0,
  targetMouseX: 0,
  targetMouseY: 0,
  stage: 'brand',
  activeProjectIndex: 0,
  hoveredProjectIndex: null,
};

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function getStageFrom3DProgress(progress: number): 'brand' | 'showcase' {
  return progress < 0.3 ? 'brand' : 'showcase';
}
