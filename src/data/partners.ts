export interface PartnerBrand {
  id: string;
  name: string;
  sector: string;
  accent: string;
  projectId?: string;
}

/**
 * Danh sách thương hiệu khách hàng & đối tác xuất hiện trong dải chạy ngang dưới phần công trình 3D.
 * Dễ dàng thêm/sửa tên thương hiệu hoặc gắn `projectId` để click nhảy thẳng tới bảng hiệu tương ứng.
 */
export const PARTNER_BRANDS: PartnerBrand[] = [
  { id: 'betrimex', name: 'BETRIMEX', sector: 'Xuất nhập khẩu', accent: '#e4b86b', projectId: 'betrimex' },
  { id: 'vinamilk', name: 'VINAMILK', sector: 'Thực phẩm & Đồ uống', accent: '#3b82f6', projectId: 'vinamilk' },
  { id: 'bsc', name: 'BSC · BIDV SECURITIES', sector: 'Chứng khoán', accent: '#60a5fa', projectId: 'bsc-bidv' },
  { id: 'aimee', name: 'AIMEE SKINLAB', sector: 'Spa chuẩn y khoa', accent: '#d9b578', projectId: 'aimee-skinlab' },
  { id: 'jimama', name: 'GÀ RÁN JIMAMA', sector: 'Chuỗi F&B', accent: '#f59e0b', projectId: 'jimama' },
  { id: 'cadivi', name: 'CADIVI · EVN', sector: 'Dây cáp điện', accent: '#ef4444', projectId: 'evn-cadivi' },
  { id: 'apag', name: 'HỌC VIỆN APAG', sector: 'Giáo dục công', accent: '#d4a373', projectId: 'apag' },
  { id: 'nobland', name: 'NOBLAND VIETNAM', sector: 'Dệt may xuất khẩu', accent: '#ef4444', projectId: 'nobland' },
  { id: 'philips', name: 'PHILIPS LIGHTING', sector: 'Đối tác showroom điện', accent: '#60a5fa' },
  { id: 'panasonic', name: 'PANASONIC', sector: 'Thiết bị điện', accent: '#38bdf8' },
  { id: 'schneider', name: 'SCHNEIDER ELECTRIC', sector: 'Giải pháp điện', accent: '#22c55e' },
  { id: 'rangdong', name: 'RẠNG ĐÔNG', sector: 'Chiếu sáng LED', accent: '#f87171' },
];
