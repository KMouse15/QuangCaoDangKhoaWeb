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
    mapsUrl:
      'https://www.google.com/maps/place/Qu%E1%BA%A3ng+C%C3%A1o+%C4%90%C4%83ng+Khoa+Design+Laser+Led+In+K%E1%BB%B9+Thu%E1%BA%ADt+S%E1%BB%91+Khung+Tranh/@10.8830301,106.6288331,19z/data=!4m6!3m5!1s0x3174d5ffd5c17bb9:0xf95d6ff58d926de9!8m2!3d10.8827229!4d106.6290249!16s%2Fg%2F11qn9x7sgs?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=10.8827229,106.6290249+(Qu%E1%BA%A3ng%20C%C3%A1o%20%C4%90%C4%83ng%20Khoa)&z=17&hl=vi&output=embed',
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
