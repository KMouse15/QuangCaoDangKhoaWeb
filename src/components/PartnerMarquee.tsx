import { PARTNER_BRANDS, type PartnerBrand } from '../data/partners';

interface PartnerMarqueeProps {
  onSelectBrand?: (brand: PartnerBrand) => void;
}

/**
 * Dải thương hiệu đối tác chạy ngang liên tục từ trái sang phải ngay dưới phần công trình 3D.
 */
export function PartnerMarquee({ onSelectBrand }: PartnerMarqueeProps) {
  // Nhân đôi danh sách để vòng lặp chạy ngang từ trái sang phải mượt mà, không đứt đoạn
  const trackItems = [...PARTNER_BRANDS, ...PARTNER_BRANDS];

  return (
    <div className="partner-marquee" aria-label="Các thương hiệu đối tác và khách hàng">
      <div className="partner-marquee__label">Thương hiệu đối tác</div>
      <div className="partner-marquee__viewport">
        <div className="partner-marquee__track">
          {trackItems.map((brand, idx) => (
            <button
              key={`${brand.id}-${idx}`}
              type="button"
              className={`partner-chip ${brand.projectId ? 'is-interactive' : ''}`}
              onClick={() => onSelectBrand?.(brand)}
              tabIndex={idx >= PARTNER_BRANDS.length ? -1 : 0}
              aria-hidden={idx >= PARTNER_BRANDS.length}
            >
              <span
                className="partner-chip__dot"
                style={{ backgroundColor: brand.accent }}
                aria-hidden="true"
              />
              <span className="partner-chip__name">{brand.name}</span>
              <span className="partner-chip__sector">{brand.sector}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
