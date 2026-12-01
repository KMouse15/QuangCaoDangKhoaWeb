# Công ty TNHH Quảng Cáo Đăng Khoa — Website Giới Thiệu 3D

Website giới thiệu năng lực thiết kế & thi công bảng hiệu quảng cáo theo phong cách tối màu 3D hiện đại, xây dựng với **React**, **Vite**, **Three.js** (`@react-three/fiber`, `@react-three/drei`), **GSAP (ScrollTrigger)** và **Lenis**.

- **Xem demo trực tuyến (GitHub Pages):** `https://kmouse15.github.io/QuangCaoDangKhoaWeb/`

## Cấu trúc nội dung

1. **Khu vực trải nghiệm 3D (`0% – 100%` cuộn):**
   - **0% – 30%:** Logo 3D Đăng Khoa xoay quanh trục giữa, nghiêng nhẹ theo chuột, kết hợp hạt sáng và kim tuyến bay từ dưới lên khi cuộn xuống.
   - **30% – 100%:** Vòng tròn 8 bảng hiệu 3D xoay mượt theo cuộn (hover nhô ra, click mở modal chi tiết công trình + yêu cầu tư vấn), kèm dải **Thương hiệu đối tác** chạy ngang từ trái sang phải.
2. **Phần 6 hạng mục công trình minh họa:** Lưới 6 khung ảnh công trình độc lập bên dưới để dễ thay thế bộ ảnh thực tế mới.
3. **Phần bảng hiệu thực tế chạy từng tấm:** Hàng ngang độc lập trình chiếu tuần tự từng mẫu bảng hiệu.
4. **Footer đa cột & Modal báo giá:** Thông tin dịch vụ, quy trình làm việc, liên hệ nhanh và biểu mẫu nhận báo giá.

## Chạy trên máy khác

```bash
git clone https://github.com/KMouse15/QuangCaoDangKhoaWeb.git
cd QuangCaoDangKhoaWeb
npm install
npm run dev
```

## Tùy chỉnh nội dung nhanh

- Thông tin công ty, hotline/Zalo, nội dung footer: `src/data/siteConfig.ts`
- Danh sách ảnh bảng hiệu trong vòng tròn 3D & dải chạy từng tấm: `src/data/signboards.ts`
- 6 ảnh công trình minh họa: `src/data/showcaseGallery.ts`
- Danh sách thương hiệu đối tác chạy ngang: `src/data/partners.ts`
