import logoCompanyUrl from '../../assets/logocty.jpg';

export interface StageAnchor {
  id: 'brand' | 'showcase' | 'six-grid' | 'board-strip';
  label: string;
  kind: '3d' | 'section';
  scrollTarget?: number;
  sectionId?: string;
}

/**
 * Cấu hình trung tâm cho website Công ty TNHH Quảng Cáo Đăng Khoa.
 */
export const SITE_CONFIG = {
  companyName: 'Công ty TNHH Quảng Cáo Đăng Khoa',
  shortBrand: 'Đăng Khoa Advertising',
  tagline: 'Thiết kế & thi công bảng hiệu quảng cáo trọn gói',
  heroDescription:
    'Chuyên mặt dựng Alu, chữ nổi Inox hắt sáng LED, hộp đèn và hệ thống nhận diện thương hiệu cho doanh nghiệp, showroom, spa và chuỗi F&B.',
  logoImage: logoCompanyUrl,

  contact: {
    hotlineDisplay: '0907 841 995',
    hotlineHref: 'tel:0907841995',
    zaloHref: 'https://zalo.me/0907841995',
    email: 'dangkhoaad@gmail.com',
    address: '575A Nguyễn Ảnh Thủ, Phường Tân Thới Hiệp, TP.HCM',
    mapsUrl: 'https://maps.app.goo.gl/eP9rknYvDDGxtfAEA',
    mapsEmbedUrl:
      'https://maps.google.com/maps?cid=17968641188711001577&hl=vi&z=19&output=embed',
    workingHours: 'Thứ 2 – Chủ nhật · 07:00 – 21:00',
  },

  sixSection: {
    headline: '6 hạng mục công trình minh họa',
    description:
      '6 khung trưng bày tách riêng dưới khu vực 3D để giới thiệu các nhóm bảng hiệu tiêu biểu. Hiện đang sử dụng ảnh minh họa mẫu để bạn dễ dàng thay thế bằng bộ ảnh công trình mới.',
    ctaLabel: 'Nhận báo giá làm bảng hiệu',
  },

  stripSection: {
    headline: 'Bảng hiệu thực tế chạy từng tấm',
    description:
      'Trình chiếu lần lượt từng mẫu bảng hiệu theo hàng ngang độc lập bên dưới — bấm trực tiếp vào từng tấm để xem quy cách vật liệu và yêu cầu tư vấn.',
  },

  footer: {
    summary:
      'Đơn vị thiết kế phối cảnh 3D, gia công chữ nổi CNC và thi công bảng hiệu quảng cáo trọn gói cho doanh nghiệp, showroom, spa, chuỗi F&B và nhà máy.',
    services: [
      'Mặt dựng Alu & chữ nổi Inox vàng gương',
      'Chữ nổi Mica / Kim loại hắt sáng chân LED',
      'Hộp đèn quảng cáo & biển vẫy chuỗi F&B',
      'Hệ lam gỗ nhựa ngoài trời kết hợp LED rọi',
      'Hệ thống bảng nhận diện văn phòng & nhà máy',
    ],
    workflow: [
      'Khảo sát mặt bằng & tư vấn giải pháp vật liệu',
      'Lên bản vẽ phối cảnh 3D & dự toán chi tiết',
      'Gia công cắt CNC, uốn nổi & kiểm tra ánh sáng LED',
      'Lắp đặt đúng tiến độ, nghiệm thu & bảo hành rõ ràng',
    ],
    copyright: '© 2026 Công ty TNHH Quảng Cáo Đăng Khoa.',
  },

  stages: [
    {
      id: 'brand',
      label: 'Thương hiệu',
      kind: '3d',
      scrollTarget: 0.04,
    },
    {
      id: 'showcase',
      label: 'Công trình 3D',
      kind: '3d',
      scrollTarget: 0.59,
    },
    {
      id: 'six-grid',
      label: '6 Hạng mục',
      kind: 'section',
      sectionId: 'showcase-six-section',
    },
    {
      id: 'board-strip',
      label: 'Chạy từng tấm',
      kind: 'section',
      sectionId: 'board-strip-section',
    },
  ] satisfies StageAnchor[],
} as const;
