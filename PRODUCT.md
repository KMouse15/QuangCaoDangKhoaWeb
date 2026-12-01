# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React, Vite, Three.js (`@react-three/fiber`, `@react-three/drei`), GSAP (`ScrollTrigger`), and Lenis (explicitly specified by the user).

## Users

Chủ doanh nghiệp, quản lý chuỗi F&B, spa/thẩm mỹ viện, showroom và khối doanh nghiệp/nhà máy tại Việt Nam đang tìm đơn vị thiết kế & thi công bảng hiệu quảng cáo trọn gói, thẩm mỹ cao và đúng tiến độ.

## Product Purpose

Website giới thiệu năng lực thiết kế & thi công bảng hiệu quảng cáo của **Công ty TNHH Quảng Cáo Đăng Khoa**, mang lại trải nghiệm 3D cuộn mượt theo 3 giai đoạn để khách hàng trực quan hóa chất lượng công trình thực tế và chuyển đổi thành yêu cầu tư vấn / báo giá làm bảng hiệu.

## Positioning

Trình diễn trực tiếp các công trình bảng hiệu đa ngành nghề (từ doanh nghiệp lớn, chứng khoán, nhà máy đến spa & F&B) trong không gian studio 3D tối màu cân bằng ánh sáng, kết hợp logo 3D thương hiệu Đăng Khoa và hình ảnh người đại diện / chuyên gia dẫn hướng trực tiếp tới hành động nhận báo giá.

## Operating Context

- Trải nghiệm desktop và mobile trên trình duyệt hiện đại hỗ trợ WebGL.
- Cuộn trang liên tục từ 0% đến 100% (Lenis + GSAP ScrollTrigger) điều khiển trực tiếp camera/vật thể 3D, kèm thanh tiến độ cuộn mảnh và nút nhảy nhanh giữa 3 giai đoạn.
- Cấu trúc dữ liệu tách biệt, dễ dàng thay thế ảnh bảng hiệu trong `assets/`, cập nhật thông tin công trình, thông tin liên hệ, hoặc thả file `.glb` nhân vật để sử dụng thay cho ảnh 2.5D tách nền.

## Capabilities and Constraints

- 3 giai đoạn theo tiến độ cuộn:
  - 0%–25%: Logo 3D Công ty TNHH Quảng Cáo Đăng Khoa ở trung tâm, xoay trục giữa, nghiêng theo chuột, thu nhỏ/mờ dần qua mốc 25%.
  - 25%–72%: Vòng tròn 3D gồm 8 bảng hiệu từ `assets/` chia đều góc (`360° / N`), xoay theo tiến độ cuộn; hover nhô ra & sáng rõ; click mở thẻ/modal chi tiết công trình + nút yêu cầu tư vấn.
  - 72%–100%: Nhân vật chuyên gia/người ba trượt từ bên phải vào khung nhìn, tư thế chỉ tay sang trái (hỗ trợ model `.glb` hoặc ảnh 2.5D tách nền có parallax chiều sâu theo chuột), bên trái hiển thị thông điệp chốt hạ và CTA `"Nhận báo giá làm bảng hiệu"` ngay tại hướng ngón tay chỉ.
- Ràng buộc trung thực: Không bịa đặt số liệu khách hàng, chứng nhận hay thông số kỹ thuật thương mại chưa được xác nhận; các thông số liên hệ/hotline mẫu (nếu dùng trong modal tư vấn) phải được đặt rõ ràng trong file cấu hình để chủ sở hữu thay bằng số thật trước khi xuất bản.

## Brand Commitments

- Tên công ty: **Công ty TNHH Quảng Cáo Đăng Khoa**
- Logo gốc: `assets/logocty.jpg` (khung tam giác xanh dương, chữ DK đỏ kết hợp lá xanh).
- Bảng màu không gian 3D: Nền tối hiện đại `#0b0d10` đến `#14171d`, hạt sáng/bụi mịn chuyển động nhẹ, ánh sáng studio cân bằng.

## Evidence on Hand

8 ảnh công trình bảng hiệu thực tế trong `assets/`:
1. `assets/Gemini_Generated_Image_3bj4pv3bj4pv3bj4.png` — Betrimex (Công ty CP Xuất Nhập Khẩu Bến Tre)
2. `assets/Gemini_Generated_Image_975v4z975v4z975v (1).png` — Aimee Skinlab (Chăm Da Chuẩn Y Khoa)
3. `assets/Gemini_Generated_Image_d5birnd5birnd5bi.png` — Vinamilk EST 1976
4. `assets/Gemini_Generated_Image_daw158daw158daw1.png` — BSC – BIDV Securities JSC
5. `assets/Gemini_Generated_Image_g96g83g96g83g96g.png` — Gà Rán Jimama
6. `assets/Gemini_Generated_Image_huosfphuosfphuos.png` — EVN / Dây Cáp Điện CADIVI
7. `assets/Gemini_Generated_Image_mipzajmipzajmipz.png` — APAG (Phân hiệu Học viện Hành chính và Quản trị công tại TP. HCM)
8. `assets/Gemini_Generated_Image_q36cl4q36cl4q36c.png` — Nobland Vietnam (Công ty TNHH Nobland Việt Nam)

## Product Principles

1. **Vật thể 3D dẫn dắt, giao diện lùi lại:** Không gian studio tối màu tôn tối đa ánh sáng chân chữ và chất liệu bảng hiệu, HUD gọn nhẹ.
2. **Chuyển động có mục đích theo cuộn:** Mọi chuyển động 3D gắn chặt với tiến độ cuộn 0%–100% và phản hồi chuột tinh tế, mượt mà cả trên desktop lẫn mobile.
3. **Dễ thay thế nội dung & tài sản:** Toàn bộ danh sách bảng hiệu, cấu hình công ty, model `.glb`/ảnh 2.5D nhân vật tập trung trong module dữ liệu rõ ràng.
4. **Chuyển đổi tự nhiên:** Từ chiêm ngưỡng công trình trong vòng tròn 3D đến yêu cầu tư vấn theo từng mẫu hoặc nhận báo giá trọn gói ở giai đoạn cuối.
