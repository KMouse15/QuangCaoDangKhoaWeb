import { SIGNBOARD_PROJECTS, type SignboardProject } from './signboards';

export interface ShowcaseSlot {
  id: string;
  slotNumber: number;
  title: string;
  category: string;
  note: string;
  image: string;
  isIllustrative: boolean;
  linkedProject?: SignboardProject;
}

/**
 * 6 ô công trình minh họa ở phần cuối trang.
 * Khi bạn có 6 ảnh công trình mới, chỉ cần import ảnh vào đây và thay giá trị `image`, `title`, `category`, `note`.
 */
export const SHOWCASE_SIX_SLOTS: ShowcaseSlot[] = [
  {
    id: 'slot-1',
    slotNumber: 1,
    title: 'Mặt dựng Alu & chữ nổi Inox vàng gương',
    category: 'Doanh nghiệp & Nhà máy',
    note: 'Ảnh minh họa — Có thể thay ảnh thực tế tại src/data/showcaseGallery.ts',
    image: SIGNBOARD_PROJECTS[0].image,
    isIllustrative: true,
    linkedProject: SIGNBOARD_PROJECTS[0],
  },
  {
    id: 'slot-2',
    slotNumber: 2,
    title: 'Chữ nổi hắt sáng chân LED (Halo Backlit)',
    category: 'Spa & Thẩm mỹ viện',
    note: 'Ảnh minh họa — Có thể thay ảnh thực tế tại src/data/showcaseGallery.ts',
    image: SIGNBOARD_PROJECTS[1].image,
    isIllustrative: true,
    linkedProject: SIGNBOARD_PROJECTS[1],
  },
  {
    id: 'slot-3',
    slotNumber: 3,
    title: 'Bảng hiệu hộp đèn & nhận diện thương hiệu',
    category: 'Chuỗi bán lẻ',
    note: 'Ảnh minh họa — Có thể thay ảnh thực tế tại src/data/showcaseGallery.ts',
    image: SIGNBOARD_PROJECTS[2].image,
    isIllustrative: true,
    linkedProject: SIGNBOARD_PROJECTS[2],
  },
  {
    id: 'slot-4',
    slotNumber: 4,
    title: 'Mặt dựng văn phòng & biểu tượng đa sắc',
    category: 'Tài chính & Văn phòng',
    note: 'Ảnh minh họa — Có thể thay ảnh thực tế tại src/data/showcaseGallery.ts',
    image: SIGNBOARD_PROJECTS[3].image,
    isIllustrative: true,
    linkedProject: SIGNBOARD_PROJECTS[3],
  },
  {
    id: 'slot-5',
    slotNumber: 5,
    title: 'Bảng hiệu F&B nổi khối & viền LED',
    category: 'F&B & Nhượng quyền',
    note: 'Ảnh minh họa — Có thể thay ảnh thực tế tại src/data/showcaseGallery.ts',
    image: SIGNBOARD_PROJECTS[4].image,
    isIllustrative: true,
    linkedProject: SIGNBOARD_PROJECTS[4],
  },
  {
    id: 'slot-6',
    slotNumber: 6,
    title: 'Hệ lam gỗ nhựa ngoài trời kết hợp LED rọi',
    category: 'Giáo dục & Showroom',
    note: 'Ảnh minh họa — Có thể thay ảnh thực tế tại src/data/showcaseGallery.ts',
    image: SIGNBOARD_PROJECTS[6].image,
    isIllustrative: true,
    linkedProject: SIGNBOARD_PROJECTS[6],
  },
];
