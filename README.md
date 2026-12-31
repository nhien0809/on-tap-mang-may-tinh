# Ôn Thi Cùng Khánh Ly 🌸

Web tĩnh ôn thi theo môn. Trang chủ `index.html` chỉ để chọn môn, mỗi môn nằm trong một thư mục riêng.

- `mang-may-tinh/`: Mạng máy tính
  - `index.html`: học lý thuyết 7 chương (68 bài), trong mỗi chương có nút luyện trắc nghiệm của chương đó. Cuối mỗi chương có khối ôn tập: tự kiểm tra và bảng tóm tắt (`data/lythuyet/ontapN.js`)
  - `trac-nghiem.html`: 560 câu theo bài giảng, có giải thích, luyện tập hoặc thi thử, đề tổng hợp
  - `tai-lieu.html`: 618 câu gom từ đề và tài liệu ôn, điểm và sổ câu sai lưu riêng
  - `data/` câu hỏi, `data/lythuyet/` bài học, `data/tailieu/` câu từ tài liệu
- `cpp/`: C++ hướng đối tượng và string trong 3 ngày. 20 bài thực hành nằm ở `data/thuchanh.js` và `labs` trong `ngayN.js`; `js/runner.js` gửi code tới Compiler Explorer (dự phòng Wandbox) để chạy
- `ke-hoach-day-hoc/`: Xây dựng kế hoạch dạy học Tin học. Lí thuyết ở `data/lythuyet/`, trắc nghiệm ở `data/chN.js` (phương án đầu là đáp án đúng), vấn đáp ở `data/vandap.js`, văn bản của Bộ ở `data/vanban.js`. `js/learn.js` chép từ `mang-may-tinh/js/learn.js`, sửa một bên thì xem bên kia
- `css/style.css`, `css/subj.css`, `js/app.js`: dùng chung

Thêm môn mới: tạo thư mục, rồi thêm một thẻ trong danh sách ở `index.html`.

Chạy local: `python -m http.server` rồi mở `http://localhost:8000`.
