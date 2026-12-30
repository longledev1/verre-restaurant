# VERRE — Page-by-Page Architecture & Luxury UX Plan

> Bản thiết kế chi tiết cho 6 trang của template **VERRE**, đảm bảo dùng chung được cho cả **React 19 + Tailwind CSS v4 + Motion** lẫn **Framer Marketplace**.

---

## Global Elements (Dùng chung toàn bộ 6 trang)

### 1. Intro Curtain (Preloader tinh tế — chỉ chạy 1 lần mỗi phiên)
- Màn hình đen Obsidian `#0B0B0C`, hiển thị wordmark `VERRE` giãn chữ rộng + đường kẻ mảnh vàng đồng chạy mượt trong `1.1s` rồi kéo rèm lên mở ra Hero.
- Có công tắc bật/tắt trong `siteConfig.ts` (dev/chủ quán dễ tắt nếu muốn).

### 2. Sticky Glass Header
- **Desktop:** 3 cụm cân đối:
  - Trái: `Menu` · `Spaces` · `Contact` (chữ nhỏ `11px`, uppercase, tracking `0.18em`).
  - Giữa: Wordmark **`VERRE`** (`Cormorant Garamond`, tracking `0.28em`).
  - Phải: `Tue–Sun · 17:30` (ẩn trên màn nhỏ) + nút viền mảnh `Reserve` (hover đổi nền kem `#F5F2EB`, chữ đen).
- **Hiệu ứng:** Trong suốt khi ở đỉnh Hero → chuyển sang nền kính tối mờ `rgba(11,11,12,0.82)` + viền đáy hairline `1px` khi cuộn xuống.
- **Mobile:** Logo `VERRE` + nút `Reserve` + icon menu 2 gạch mảnh mở **Full-screen Obsidian Drawer** với các link serif cỡ lớn (`01 Menu`, `02 Spaces`, `03 Reservations`, `04 Contact`) và địa chỉ/giờ mở cửa ở đáy.

### 3. Giant Editorial Footer
- Đường kẻ hairline `1px` trên cùng.
- **Lưới 3 cột:**
  1. `LOCATION` — 142 Mercer Street, SoHo, New York + link Google Maps.
  2. `HOURS` — Dinner / Wine Bar / Closed Monday.
  3. `NEWSLETTER & CONNECT` — Input gạch chân tối giản (`Email address` + `Subscribe →`) + link Instagram / Press.
- **Đáy trang:** Chữ **`VERRE`** font `Cormorant Garamond` khổng lồ chạy hết bề ngang màn hình (cắt nhẹ mép dưới giống *Nagi* & *Orvelle*) + dòng bản quyền siêu gọn.

---

## Page 1: `/` — HOME PAGE (Trọng tâm tạo ấn tượng Luxury)

Trang chủ được chia thành **7 phần nhịp nhàng**, xen kẽ giữa **không gian tối sâu**, **chuyển động tiết chế**, và **1 mảng kem ấm tương phản** để tạo cảm giác như một cuốn tạp chí ẩm thực cao cấp.

### Section 0 — Cinematic Full-Viewport Hero (`100svh`)
- **Nền:** Ảnh full-bleed bàn ăn ánh nến tối với hiệu ứng zoom siêu chậm (Ken Burns) + lớp phủ vignette tối từ trên & dưới để chữ nổi bật tuyệt đối.
- **Nội dung giữa:**
  - Eyebrow: `SOHO · NEW YORK · EST. 2019`
  - H1 (`Cormorant Garamond Light`, cỡ lớn `clamp(3.2rem, 7vw, 6.8rem)`): **`Fire, Season,`** *`and`* **`Cellar.`** *(chữ `and` in nghiêng Italic màu vàng đồng `#C6A87C`)*
  - Subtitle 1 dòng: *An intimate dining room devoted to wood-fired seasonal cuisine and rare old-world vintages.*
- **Thanh tiện ích sát đáy Hero (3 cột, ngăn bằng đường kẻ hairline):**
  - Trái: Nút chính `Reserve a Table →`
  - Giữa: Đường kẻ dọc ngắn chuyển động nhẹ + chữ `SCROLL`
  - Phải: `TONIGHT'S SEATINGS · 18:00 · 19:30 · 21:00`

### Section 1 — `01 / THE HOUSE` (Tuyên ngôn & Nghệ thuật bếp trưởng)
- **Bố cục 12 cột bất đối xứng (nhiều khoảng thở):**
  - **Trái (5 cột):** Nhãn chương `01 — THE PHILOSOPHY`, tiêu đề serif cỡ lớn *"Restraint on the plate. Warmth in the room."*, đoạn mô tả ngắn, trích dẫn nghiêng của Chef Julian Mercer, và link `Read Our Story →`.
  - **Phải (6 cột, lệch phải):** Ảnh dọc lớn chụp đầu bếp đang trình bày đĩa ăn (có parallax nhẹ khi cuộn) + 1 ảnh vuông nhỏ hơn xếp chồng góc dưới trái (tạo chiều sâu editorial như *Orvelle*) kèm chú thích mảnh.

### Section 2 — `02 / SIGNATURE CURATION` (Dải trình diễn món ăn)
- Lấy cảm hứng từ *Saigon Marina*: 1 băng trưng bày ngang (marquee chậm, dừng khi hover) gồm 4–5 ảnh món ăn & ly rượu vang ánh sáng tối, dưới mỗi ảnh chỉ có tên món + nhóm món (`Bluefin Crudo · Starter`, `Dry-Aged Ribeye · Main`) — sạch, không thừa chữ, kích thích vị giác ngay lập tức.

### Section 3 — `03 / THE MENU` (Thực đơn chia Tab tương tác)
- Lấy cảm hứng từ *Nagi*:
  - Tiêu đề `03 — SEASONAL MENU` + thanh **4 Tab có số đếm món**: `Starters (05)` · `Mains (05)` · `Tasting (02)` · `Cellar (06)` với đường gạch chân vàng đồng trượt mượt (`layoutId`).
  - Danh sách món ngăn cách bằng đường hairline `1px`: tên món serif, badge mảnh `Chef's Pick` / `Vegetarian` (nếu có), 1 dòng nguyên liệu màu đá `#9C968D`, giá căn phải `$26`.
  - Đáy section: `Explore Full Menu →` (sang `/menu`) + `Download PDF Menu`.

### Section 4 — `04 / THE SPACES` (Chuyển đổi không gian & Phòng VIP)
- Lấy cảm hứng từ *Saigon Marina* & *Orvelle*:
  - **Trái:** 3 dòng chọn có đánh số:
    - `01` **The Main Dining Room** *(48 Seats)*
    - `02` **The Wine Cellar** *(14 Guests · Private)*
    - `03` **The Chef's Counter** *(8 Seats)*
  - **Phải:** Khung ảnh lớn tỷ lệ `4:3` crossfade mượt khi bấm/hover từng không gian, kèm mô tả ngắn & link `Inquire Private Dining →` (sang `/spaces`).

### Section 5 — `05 / SAID ABOUT VERRE` (Mảng tương phản màu Kem ấm `#F3EFE7`)
- **Điểm nhấn thị giác đắt giá nhất trang:** Đột ngột chuyển từ nền đen `#0B0B0C` sang nền giấy kem ấm `#F3EFE7` với chữ đen mực `#161513` để phá vỡ sự đơn điệu của dark-mode.
- Trích dẫn báo chí cỡ lớn (`Cormorant Garamond Italic`), bộ chuyển đổi `01 / 03` (`←` / `→`), tên tờ báo, và 1 hàng danh hiệu tối giản ở đáy (`MICHELIN GUIDE LISTED · WINE SPECTATOR AWARD · SOHO DINING 50`).

### Section 6 — `06 / RESERVATIONS` (Form đặt bàn gọn — Quay lại nền Obsidian)
- **Trái:** Tiêu đề `Reserve Your Evening`, 3 khung giờ phục vụ, địa chỉ, số điện thoại, ghi chú `Dress Code: Smart Elegant`.
- **Phải:** Form gạch chân tối giản (Full Name, Guests, Date, **nút chọn khung giờ `18:00 / 19:30 / 21:00`**, Phone/Email, nút `Request Reservation`) kèm trạng thái xác nhận mượt mà (hỗ trợ gắn webhook Telegram/Formspree sẵn).

---

## Page 2: `/menu` — FULL MENU PAGE
- **Header trang:** Tiêu đề `The Seasonal Menu`, nhãn mùa `AUTUMN / WINTER`, mô tả 1 dòng + nút `Download PDF Menu`.
- **Thanh lọc cố định (Sticky bar):** Chuyển tab danh mục (`All`, `Starters`, `Mains`, `Tasting Menu`, `Cellar & Cocktails`) + bộ lọc nhanh `Chef's Pick` / `Vegetarian`.
- **Khối nổi bật cho Tasting Menu:** 2 thẻ viền vàng đồng mảnh so sánh **The Autumn Progression (6 Courses — $165)** và **The Cellar Table (8 Courses — $220)** kèm tùy chọn Wine Pairing.
- **Danh sách đầy đủ 18 món** chia mục rõ ràng + ghi chú dị ứng thực phẩm ở đáy + CTA `Reserve a Table`.

---

## Page 3: `/spaces` — SPACES & PRIVATE DINING
- **Header trang:** `Spaces & Private Dining` + đoạn dẫn ngắn về tổ chức tiệc riêng & tiếp khách.
- **3 khối so le (Ảnh lớn – Thông tin):** Trình bày chi tiết `Main Dining Room`, `The Wine Cellar`, `The Chef's Counter`, mỗi khối có bảng thông số 3 ô (`Capacity`, `Atmosphere`, `Best For`).
- **Form yêu cầu tiệc riêng (Private Inquiry):** Tên, Email/SĐT, Ngày dự kiến, Số lượng khách, Chọn không gian mong muốn, Ghi chú thực đơn.

---

## Page 4: `/reservations` — DEDICATED RESERVATIONS PAGE
- **Bố cục chia đôi 50/50 (Desktop):**
  - **Trái (Sticky):** Ảnh ánh nến moody + thông tin Giờ mở cửa, Chính sách giữ bàn 15 phút, Quy định hủy bàn, Dress Code (`Smart Elegant`).
  - **Phải:** Form đặt bàn đầy đủ (Số khách `1–10+`, Ngày, Chọn khung giờ dạng pill, Dịp đặc biệt: *None / Anniversary / Birthday / Business*, Ghi chú dị ứng, Thông tin liên hệ) + màn hình xác nhận đẹp sau khi gửi.

---

## Page 5: `/contact` — CONTACT & LOCATION
- **Header trang:** `Visit & Connect` + tọa độ GPS (`40.7243° N, 74.0005° W`).
- **Lưới 2 cột:**
  - Trái: Địa chỉ, Giờ mở cửa, 3 email phòng ban (`Reservations`, `Private Events`, `Press & Careers`), Số điện thoại.
  - Phải: Form nhắn tin liên hệ gọn (Name, Email, Topic, Message).
- **Phần dưới:** Khung bản đồ dark-mode (nhúng bản đồ hoặc ảnh map tối giản kèm nút `Open in Google Maps →`) + ảnh mặt tiền nhà hàng.

---

## Page 6: `/404` — CUSTOM 404 PAGE *(Bắt buộc khi nộp Framer Marketplace)*
- Nền đen Obsidian toàn màn hình, chữ `404` serif mờ cỡ lớn phía sau, dòng chữ *"This table isn’t set yet."* và nút duy nhất `Return to Verre →`.

---

## Quy tắc hiệu ứng (Motion Guidelines — Sang, không rối)
- Dùng `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out mượt kiểu editorial, không dùng bounce/nhún nhảy).
- Reveal nhẹ nhàng theo trục Y (`16px–24px` + opacity `0 → 1`), `once: true`.
- Tôn trọng `prefers-reduced-motion` cho accessibility.
