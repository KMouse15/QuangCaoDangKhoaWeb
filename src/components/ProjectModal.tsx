import { useEffect } from 'react';
import { ArrowUpRight, Layers, Lightbulb, MapPin, X } from 'lucide-react';
import type { SignboardProject } from '../data/signboards';

interface ProjectModalProps {
  project: SignboardProject | null;
  onClose: () => void;
  onRequestConsult: (project: SignboardProject) => void;
}

/**
 * Modal hiển thị thông tin chi tiết công trình bảng hiệu khi người dùng click vào bảng trong vòng tròn 3D.
 */
export function ProjectModal({ project, onClose, onRequestConsult }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel modal-panel--project" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Đóng thông tin công trình"
        >
          <X size={20} strokeWidth={1.8} />
        </button>

        <div className="project-modal__grid">
          <div className="project-modal__media">
            <img src={project.image} alt={project.title} className="project-modal__img" />
          </div>

          <div className="project-modal__body">
            <div className="project-modal__category">
              <span
                className="project-modal__swatch"
                style={{ backgroundColor: project.accentColor }}
                aria-hidden="true"
              />
              <span>{project.category}</span>
            </div>

            <h2 id="project-modal-title" className="project-modal__title">
              {project.title}
            </h2>

            <p className="project-modal__client">Khách hàng: {project.client}</p>
            <p className="project-modal__desc">{project.description}</p>

            <dl className="project-modal__specs">
              <div className="project-modal__spec-row">
                <dt>
                  <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Địa điểm</span>
                </dt>
                <dd>{project.location}</dd>
              </div>
              <div className="project-modal__spec-row">
                <dt>
                  <Layers size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Quy cách vật liệu</span>
                </dt>
                <dd>{project.materials}</dd>
              </div>
              <div className="project-modal__spec-row">
                <dt>
                  <Lightbulb size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Hệ thống chiếu sáng</span>
                </dt>
                <dd>{project.lighting}</dd>
              </div>
            </dl>

            <div className="project-modal__actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onRequestConsult(project)}
              >
                <span>Yêu cầu tư vấn mẫu này</span>
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </button>
              <button type="button" className="btn-ghost" onClick={onClose}>
                Quay lại vòng 3D
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
