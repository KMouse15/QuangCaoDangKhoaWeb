import { forwardRef, memo, useImperativeHandle, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { SIGNBOARD_PROJECTS, type SignboardProject } from '../data/signboards';

export interface ShowcaseDockHandle {
  setActiveIndex: (index: number) => void;
}

interface ShowcaseDockProps {
  onStepProject: (delta: number) => void;
  onSelectProject: (project: SignboardProject) => void;
}

/**
 * Thanh hiển thị thông tin bảng hiệu đang đối diện camera trong Giai đoạn 2.
 * Tách thành component riêng dùng ref để không gây re-render toàn trang khi xoay vòng 3D.
 */
export const ShowcaseDock = memo(
  forwardRef<ShowcaseDockHandle, ShowcaseDockProps>(function ShowcaseDock(
    { onStepProject, onSelectProject },
    ref,
  ) {
    const [activeIndex, setActiveIndex] = useState(0);

    useImperativeHandle(ref, () => ({
      setActiveIndex(index: number) {
        setActiveIndex(index);
      },
    }));

    const currentProject = SIGNBOARD_PROJECTS[activeIndex] ?? SIGNBOARD_PROJECTS[0];

    return (
      <div className="showcase-dock">
        <div className="showcase-dock__info">
          <span className="showcase-dock__counter">
            Công trình {activeIndex + 1} / {SIGNBOARD_PROJECTS.length} · {currentProject.category}
          </span>
          <h2 className="showcase-dock__title">{currentProject.client}</h2>
          <p className="showcase-dock__materials">{currentProject.materials}</p>
        </div>

        <div className="showcase-dock__controls">
          <div className="showcase-dock__steppers">
            <button
              type="button"
              className="icon-step-btn"
              onClick={() => onStepProject(-1)}
              aria-label="Công trình trước"
            >
              <ChevronLeft size={18} strokeWidth={2} />
            </button>
            <button
              type="button"
              className="icon-step-btn"
              onClick={() => onStepProject(1)}
              aria-label="Công trình tiếp theo"
            >
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          </div>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => onSelectProject(currentProject)}
          >
            <Eye size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>Chi tiết bảng hiệu</span>
          </button>
        </div>
      </div>
    );
  }),
);
