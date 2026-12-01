---
name: Công ty TNHH Quảng Cáo Đăng Khoa
description: Không gian triển lãm 3D tối màu giới thiệu năng lực thiết kế & thi công bảng hiệu quảng cáo trọn gói.
colors:
  studio-void: "#0b0d10"
  studio-slate: "#14171d"
  panel-obsidian: "#11141a"
  card-graphite: "#161a22"
  ink-primary: "#f3f4f6"
  ink-secondary: "#c0c6d1"
  ink-muted: "#8b93a2"
  accent-brass: "#e4b86b"
  accent-brass-hover: "#f0c982"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Be Vietnam Pro, sans-serif"
    fontSize: "clamp(1.85rem, 3.8vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, Be Vietnam Pro, sans-serif"
    fontSize: "clamp(1.65rem, 3.1vw, 2.55rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, Be Vietnam Pro, sans-serif"
    fontSize: "clamp(1.1rem, 2vw, 1.4rem)"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(0.9rem, 1.2vw, 1rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "18px"
  pill: "999px"
spacing:
  xs: "0.35rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "1.6rem"
components:
  button-primary:
    backgroundColor: "{colors.accent-brass}"
    textColor: "{colors.studio-void}"
    rounded: "{rounded.md}"
    padding: "0.86rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-brass-hover}"
  button-secondary:
    backgroundColor: "{colors.card-graphite}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "0.68rem 1.15rem"
  button-ghost:
    backgroundColor: "{colors.panel-obsidian}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "0.86rem 1.25rem"
---

# Design System: Công ty TNHH Quảng Cáo Đăng Khoa

## Overview

**Creative North Star: "Studio Ánh Sáng Bảng Hiệu"**

Giao diện được xây dựng như một phòng trưng bày 3D tối màu nơi ánh sáng studio chiếu trực tiếp lên logo 3D thương hiệu Đăng Khoa, vòng tròn 8 công trình bảng hiệu thực tế và nhân vật đại diện dẫn hướng tới hành động nhận báo giá. Các lớp giao diện HTML lùi về rìa màn hình với nền tối đặc và viền mảnh để nhường toàn bộ sân khấu trung tâm cho vật thể WebGL.

**Key Characteristics:**
- Nền studio tối chuyển từ `#0b0d10` đến `#14171d` kết hợp bụi sáng chuyển động nhẹ.
- Sắc vàng đồng `#e4b86b` gợi ánh sáng LED hắt chân chữ nổi Inox, giữ vai trò điểm nhấn duy nhất cho CTA và chỉ báo tiến độ.
- Toàn bộ chuyển động gắn trực tiếp với tiến độ cuộn 0%–100% qua Lenis và GSAP ScrollTrigger.

## Colors

Bảng màu tập trung vào dải trung tính tối sâu của studio kết hợp một sắc nhấn vàng đồng ấm duy nhất.

### Primary
- **Warm Brass LED** (`#e4b86b`): Nút hành động chính (`Nhận báo giá làm bảng hiệu`, `Xem vòng công trình 3D`), trạng thái active của thanh nhảy nhanh và thanh tiến độ cuộn.
- **Warm Brass Hover** (`#f0c982`): Trạng thái hover của nút chính.

### Neutral
- **Studio Void** (`#0b0d10`): Nền sâu nhất của viewport và màu chữ trên nền nút vàng đồng.
- **Studio Slate** (`#14171d`): Điểm sáng chân trời phía trên của không gian studio.
- **Panel Obsidian** (`#11141a`): Nền của modal và thanh điều hướng nổi.
- **Card Graphite** (`#161a22`): Nền khung bảng hiệu 3D, ô nhập liệu và thẻ thông số kỹ thuật.
- **Ink Primary** (`#f3f4f6`): Tiêu đề và nội dung chính.
- **Ink Secondary** (`#c0c6d1`): Mô tả phụ và thông số quy cách vật liệu.
- **Ink Muted** (`#8b93a2`): Nhãn phụ, chỉ số phần trăm cuộn và chú thích địa chỉ.

### Named Rules
**The Brass Restraint Rule.** Sắc vàng đồng `#e4b86b` chỉ dùng cho nút hành động chính, chỉ số giai đoạn đang hoạt động và điểm nhấn trạng thái — không dùng làm nền mảng lớn hay chữ trang trí.

## Typography

**Display Font:** `Bricolage Grotesque`, `Be Vietnam Pro`, sans-serif
**Body Font:** `Be Vietnam Pro`, system-ui, sans-serif

**Character:** Kết hợp nét hình học hiện đại giàu cá tính của `Bricolage Grotesque` cho tiêu đề với `Be Vietnam Pro` tối ưu dấu tiếng Việt ở cỡ chữ đọc và biểu mẫu.

### Hierarchy
- **Display** (`700`, `clamp(1.85rem, 3.8vw, 3.2rem)`, `1.08`): Tiêu đề chính tên công ty ở Giai đoạn 1.
- **Headline** (`700`, `clamp(1.65rem, 3.1vw, 2.55rem)`, `1.12`): Thông điệp chốt hạ ở Giai đoạn 3 và tiêu đề modal.
- **Title** (`700`, `clamp(1.1rem, 2vw, 1.4rem)`, `1.2`): Tên khách hàng trong thanh thông tin công trình Giai đoạn 2.
- **Body** (`400`, `clamp(0.9rem, 1.2vw, 1rem)`, `1.6`): Mô tả dịch vụ, tối đa `52ch–54ch`.
- **Label** (`500`, `0.82rem`, `1.3`): Nhãn điều hướng giai đoạn, nhãn input và bộ đếm tiến độ.

## Layout

Khung cảnh 3D cố định toàn màn hình (`100dvh`) chạy trên đường cuộn ảo `460vh` chia theo 3 giai đoạn: `0%–25%` (Thương hiệu), `25%–72%` (Công trình), `72%–100%` (Báo giá). Trên desktop (`>= 768px`), nội dung văn bản neo về bên trái để giữ vùng trung tâm và bên phải thông thoáng cho vật thể 3D; trên mobile (`< 768px`), vật thể 3D nâng lên nửa trên khung dọc và khối nội dung neo gọn phía trên thanh chuyển giai đoạn dưới đáy.

## Elevation & Depth

Chiều sâu được tạo bởi ánh sáng studio 3D kết hợp bóng đổ có độ lệch dọc rõ ràng cho các lớp nổi HTML (`0 20px 44px rgba(0, 0, 0, 0.5)` cho dock, `0 32px 72px rgba(0, 0, 0, 0.65)` cho modal) và đường viền mảnh `1px solid rgba(255, 255, 255, 0.1)`.

## Shapes

Bo góc kiến trúc nhất quán từ `8px` (logo badge), `10px` (nút & ô nhập liệu), `14px–18px` (dock & modal) đến `999px` (thanh chuyển giai đoạn và nút hotline).

## Components

### Buttons
- **Shape:** Bo góc `10px`.
- **Primary:** Nền `#e4b86b`, chữ `#0b0d10`, padding `0.86rem 1.4rem` (và `0.98rem 1.65rem` cho CTA chính Giai đoạn 3).
- **Hover / Focus:** Chuyển nền sang `#f0c982`, nhấc nhẹ `translateY(-1px)`, vòng focus `2px solid #e4b86b` với `outline-offset: 3px`.
- **Secondary / Ghost:** Nền `#161a22` viền vàng đồng mờ `rgba(228, 184, 107, 0.42)` hoặc `#11141a` viền `rgba(255, 255, 255, 0.1)`.

### Cards / Containers
- **Corner Style:** `14px` (dock Giai đoạn 2) và `16px–18px` (khối chốt hạ Giai đoạn 3 & modal).
- **Background:** `rgba(17, 20, 26, 0.92)` hoặc `#11141a`.
- **Border:** `1px solid rgba(255, 255, 255, 0.1)`.

### Inputs / Fields
- **Style:** Nền `#161a22`, viền `1px solid rgba(255, 255, 255, 0.1)`, bo góc `10px`, padding `0.72rem 0.88rem`.
- **Focus:** Đổi viền sang `#e4b86b`.

### Navigation
Thanh nhảy nhanh 3 giai đoạn dạng viên thuốc cố định ở đáy màn hình (`#11141a`, viền mảnh `rgba(255,255,255,0.1)`), kết hợp thanh tiến độ cuộn mảnh 3px bên cạnh phải hiển thị phần trăm thực tế.

## Do's and Don'ts

### Do:
- **Do** giữ lớp HUD có `pointer-events: none` trên vùng trống để người dùng rê chuột và click trực tiếp vào bảng hiệu trong không gian 3D.
- **Do** nạp đầy đủ subset tiếng Việt cho `Bricolage Grotesque` và `Be Vietnam Pro` qua `/fonts/`.

### Don't:
- **Don't** đặt nhãn kicker/eyebrow nhỏ phía trên tiêu đề chính.
- **Don't** đánh số thứ tự (`01 / 02 / 03`) cho các nút chuyển giai đoạn hoặc tiêu đề.
- **Don't** thêm chữ chuyển sắc (gradient text) hay hiệu ứng glassmorphism làm mờ nền quá mức che khuất vật thể 3D.
