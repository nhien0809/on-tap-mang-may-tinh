// Ôn tập cuối chương 2. Định dạng xem ontap1.js, hàm R và Q ở js/figs2.js.
// Không ghi pools thì web tự bốc mỗi bài 1 câu từ quiz của bài + more + extra; bài nào có trong twice thì bốc 2 câu.
(function () {
  const { R } = window.LK, S = (from, ...rows) => ({ from, rows });
  window.LESSONS.find((c) => c.id === 2).review = {
    id: "on2", review: true, title: "Ôn tập chương 2",
    sheet: [
      S("2.1", ["HTTP", "Giao thức truyền siêu văn bản: client gửi Request, server trả Response."], ["Cổng và tầng dưới", "Cổng 80, chạy trên TCP. Riêng HTTP/3 chạy trên UDP."]),
      S("2.2", ["Stateless", "Hủy kết nối xong là hai bên quên nhau. Mọi phiên bản HTTP đều vậy."], ["Cookie", "File nhỏ dưới 4KB, server tạo, client giữ rồi gửi kèm ở lần sau."], ["HTTP/1.0 và 1.1", "1.0: mỗi cặp Request-Response một kết nối. 1.1 và 2: một kết nối cho nhiều cặp."]),
      S("2.3", ["Cấu trúc thông điệp", "Dòng đầu (Request Line hoặc Status Line), các Header, dòng trống, Body."], ["HTTPS", "HTTP + SSL hoặc TLS, cổng 443, chậm hơn một chút."]),
      S("2.4", ["DNS", "Đổi tên miền sang địa chỉ IP."], ["gTLD và ccTLD", "gTLD dùng chung: .com, .edu. ccTLD là mã quốc gia 2 ký tự: .vn, .jp."], [".edu trong hnue.edu.vn", "Cấp hai, vì đứng cuối là .vn. Tên miền đọc từ phải sang trái."]),
      S("2.5", ["Thứ tự hỏi", "Local Name Server, Root Name Server, máy chủ .vn, rồi trả kết quả về."], ["Recursive query", "Truy vấn đệ quy: không biết thì đi hỏi giùm rồi trả lời."], ["Cổng DNS và số hệ thống gốc", "Cổng 53. Có 13 hệ thống Root Name Server."]),
      S("2.6", ["Đường đi của thư", "Máy A, mail server của A, mail server của B, máy B."], ["SMTP", "Đẩy thư đi, cổng 25, chạy TCP. Không dùng để nhận thư."]),
      S("2.7", ["POP3", "Tải thư về máy, mặc định xóa trên server. Cổng 110."], ["IMAP", "Thư ở lại server, đồng bộ nhiều máy. Cổng 143, bản mã hóa IMAPS cổng 993."], ["Webmail", "Dùng HTTP để gửi và đọc. SMTP chỉ lo chặng giữa hai mail server."]),
      S("2.8", ["OTT", "Nội dung tới thẳng người dùng qua Internet mở, không qua ISP. Netflix, YouTube, Zalo."], ["IPTV", "Mạng riêng của nhà cung cấp, có thiết bị giải mã. MyTV."]),
      S("2.9", ["VoIP", "Truyền tiếng nói bằng chuyển mạch gói, thay cho chuyển mạch kênh analog."], ["SIP và RTP", "SIP mở, giữ, đóng cuộc gọi, thay cho H.323. RTP chở tiếng nói."]),
      S("2.10", ["Streaming và Progressive", "Streaming: vừa tải vừa xem. Progressive: tải xong mới xem."], ["Các bước", "Nén, chia frame, truyền, giải mã, hiển thị."], ["Tốc độ tối thiểu", "SD 2 Mbps, HD 5 Mbps, Ultra HD 9 Mbps."])
    ],
    recall: [
      R("Bạn gõ www.hnue.edu.vn rồi Enter. Hai giao thức nào chạy lần lượt, mỗi cái làm gì?", "DNS đổi tên miền ra địa chỉ IP trước, rồi HTTP (hoặc HTTPS) tải trang web về.", [["Hai giao thức, đúng thứ tự", ["dns", "http|https"], 2], ["DNS làm gì", ["ip|phân giải|tên miền"]], ["HTTP làm gì", ["trang|tải|web|siêu văn bản"]]], { from: ["2.1", "2.5"], order: 1 }),
      R("Kể số cổng của HTTP, HTTPS, DNS, SMTP theo đúng thứ tự đó.", "80, 443, 53, 25.", [["Đủ 4 số, đúng thứ tự", ["80", "443", "53", "25"], 4]], { from: ["2.1", "2.3", "2.5", "2.6"], order: 1 }),
      R("HTTP đãng trí, vậy sao web vẫn nhận ra bạn đã đăng nhập? Nói rõ ai tạo, ai giữ.", "Nhờ cookie: server tạo, trình duyệt giữ và gửi kèm ở các lần sau.", [["Nhờ cái gì", ["cookie|cookies"]], ["Ai tạo", ["server|máy chủ"]], ["Ai giữ", ["trình duyệt|client|máy khách|browser|máy người dùng"]]], { from: ["2.2"] }),
      R("Giao thức nào đẩy thư đi, giao thức nào kéo thư về?", "Đẩy: SMTP. Kéo: POP3 và IMAP.", [["Đẩy", ["smtp"], 1, 0], ["Kéo (ít nhất 1)", ["pop3|pop", "imap"], 1, 1]], { from: ["2.6", "2.7"], sub: [["đẩy", "gửi"], ["kéo", "nhận", "lấy"]] }),
      R("Bạn đọc thư trên cả điện thoại lẫn laptop. Nên chọn POP3 hay IMAP, vì sao?", "IMAP, vì thư nằm lại trên server và được đồng bộ giữa các máy.", [["Chọn cái nào", ["imap"]], ["Vì sao", ["server|máy chủ|đồng bộ|nhiều máy|nhiều thiết bị"]]], { from: ["2.7"] }),
      R("Netflix và MyTV: bên nào là OTT, bên nào là IPTV? Đường truyền khác nhau thế nào?", "Netflix là OTT, đi trên Internet mở. MyTV là IPTV, đi trên mạng riêng của nhà cung cấp.", [["Netflix", ["ott|internet|mở|công cộng"], 1, 0], ["MyTV", ["iptv|riêng"], 1, 1]], { from: ["2.8"], sub: [["netflix"], ["mytv"]] }),
      R("Trong một cuộc gọi qua Internet, SIP và RTP mỗi cái lo việc gì?", "SIP khởi tạo và kết thúc cuộc gọi. RTP chở tiếng nói theo thời gian thực.", [["SIP", ["khởi tạo|thiết lập|kết thúc|mở|bấm chuông|vận hành"], 1, 0], ["RTP", ["tiếng|âm thanh|giọng|thoại|thời gian thực|dữ liệu"], 1, 1]], { from: ["2.9"], sub: [["sip"], ["rtp"]] }),
      R("Một bộ phim từ server tới màn hình của bạn: kể 3 việc chính theo thứ tự.", "Nén, chia frame rồi truyền đi, giải mã để chiếu lên.", [["Đủ 3 việc, đúng thứ tự", ["nén|encode", "chia|frame|cắt", "giải mã|decode|giải nén"], 3]], { from: ["2.10"], order: 1 })
    ],
    twice: ["2.4", "2.7"],
    more: { "2.1": ["D400", "D427", "D428"], "2.4": ["D394"], "2.5": ["D446"], "2.6": ["D390", "D391"], "2.9": ["E32"] }
  };
})();
