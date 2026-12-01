import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { SIGNBOARD_PROJECTS, type SignboardProject } from '../data/signboards';

interface SignboardStripCarouselProps {
  onSelectProject: (project: SignboardProject) => void;
}

/**
 * Phần độc lập: 1 hàng ngang hiển thị ảnh các bảng hiệu chạy tuần tự từng tấm một (chạy từng tấm từng tấm).
 */
export function SignboardStripCarousel({ onSelectProject }: SignboardStripCarouselProps) {
  const total = SIGNBOARD_PROJECTS.length;
  const extendedItems = [...SIGNBOARD_PROJECTS, ...SIGNBOARD_PROJECTS];

  const [stepIndex, setStepIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [paused, setPaused] = useState(false);

  // Tự động trượt từng tấm bảng hiệu mỗi 2.6 giây
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setWithTransition(true);
      setStepIndex((prev) => prev + 1);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Reset âm thầm khi hoàn thành một vòng 8 tấm để vòng lặp liền mạch
  useEffect(() => {
    if (stepIndex < total) return;
    const resetTimer = window.setTimeout(() => {
      setWithTransition(false);
      setStepIndex((prev) => prev % total);
    }, 640);
    return () => window.clearTimeout(resetTimer);
  }, [stepIndex, total]);

  const handleStep = (delta: number) => {
    setWithTransition(true);
    setStepIndex((prev) => {
      const next = prev + delta;
      if (next < 0) return total - 1;
      return next;
    });
  };

  const activeNormalized = ((stepIndex % total) + total) % total;
  const activeProject = SIGNBOARD_PROJECTS[activeNormalized];

  return (
    <div
      className="board-strip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Hàng ngang ảnh bảng hiệu chạy từng tấm"
    >
      <div className="board-strip__toolbar">
        <div className="board-strip__active-info">
          <span className="board-strip__counter">
            Tấm {activeNormalized + 1} / {total}
          </span>
          <strong className="board-strip__active-name">{activeProject.client}</strong>
          <span className="board-strip__active-cat">{activeProject.category}</span>
        </div>

        <div className="board-strip__controls">
          <button
            type="button"
            className="board-strip__nav"
            onClick={() => handleStep(-1)}
            aria-label="Tấm bảng hiệu trước"
          >
            <ChevronLeft size={18} strokeWidth={2} />
          </button>
          <button
            type="button"
            className="board-strip__nav"
            onClick={() => handleStep(1)}
            aria-label="Tấm bảng hiệu tiếp theo"
          >
            <ChevronRight size={18} strokeWidth={2} />
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onSelectProject(activeProject)}
          >
            <Eye size={15} strokeWidth={1.9} aria-hidden="true" />
            <span>Xem tấm đang chọn</span>
          </button>
        </div>
      </div>

      <div className="board-strip__viewport">
        <div
          className="board-strip__track"
          style={{
            transform: `translate3d(calc(${-stepIndex} * (var(--strip-card-w) + var(--strip-gap))), 0, 0)`,
            transition: withTransition
              ? 'transform 0.62s cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
        >
          {extendedItems.map((project, idx) => {
            const isActive = idx === stepIndex;
            return (
              <button
                key={`${project.id}-${idx}`}
                type="button"
                className={`board-strip__card ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectProject(project)}
                tabIndex={idx >= total ? -1 : 0}
                aria-hidden={idx >= total}
              >
                <div className="board-strip__thumb-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="board-strip__thumb"
                    loading="lazy"
                  />
                </div>
                <div className="board-strip__meta">
                  <span className="board-strip__cat">{project.category}</span>
                  <strong className="board-strip__caption">{project.client}</strong>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
