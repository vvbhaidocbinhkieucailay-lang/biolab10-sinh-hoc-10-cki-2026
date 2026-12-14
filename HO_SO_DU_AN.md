# Hồ sơ Dự án: BioLab 10 — Trang Web Ôn tập Khoa học Cuối kỳ I (Sinh học 10)

**Năm học:** 2026–2027 · **Phạm vi:** Sinh học 10 (SGK Kết nối tri thức với cuộc sống), Bài 5–13 (gắn trong cấu trúc ma trận Bài 1–13)  
**Cập nhật:** 14/12/2026

## 1. Mục tiêu & Đối tượng sử dụng
- Xây dựng không gian ôn tập khoa học trực quan, không cần cài đặt thư viện ngoài (chạy bằng HTML/CSS/JS thuần).
- Giúp học sinh lớp 10 luyện tập đúng theo **Ma trận & Bảng đặc tả đề kiểm tra Cuối kỳ I (45 phút – 10,0 điểm)**, nắm vững **10 câu Tự luận trọng tâm (cập nhật 12/12/2026)** và hiểu bản chất cơ chế qua **4 Phòng thí nghiệm ảo tương tác**.

## 2. Cấu trúc gói hồ sơ `.zip`
- `app/`: Toàn bộ mã nguồn ứng dụng web (`index.html`, `styles.css`, `data.js`, `labs.js`, `app.js`, `HO_SO_DU_AN.md`, `CHAY_LOCAL.bat`).
- `du_lieu_json/`: Dữ liệu đã tách cấu trúc JSON (`topics.json`, `essay_10.json`, `review_60.json`, `matrix_practice_25.json`, `practice_bank_65.json`, `mock_exams.json`, `flashcards_18.json`) phục vụ kiểm tra chéo và tái sử dụng.
- `doi_chieu/`: Các tài liệu gốc của dự án dùng để đối chiếu:
  - `AGENTS.md`: Quy ước dự án và lưu ý thuật ngữ giáo viên.
  - `MA TRAN KTDG CUOI KI I SH10_26-27.pdf` và `.doc`: Ma trận & Bảng đặc tả trường.
  - `On_tap_10_cau_tu_luan_Sinh_hoc_10_CKI.docx`: Bộ 10 câu tự luận chuẩn hóa (12/12/2026).
  - `De_cuong_SH10_CKI_Bai_5_den_13_2026-2027.docx`: Đề cương tổng hợp Bài 5–13.
  - `NHCH SINH 10 - CK1 (2627)- DA_DIEUCHINH.docx`: Ngân hàng câu hỏi gốc (nguồn đối chiếu phần I Tự luận).
  - `Doi_chieu_ma_tran_va_dap_an_60_cau_Sinh10.md`: Bảng truy nguồn bộ 60 câu nhiều lựa chọn.
- `SHA256SUMS.txt`: Bảng mã kiểm tra toàn vẹn SHA-256 cho toàn bộ tệp trong gói.

## 3. Các phân hệ chức năng chính trong `app/`
1. **Tổng quan & Ma trận (`tab-dashboard`)**: Tóm tắt cấu trúc đề 45 phút (40% NB – 30% TH – 30% VD), bảng phân bổ theo bài và Checklist 6 nhóm năng lực cốt lõi.
2. **Lý thuyết & Khám phá Tế bào tương tác (`tab-theory`)**: Hệ thống bảng biểu Bài 5–13 kèm mô hình SVG tương tác cho phép nhấp vào từng bộ phận của Tế bào Nhân sơ, Ti thể & Lục lạp, và kéo thanh trượt nhiệt độ quan sát vai trò bộ đệm của Cholesterol trên màng sinh chất.
3. **Phòng Thí nghiệm Ảo (`tab-biolab`)**:
   - *Lab 1 (Thẩm thấu & Co nguyên sinh)*: Thanh trượt nồng độ chất tan ngoại bào và 5 tình huống cài sẵn (kể cả Câu 8 Ngâm mơ với đường, Câu 9 Bón quá nhiều phân, Câu 10 Đất xâm nhập mặn).
   - *Lab 2 (Kính hiển vi & Nhuộm Gram)*: Chuyển vật kính `4× / 10× / 40×`, minh họa hiện tượng mất mẫu khi lệch tâm ở `40×`, nút căn giữa và tiêu bản biểu bì hành tím, nhuộm Gram (`+` / `−`), tế bào niêm mạc miệng.
   - *Lab 3 (Động học Enzyme)*: Vẽ đồ thị Canvas thời gian thực theo Nhiệt độ (`0–85°C`), `pH` (`1–12`) và nồng độ cơ chất `[S]` cho Pepsin, Amylase, Trypsin.
   - *Lab 4 (Dấu vân tay DNA & Khẩu phần)*: Bài toán xác định huyết thống theo băng locus STR và máy tính cân đối dinh dưỡng.
   - *18 Flashcard 3D*: Lật thẻ ghi nhớ theo từng chủ đề.
4. **10 Câu Tự luận Tủ (`tab-essays`)**: Bám nguyên văn từ khóa và quy ước đối chiếu trong `AGENTS.md` (như `"màng ngoài (vỏ nhầy)"`, `"vùng nhân"`, `"gần như đồng thời"`, `"có thể chết hàng loạt"`, `"những giống cây đó"`), có chế độ ẩn đáp án tự nhẩm và bộ chấm từ khóa tự động.
5. **Ngân hàng Trắc nghiệm (`tab-practice`)**: Luyện bộ 60 câu theo 12 vị trí đặc tả (I.1–I.12), bộ 25 câu đặc tả và bộ 65 câu luyện theo bài (nhiều lựa chọn, Đúng/Sai, trả lời ngắn, tự luận).
6. **Thi thử 45 phút (`tab-exam`)**: 2 đề thi thử đủ 4 phần với đồng hồ đếm ngược 45 phút, bảng điều hướng câu hỏi, đánh dấu xem lại và tự chấm thang điểm Phần IV.
7. **Câu sai & Phân tích (`tab-review`)**: Thống kê tỉ lệ đúng theo bài và theo mức độ nhận thức (NB/TH/VD), xuất tệp sao lưu JSON và hàng đợi làm lại câu sai.

## 4. Hướng dẫn chạy nhanh
- **Cách 1 (Khuyên dùng – Windows):** Giải nén gói `.zip`, mở thư mục `app/` và nhấp đúp vào `CHAY_LOCAL.bat` (yêu cầu máy có Python 3) để khởi chạy máy chủ cục bộ tại `http://127.0.0.1:8765/`.
- **Cách 2 (Mở trực tiếp):** Mở tệp `app/index.html` trực tiếp bằng trình duyệt Chrome, Edge hoặc Firefox (các tệp JS dùng thẻ `<script>` chuẩn nên chạy được ngay cả không cần máy chủ).
