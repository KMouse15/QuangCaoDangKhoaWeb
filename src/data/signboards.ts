import imgBetrimex from '../../assets/Gemini_Generated_Image_3bj4pv3bj4pv3bj4.png';
import imgAimeeSkinlab from '../../assets/Gemini_Generated_Image_975v4z975v4z975v (1).png';
import imgVinamilk from '../../assets/Gemini_Generated_Image_d5birnd5birnd5bi.png';
import imgBscSecurities from '../../assets/Gemini_Generated_Image_daw158daw158daw1.png';
import imgJimamaChicken from '../../assets/Gemini_Generated_Image_g96g83g96g83g96g.png';
import imgEvnCadivi from '../../assets/Gemini_Generated_Image_huosfphuosfphuos.png';
import imgApagAcademy from '../../assets/Gemini_Generated_Image_mipzajmipzajmipz.png';
import imgNobland from '../../assets/Gemini_Generated_Image_q36cl4q36cl4q36c.png';

export interface SignboardProject {
  id: string;
  title: string;
  client: string;
  category: string;
  location: string;
  materials: string;
  lighting: string;
  description: string;
  accentColor: string;
  image: string;
}

/**
 * Danh sách công trình bảng hiệu lấy trực tiếp từ thư mục assets/.
 * Khi thêm hoặc thay ảnh bảng hiệu, chỉ cần cập nhật import ở trên và thêm phần tử vào mảng SIGNBOARD_PROJECTS.
 * Vòng tròn 3D ở Giai đoạn 2 sẽ tự động chia đều góc theo tổng số lượng ảnh.
 */
export const SIGNBOARD_PROJECTS: SignboardProject[] = [
  {
    id: 'betrimex',
    title: 'Bảng hiệu mặt tiền Betrimex & cụm chứng nhận quốc tế',
    client: 'Công ty Cổ phần Xuất Nhập Khẩu Bến Tre',
    category: 'Doanh nghiệp & Nhà máy',
    location: 'KCN Phong Nẫm, Giồng Trôm, Bến Tre',
    materials: 'Mặt dựng Alu đen mờ, chữ nổi Inox vàng gương, bảng chứng nhận khắc ăn mòn',
    lighting: 'Ánh sáng hắt điểm studio tôn bề mặt kim loại',
    description:
      'Thiết kế bảng hiệu doanh nghiệp khổ lớn kết hợp biểu tượng logo vàng đồng và hệ thống 12 bảng chứng nhận tiêu chuẩn xuất khẩu (USDA Organic, JAS, Halal, Fairtrade, FSSC 22000, ISO).',
    accentColor: '#e4b86b',
    image: imgBetrimex,
  },
  {
    id: 'aimee-skinlab',
    title: 'Bảng hiệu Aimee Skinlab — Chăm da chuẩn y khoa',
    client: 'Aimee Skinlab',
    category: 'Spa & Thẩm mỹ viện',
    location: '27 Nguyễn Trường Tộ, P. Xóm Chiếu, TP. HCM',
    materials: 'Nền ốp mờ tông kem ấm, chữ nổi kim loại vàng champagne gia công CNC',
    lighting: 'LED hắt sáng chân chữ (halo backlit) ánh vàng ấm',
    description:
      'Bảng hiệu tối giản dành cho mô hình clinic/spa, tạo độ sâu sang trọng nhờ hiệu ứng hắt sáng chân chữ vàng đồng và thông tin liên hệ sắc nét ở cạnh dưới.',
    accentColor: '#d9b578',
    image: imgAimeeSkinlab,
  },
  {
    id: 'vinamilk',
    title: 'Bảng hiệu nhận diện Vinamilk EST 1976',
    client: 'Vinamilk',
    category: 'Thương hiệu & Chuỗi bán lẻ',
    location: 'Hệ thống điểm bán toàn quốc',
    materials: 'Mặt dựng sơn/Alu xanh dương chuẩn bộ nhận diện, chữ nổi Mica trắng dày',
    lighting: 'Chiếu rọi mặt tiền ngoài trời độ bền màu cao',
    description:
      'Bảng hiệu khối hộp sắc nét với vòng tròn thương hiệu và bộ chữ nổi trắng 3D nổi bật trên nền xanh dương đặc trưng, đảm bảo nhận diện rõ từ khoảng cách xa.',
    accentColor: '#3b82f6',
    image: imgVinamilk,
  },
  {
    id: 'bsc-bidv',
    title: 'Bảng hiệu Chứng khoán BIDV (BSC)',
    client: 'Công ty Cổ phần Chứng khoán BIDV',
    category: 'Tài chính & Văn phòng',
    location: 'Tòa nhà văn phòng / Chi nhánh giao dịch',
    materials: 'Mặt dựng trắng mờ cao cấp, chữ nổi Mica/Inox sơn xanh dương, biểu tượng đa sắc',
    lighting: 'LED hắt sáng chân chữ trắng lạnh tinh tế',
    description:
      'Phong cách tài chính hiện đại với cụm chữ BSC nổi khối hắt sáng chân đồng đều kết hợp biểu tượng tam sắc vàng – xanh dương – ngọc lục bảo chuẩn nhận diện.',
    accentColor: '#60a5fa',
    image: imgBscSecurities,
  },
  {
    id: 'jimama',
    title: 'Bảng hiệu Gà Rán Jimama',
    client: 'Hệ thống F&B Jimama',
    category: 'F&B & Nhượng quyền',
    location: '575A Nguyễn Ảnh Thủ, P. Tân Thới Hiệp, TP. HCM',
    materials: 'Mặt dựng Alu vàng thương hiệu, logo linh vật 3D nhiều lớp, hộp chữ nổi viền LED',
    lighting: 'LED viền chữ nổi & cụm thẻ món ăn nổi khối bắt mắt ban đêm',
    description:
      'Giải pháp bảng hiệu cửa hàng ăn uống tăng độ nhận diện vỉa hè: màu vàng rực rỡ, linh vật dập nổi 3D nhiều tầng và các cụm menu phụ dễ đọc từ xa.',
    accentColor: '#f59e0b',
    image: imgJimamaChicken,
  },
  {
    id: 'evn-cadivi',
    title: 'Bảng hiệu Showroom Điện EVN & Dây Cáp CADIVI',
    client: 'Công ty TNHH ĐT TM DV Điện EVN',
    category: 'Showroom & Vật tư kỹ thuật',
    location: '1220 Quang Trung, P. Thông Tây Hội, TP. HCM',
    materials: 'Mặt dựng Alu đỏ – trắng phân mảng cong, chữ nổi Mica đỏ, hệ bảng logo đối tác',
    lighting: 'Đèn rọi bảng hiệu công suất cao & chữ nổi hắt chân',
    description:
      'Bố cục chứa lượng thông tin lớn nhưng vẫn mạch lạc nhờ phân khu rõ tên doanh nghiệp, dải 10 thương hiệu đối tác (Cadivi, Philips, Rạng Đông, Panasonic, Schneider) và cụm chữ CADIVI cỡ lớn.',
    accentColor: '#ef4444',
    image: imgEvnCadivi,
  },
  {
    id: 'apag',
    title: 'Bảng hiệu Lam Gỗ Nhựa Phân hiệu Học viện APAG',
    client: 'Phân hiệu Học viện Hành chính & Quản trị công TP. HCM',
    category: 'Giáo dục & Cơ quan',
    location: 'TP. Hồ Chí Minh',
    materials: 'Hệ lam sóng gỗ nhựa ngoài trời khung viền đồng bộ, chữ nổi Mica xanh – đỏ',
    lighting: 'Thanh LED âm khe hắt sáng từ đỉnh bảng xuống toàn bộ bề mặt lam',
    description:
      'Kết hợp lam gỗ nhựa tạo chiều sâu kiến trúc cùng hệ thống đèn LED hắt rọi trên cao, phù hợp sảnh lễ tân, cơ quan hành chính và khuôn viên trường học.',
    accentColor: '#d4a373',
    image: imgApagAcademy,
  },
  {
    id: 'nobland',
    title: 'Bảng hiệu Công ty TNHH Nobland Việt Nam',
    client: 'Nobland Vietnam',
    category: 'Doanh nghiệp & Khu công nghiệp',
    location: 'Khu công nghiệp / Văn phòng đại diện',
    materials: 'Mặt dựng trắng tối giản, chữ nổi đỏ dày cắt CNC tinh xảo',
    lighting: 'LED hắt sáng chân chữ ánh sáng trắng ấm',
    description:
      'Thiết kế tối giản tập trung toàn bộ điểm nhấn vào tên thương hiệu NOBLAND cỡ lớn hắt sáng chân ấm, mang lại diện mạo chuyên nghiệp và chuẩn mực quốc tế.',
    accentColor: '#ef4444',
    image: imgNobland,
  },
];
