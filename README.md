# BẢNG THEO DÕI TRỰC TUYẾN – THI ĐUA KHỐI 12 (80 HỌC SINH)

Phần mềm Web tĩnh miễn phí 100% chạy trực tiếp trên **GitHub Pages**, phục vụ sáng kiến kinh nghiệm công tác chủ nhiệm lớp 12 tại **Trường Phổ thông Năng khiếu Thể thao Đồng Nai** (Năm học 2026 – 2027).

## Tính năng chính
- **Quản lý trọn vẹn 80 học sinh khối 12:** 12A1 (26 em), 12A2 (27 em), 12A3 (27 em), chia 4 tổ/lớp.
- **3 trụ cột chấm điểm tự động:**
  1. **Quản lý nghỉ học đặc thù VĐV:** Có mặt, Nghỉ có phép, Vắng tập huấn/thi đấu có QĐ (miễn trừ + bật cờ nhắc gửi bài ôn thi TN THPT), Đi trễ / Nghỉ không phép.
  2. **Thực hiện nội quy nhà trường:** Điểm thưởng thực hiện tốt (+2đ đến +5đ), thưởng chuỗi 3 tuần; điểm trừ lỗi nhẹ/nặng (-2đ đến -10đ).
  3. **Thi đua trong học tập:** Phát biểu (+2đ), Điểm >= 8,0 (+3đ), Kèm bạn VĐV đi thi đấu về (+5đ); thiếu bài tập (-3đ).
- **Minh bạch tuyệt đối:** Lịch sử chấm điểm (Audit Trail) ghi rõ người cập nhật, thời gian, lý do; đồng bộ qua `data.js` lên GitHub để tạo **Git Commit Audit Trail**.
- **Tra cứu Phụ huynh & Huấn luyện viên:** Nhập mã học sinh (VD: `12A1-01`) để xem tình hình chuyên cần và cảnh báo đỏ khi điểm < 80.
- **Chế độ trình chiếu Tivi (Dark Mode)** & **Xuất Excel (CSV)** chỉ với 1 lần nhấn.

## Hướng dẫn đưa lên GitHub Pages trong 3 phút
1. Đăng nhập [github.com](https://github.com) → chọn **New repository** (đặt tên ví dụ `thi-dua-khoi-12`, chọn **Public**).
2. Chọn **Add file → Upload files**, kéo thả toàn bộ 4 tệp (`index.html`, `style.css`, `app.js`, `data.js`) và nhấn **Commit changes**.
3. Vào **Settings → Pages** → ở mục **Branch** chọn `main` và thư mục `/ (root)` → nhấn **Save**.
4. Chờ 1 phút, GitHub sẽ cấp đường dẫn web chính thức dạng `https://<ten-tai-khoan>.github.io/thi-dua-khoi-12/` để chạy trên máy tính, điện thoại và tivi lớp học.

## Lưu ý bảo mật & thay danh sách thật
- Mã PIN đăng nhập chế độ Chấm điểm mặc định là `1234` (có thể đổi trong dòng `adminPin` của tệp `data.js`).
- Để thay tên thật của 80 học sinh, mở tệp `data.js` trực tiếp trên GitHub (nhấn biểu tượng cây bút ✏️), sửa tên ở danh sách `INITIAL_STUDENTS` và nhấn **Commit changes**.
