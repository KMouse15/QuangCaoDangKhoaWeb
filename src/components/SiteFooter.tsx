import { ArrowUpRight, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { SITE_CONFIG, type StageAnchor } from '../data/siteConfig';

interface SiteFooterProps {
  onOpenQuote: () => void;
  onSelectStage: (stage: StageAnchor) => void;
}

/**
 * Chân trang chuyên nghiệp gồm thông tin doanh nghiệp, hạng mục dịch vụ, quy trình triển khai,
 * điều hướng nhanh và kênh liên hệ trực tiếp.
 */
export function SiteFooter({ onOpenQuote, onSelectStage }: SiteFooterProps) {
  return (
    <footer className="site-footer" aria-label="Thông tin Công ty TNHH Quảng Cáo Đăng Khoa">
      <div className="page-container">
        <div className="footer-grid">
          {/* Cột 1: Nhận diện thương hiệu & CTA */}
          <div className="footer-brand">
            <div className="footer-brand__head">
              <img
                src={SITE_CONFIG.logoImage}
                alt="Logo Công ty TNHH Quảng Cáo Đăng Khoa"
                className="footer-brand__logo"
              />
              <div>
                <h2 className="footer-brand__name">{SITE_CONFIG.companyName}</h2>
                <p className="footer-brand__tag">{SITE_CONFIG.tagline}</p>
              </div>
            </div>

            <p className="footer-brand__summary">{SITE_CONFIG.footer.summary}</p>

            <div className="footer-brand__actions">
              <button type="button" className="btn-primary" onClick={onOpenQuote}>
                <span>Nhận báo giá làm bảng hiệu</span>
                <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
              </button>
              <a
                href={SITE_CONFIG.contact.zaloHref}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <MessageSquare size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>Nhắn Zalo</span>
              </a>
            </div>
          </div>

          {/* Cột 2: Hạng mục thi công */}
          <div className="footer-col">
            <h3 className="footer-col__title">Hạng mục thi công</h3>
            <ul className="footer-list">
              {SITE_CONFIG.footer.services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Quy trình & Điều hướng nhanh */}
          <div className="footer-col">
            <h3 className="footer-col__title">Quy trình làm việc</h3>
            <ol className="footer-steps">
              {SITE_CONFIG.footer.workflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div className="footer-quicklinks" aria-label="Liên kết khu vực trang">
              {SITE_CONFIG.stages.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  className="footer-quicklinks__btn"
                  onClick={() => onSelectStage(stage)}
                >
                  {stage.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cột 4: Thông tin liên hệ & Ghim bản đồ */}
          <div className="footer-col">
            <h3 className="footer-col__title">Liên hệ tư vấn</h3>
            <ul className="footer-contact">
              <li>
                <Phone size={15} strokeWidth={1.9} aria-hidden="true" />
                <a href={SITE_CONFIG.contact.hotlineHref}>{SITE_CONFIG.contact.hotlineDisplay}</a>
              </li>
              <li>
                <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>
              </li>
              <li>
                <MapPin size={15} strokeWidth={1.9} aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {SITE_CONFIG.contact.address}
                </a>
              </li>
              <li>
                <Clock size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>{SITE_CONFIG.contact.workingHours}</span>
              </li>
            </ul>

            <div className="footer-map-card">
              <iframe
                title="Bản đồ vị trí Công ty TNHH Quảng Cáo Đăng Khoa"
                src={SITE_CONFIG.contact.mapsEmbedUrl}
                className="footer-map-card__frame"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={SITE_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-map-card__link"
              >
                <span>Mở Google Maps chỉ đường</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{SITE_CONFIG.footer.copyright}</span>
          <span>Thiết kế &amp; thi công bảng hiệu quảng cáo trọn gói.</span>
        </div>
      </div>
    </footer>
  );
}
