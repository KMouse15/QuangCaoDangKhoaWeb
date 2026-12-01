import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Phone, Send, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { SignboardProject } from '../data/signboards';

interface QuoteModalProps {
  isOpen: boolean;
  initialProject: SignboardProject | null;
  onClose: () => void;
}

const SIGNBOARD_TYPES = [
  'Mặt dựng Alu & chữ nổi Inox / Mica',
  'Chữ nổi hắt sáng chân LED (Halo Backlit)',
  'Hộp đèn quảng cáo & biển vẫy F&B',
  'Bảng hiệu lam gỗ nhựa & quầy lễ tân',
  'Hệ thống nhận diện chuỗi / nhà máy',
];

/**
 * Modal yêu cầu tư vấn & nhận báo giá làm bảng hiệu.
 */
export function QuoteModal({ isOpen, initialProject, onClose }: QuoteModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [signType, setSignType] = useState(SIGNBOARD_TYPES[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setError(null);
    if (initialProject) {
      setNotes(`Quan tâm quy cách tương tự mẫu: ${initialProject.title} (${initialProject.materials}).`);
    } else {
      setNotes('');
    }
  }, [isOpen, initialProject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const cleanedPhone = phone.trim();

    if (!cleanedName) {
      setError('Vui lòng nhập họ tên hoặc tên doanh nghiệp để chúng tôi xưng hô.');
      return;
    }
    if (!/^[0-9+\s.-]{8,15}$/.test(cleanedPhone)) {
      setError('Số điện thoại cần từ 8 đến 15 chữ số để đội ngũ kỹ thuật liên hệ lại.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel modal-panel--quote" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Đóng biểu mẫu báo giá"
        >
          <X size={20} strokeWidth={1.8} />
        </button>

        {!submitted ? (
          <>
            <h2 id="quote-modal-title" className="quote-modal__title">
              Nhận báo giá làm bảng hiệu
            </h2>
            <p className="quote-modal__subtitle">
              Để lại thông tin mặt bằng hoặc loại bảng hiệu dự kiến — {SITE_CONFIG.companyName} sẽ khảo sát, lên phối cảnh 3D và báo giá chi tiết.
            </p>

            {initialProject && (
              <div className="quote-modal__ref">
                <img
                  src={initialProject.image}
                  alt={initialProject.client}
                  className="quote-modal__ref-thumb"
                />
                <div>
                  <span className="quote-modal__ref-label">Mẫu tham khảo đang chọn</span>
                  <strong className="quote-modal__ref-name">{initialProject.title}</strong>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="quote-form" noValidate>
              <div className="quote-form__row">
                <label className="quote-form__field">
                  <span>Họ tên / Doanh nghiệp *</span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ví dụ: Anh Minh — Cửa hàng Cà phê..."
                    required
                  />
                </label>

                <label className="quote-form__field">
                  <span>Số điện thoại / Zalo *</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xx xxx xxx"
                    required
                  />
                </label>
              </div>

              <label className="quote-form__field">
                <span>Hạng mục bảng hiệu quan tâm</span>
                <select value={signType} onChange={(e) => setSignType(e.target.value)}>
                  {SIGNBOARD_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="quote-form__field">
                <span>Kích thước dự kiến &amp; khu vực lắp đặt</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ví dụ: Mặt tiền ngang 5m x cao 1.4m tại Quận Tân Bình, cần thi công trước ngày..."
                />
              </label>

              {error && (
                <p className="quote-form__error" role="alert">
                  {error}
                </p>
              )}

              <div className="quote-form__footer">
                <button type="submit" className="btn-primary">
                  <Send size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Gửi yêu cầu báo giá</span>
                </button>
                <a href={SITE_CONFIG.contact.hotlineHref} className="quote-form__hotline">
                  <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.hotlineDisplay}</span>
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="quote-success">
            <CheckCircle2 size={42} strokeWidth={1.75} className="quote-success__icon" />
            <h2 className="quote-modal__title">Đã ghi nhận thông tin yêu cầu</h2>
            <p className="quote-modal__subtitle">
              Cảm ơn <strong>{fullName}</strong>. Thông tin cho hạng mục{' '}
              <strong>{signType}</strong> đã sẵn sàng trên giao diện này. Để kết nối trực tiếp ngay
              với bộ phận kỹ thuật, bạn có thể gọi hoặc nhắn Zalo qua kênh bên dưới.
            </p>
            <div className="quote-success__meta">
              <div>
                <span>Số liên hệ đã nhập:</span>
                <strong>{phone}</strong>
              </div>
              <div>
                <span>Hotline / Zalo:</span>
                <strong>{SITE_CONFIG.contact.hotlineDisplay}</strong>
              </div>
            </div>
            <div className="project-modal__actions">
              <a
                href={SITE_CONFIG.contact.zaloHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Mở Zalo tư vấn trực tiếp
              </a>
              <button type="button" className="btn-ghost" onClick={onClose}>
                Đóng cửa sổ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
