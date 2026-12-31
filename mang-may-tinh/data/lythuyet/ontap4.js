// Ôn tập cuối chương 4. Định dạng xem ontap1.js và ontap2.js.
(function () {
  const { R } = window.LK, S = (from, ...rows) => ({ from, rows });
  window.LESSONS.find((c) => c.id === 4).review = {
    id: "on4", review: true, title: "Ôn tập chương 4",
    sheet: [
      S("4.1", ["Giao vận và Mạng", "Giao vận: tiến trình tới tiến trình. Mạng: máy tới máy."], ["Chạy ở đâu?", "Chỉ ở máy đầu cuối, không chạy trên router hay switch."], ["Truyền tin cậy", "Đúng thứ tự, không trùng, không mất, không lỗi bit."]),
      S("4.2", ["Socket", "Địa chỉ IP + số hiệu cổng."], ["Dồn kênh và phân kênh", "Bên gửi dán số cổng (dồn). Bên nhận đọc số cổng, chia đúng tiến trình (phân)."], ["Cổng well-known", "0 tới 1023. FTP 21, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, HTTPS 443."]),
      S("4.3", ["UDP", "Phi kết nối, không báo nhận, nhanh, header 8 byte."], ["4 trường của UDP", "Cổng nguồn, cổng đích, Length, Checksum."], ["Ai dùng UDP?", "DNS, VoIP, xem video, game online, SNMP, RIP."]),
      S("4.4", ["TCP", "Hướng kết nối, tin cậy, header 20 byte. Web, mail, tải file."], ["Sequence, ACK, Window", "Số thứ tự gói, xác nhận đã nhận, chỗ trống còn lại của bên nhận."], ["SYN, FIN, RST", "Mở kết nối, kết thúc gửi, cắt hoặc từ chối."]),
      S("4.5", ["Bắt tay 3 bước", "SYN, SYN-ACK, ACK."], ["Đóng kết nối 4 bước", "FIN, ACK, FIN, ACK."]),
      S("4.6", ["Bên gửi tính checksum", "Cộng các từ 16 bit, rồi lấy bù 1 (đảo bit)."], ["Bên nhận kiểm tra", "Cộng tất cả kể cả checksum, ra toàn bit 1 là không thấy lỗi."]),
      S("4.7", ["Gói mất", "Quá time-out không có ACK thì gửi lại."], ["Gói bị nhận hai lần", "Do ACK lạc. Đánh số thứ tự để bỏ bản thừa."]),
      S("4.8", ["Flow control", "Không làm tràn bộ đệm bên nhận, nhìn Window Size."], ["Congestion control", "Không làm nghẽn mạng. Mất gói thì giảm tốc độ."], ["Pipeline", "Gửi nhiều gói liền, không chờ ACK từng gói."])
    ],
    recall: [
      R("Gói tin tới máy bạn. Địa chỉ IP và số cổng, mỗi thứ giúp tìm ra cái gì?", "Địa chỉ IP tìm ra máy. Số cổng tìm ra tiến trình (ứng dụng) trên máy đó.", [["Địa chỉ IP", ["máy|thiết bị|tòa nhà|toà nhà|host"], 1, 0], ["Số cổng", ["tiến trình|ứng dụng|chương trình|dịch vụ|phòng"], 1, 1]], { from: ["4.1", "4.2"], sub: [["địa chỉ ip", "ip"], ["số cổng", "cổng", "port"]] }),
      R("Tải file, gọi video, gửi email, tra DNS: việc nào dùng TCP, việc nào dùng UDP?", "TCP: tải file, gửi email. UDP: gọi video, tra DNS.", [["TCP", ["file|tải", "email|mail|thư"], 2, 0], ["UDP", ["video|gọi", "dns"], 2, 1]], { from: ["4.3", "4.4"], sub: [["tcp"], ["udp"]] }),
      R("Header UDP và TCP dài bao nhiêu byte? Kể 2 trường TCP có mà UDP không có.", "UDP 8 byte, TCP 20 byte. TCP có thêm Sequence number, ACK number, Window Size, các cờ.", [["Hai con số", ["8", "20"], 2], ["Ít nhất 2 trường", ["sequence|số thứ tự", "ack", "window|windows", "cờ|flag|flags|syn", "offset", "urgent"], 2]], { from: ["4.3", "4.4"] }),
      R("Viết các gói khi mở kết nối TCP, theo đúng thứ tự.", "SYN, SYN-ACK, ACK.", [["3 gói, đúng thứ tự", ["syn", "syn ack|synack", "ack"], 3]], { from: ["4.5"], order: 1 }),
      R("Vì sao mở kết nối cần 3 bước mà đóng lại cần 4?", "Khi đóng, mỗi chiều phải đóng riêng nên cần 2 cặp FIN và ACK.", [["Lý do", ["mỗi chiều|từng chiều|hai chiều|2 chiều|mỗi bên|đóng riêng|2 cặp|hai cặp|cả hai bên"]]], { from: ["4.5"] }),
      R("Bên nhận cộng tất cả kể cả checksum, ra 1111111111110111. Kết luận gì, vì sao?", "Có lỗi, vì kết quả còn một bit 0. Không lỗi thì phải ra toàn bit 1.", [["Kết luận", ["có lỗi|bị lỗi|lỗi|sai|hỏng"]], ["Vì sao", ["bit 0|số 0|không toàn|không phải toàn|toàn bit 1|toàn 1|có 0"]]], { from: ["4.6"] }),
      R("TCP dùng gì để chống mất gói, và dùng gì để chống nhận trùng?", "Chống mất: ACK và time-out, quá giờ thì gửi lại. Chống trùng: đánh số thứ tự.", [["Chống mất", ["ack|báo nhận|xác nhận", "timeout|time out|hết giờ|đồng hồ|quá giờ|gửi lại|phát lại"], 1, 0], ["Chống trùng", ["số thứ tự|đánh số|sequence"], 1, 1]], { from: ["4.7"], sub: [["mất"], ["trùng"]] }),
      R("Máy nhận yếu và mạng đông: TCP xử lý mỗi chuyện bằng cơ chế nào, dựa vào dấu hiệu gì?", "Máy nhận yếu: flow control, dựa vào Window Size. Mạng đông: congestion control, dựa vào việc mất gói.", [["Máy nhận yếu", ["flow|lưu lượng|window|windows"], 1, 0], ["Mạng đông", ["congestion|tắc nghẽn|nghẽn|mất gói|timeout|ack trùng"], 1, 1]], { from: ["4.8"], sub: [["máy nhận yếu", "máy nhận", "máy yếu", "nhận yếu"], ["mạng đông", "mạng"]] })
    ],
    twice: ["4.2", "4.3", "4.4", "4.5"],
    more: { "4.1": ["D45", "D364"], "4.2": ["D369", "D383", "M15", "M27"], "4.3": ["D378", "D375"] }
  };
})();
