---
name: vn-thu-tuc-ly-lich-tu-phap-vneid
description: >-
  Kích hoạt khi: Cá nhân hoặc nhân sự doanh nghiệp cần Phiếu Lý lịch tư pháp số 1 (xin việc, giấy phép lao động, hành nghề) hoặc số 2 (định cư, visa, thủ tục đặc thù). Hướng dẫn quy trình đăng ký cấp Phiếu Lý lịch tư pháp số 1 và số 2 trực tuyến qua ứng dụng VNeID hoặc Cổng Dịch vụ công, kiểm tra mục đích sử dụng và thời hạn trả kết quả. Đầu ra: Chọn đúng loại Phiếu số 1 hoặc số 2.
---

# Hướng dẫn Thủ tục Xin Cấp Phiếu Lý lịch Tư pháp Trực tuyến qua VNeID và Dịch vụ công

> **Nhóm chuyên môn:** Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính | **Repository:** `vbc-official/vn-thu-tuc-ly-lich-tu-phap-vneid`

## 1. Khi nào kích hoạt
- Cá nhân hoặc nhân sự doanh nghiệp cần Phiếu Lý lịch tư pháp số 1 (xin việc, giấy phép lao động, hành nghề) hoặc số 2 (định cư, visa, thủ tục đặc thù).
- Muốn thực hiện hoàn toàn trực tuyến không cần xếp hàng nộp bản giấy.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Luật Lý lịch tư pháp số 28/2009/QH12.
- Quy trình thí điểm/triển khai cấp Phiếu Lý lịch tư pháp trên ứng dụng VNeID.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại phiếu cần xin** | Phiếu Lý lịch tư pháp số 1 hoặc Phiếu Lý lịch tư pháp số 2. |
| **Thông tin cư trú** | Địa chỉ thường trú hiện tại và lịch sử nơi cư trú từ đủ 14 tuổi. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Xác định đúng loại Phiếu số 1 hay số 2
  - Chọn Phiếu số 1 cho mục đích xin việc, cấp Work Permit, bổ sung hồ sơ doanh nghiệp.
  - Chọn Phiếu số 2 chỉ khi cơ quan yêu cầu đích danh (thủ tục nước ngoài/tố tụng).

### Bước 2: Kê khai trên VNeID và theo dõi nhận bản điện tử
  - Đăng nhập VNeID mức 2 -> Thủ tục hành chính -> Cấp Phiếu Lý lịch tư pháp.
  - Kiểm tra kỹ thông tin nhân thân, thanh toán lệ phí trực tuyến và nhận bản điện tử trên VNeID.

## 5. Công thức & Quy tắc kiểm soát
- Phiếu số 2 không được ủy quyền cho người khác làm thay theo quy định pháp luật.
- Thời hạn cấp thông thường không quá 10 ngày làm việc (15 ngày nếu cần xác minh phức tạp).

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Kê khai nhầm Phiếu số 1 thành số 2 hoặc thiếu thông tin quá trình cư trú làm chậm xác minh.
- [!] Quên thanh toán lệ phí sau khi gửi tờ khai.

### Checklist đầu ra bắt buộc
- [ ] Chọn đúng loại Phiếu số 1 hoặc số 2
- [ ] Hoàn tất kê khai VNeID, thanh toán lệ phí và lưu mã hồ sơ
