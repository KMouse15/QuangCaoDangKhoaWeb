import { SITE_CONFIG, type StageAnchor } from '../data/siteConfig';
import type { StageId } from '../state/scrollStore';

interface ScrollProgressNavProps {
  progress: number;
  in3DZone: boolean;
  activeStage: StageId;
  onSelectStage: (stage: StageAnchor) => void;
}

/**
 * Thanh tiến độ cuộn mảnh (0% - 100% cho phần 3D) và bộ nút nhảy nhanh giữa các phần trang.
 */
export function ScrollProgressNav({
  progress,
  in3DZone,
  activeStage,
  onSelectStage,
}: ScrollProgressNavProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const percent = Math.round(clamped * 100);

  return (
    <>
      <aside
        className={`scroll-rail ${in3DZone ? '' : 'is-dimmed'}`}
        aria-label="Tiến độ cuộn khu vực 3D"
      >
        <div
          className="scroll-rail__track"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="scroll-rail__fill"
            style={{ transform: `scaleY(${Math.max(0.02, clamped)})` }}
          />
          <span className={`scroll-rail__tick ${progress < 0.3 ? 'is-active' : ''}`} style={{ top: '0%' }} />
          <span className={`scroll-rail__tick ${progress >= 0.3 ? 'is-active' : ''}`} style={{ top: '30%' }} />
        </div>
        <span className="scroll-rail__percent">{percent}%</span>
      </aside>

      <nav className="stage-switcher" aria-label="Điều hướng các phần">
        {SITE_CONFIG.stages.map((stage) => {
          const isCurrent = activeStage === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage)}
              className={`stage-switcher__btn ${isCurrent ? 'is-active' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span className="stage-switcher__dot" aria-hidden="true" />
              <span>{stage.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
