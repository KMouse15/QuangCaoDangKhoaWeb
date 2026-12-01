import { forwardRef, memo, useImperativeHandle, useRef } from 'react';
import { SITE_CONFIG, type StageAnchor } from '../data/siteConfig';
import type { StageId } from '../state/scrollStore';

export interface ScrollProgressNavHandle {
  updateProgress: (progress: number, in3DZone: boolean) => void;
}

interface ScrollProgressNavProps {
  activeStage: StageId;
  onSelectStage: (stage: StageAnchor) => void;
}

/**
 * Thanh tiến độ cuộn mảnh (cập nhật trực tiếp DOM qua ref để tránh re-render React khi cuộn)
 * và bộ nút nhảy nhanh giữa các khu vực trang.
 */
export const ScrollProgressNav = memo(
  forwardRef<ScrollProgressNavHandle, ScrollProgressNavProps>(function ScrollProgressNav(
    { activeStage, onSelectStage },
    ref,
  ) {
    const railRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const fillRef = useRef<HTMLDivElement>(null);
    const percentRef = useRef<HTMLSpanElement>(null);
    const tick1Ref = useRef<HTMLSpanElement>(null);
    const tick2Ref = useRef<HTMLSpanElement>(null);

    useImperativeHandle(ref, () => ({
      updateProgress(progress: number, in3DZone: boolean) {
        const clamped = Math.max(0, Math.min(1, progress));
        const pct = Math.round(clamped * 100);

        if (fillRef.current) {
          fillRef.current.style.transform = `scaleY(${Math.max(0.02, clamped)})`;
        }
        if (percentRef.current) {
          percentRef.current.textContent = `${pct}%`;
        }
        if (trackRef.current) {
          trackRef.current.setAttribute('aria-valuenow', String(pct));
        }
        if (railRef.current) {
          railRef.current.classList.toggle('is-dimmed', !in3DZone);
        }
        if (tick1Ref.current) {
          tick1Ref.current.classList.toggle('is-active', clamped < 0.3);
        }
        if (tick2Ref.current) {
          tick2Ref.current.classList.toggle('is-active', clamped >= 0.3);
        }
      },
    }));

    return (
      <>
        <aside
          ref={railRef}
          className="scroll-rail"
          aria-label="Tiến độ cuộn khu vực 3D"
        >
          <div
            ref={trackRef}
            className="scroll-rail__track"
            role="progressbar"
            aria-valuenow={0}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              ref={fillRef}
              className="scroll-rail__fill"
              style={{ transform: 'scaleY(0.02)' }}
            />
            <span ref={tick1Ref} className="scroll-rail__tick is-active" style={{ top: '0%' }} />
            <span ref={tick2Ref} className="scroll-rail__tick" style={{ top: '30%' }} />
          </div>
          <span ref={percentRef} className="scroll-rail__percent">
            0%
          </span>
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
  }),
);
