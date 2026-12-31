// Ôn tập cuối chương 6. Định dạng xem ontap1.js và ontap2.js.
(function () {
  const { R } = window.LK, S = (from, ...rows) => ({ from, rows });
  window.LESSONS.find((c) => c.id === 6).review = {
    id: "on6", review: true, title: "Ôn tập chương 6",
    sheet: [
      S("6.1", ["Ba phần của frame", "Header (địa chỉ), Payload (packet), Trailer (kiểm lỗi)."], ["4 việc của tầng", "Đóng frame, xử lý lỗi, kiểm soát lưu lượng, điều khiển truy cập đường truyền."], ["LLC và MAC", "LLC lo kiểm soát luồng. MAC lo ai được dùng đường truyền."]),
      S("6.2", ["Địa chỉ MAC", "48 bit, 12 số hexa, nhà sản xuất ghi vào ROM."], ["Hai nửa địa chỉ", "6 số đầu: mã hãng (IEEE cấp). 6 số sau: số seri."], ["Xem địa chỉ MAC", "ipconfig /all hoặc getmac."]),
      S("6.3", ["Đếm byte", "Ghi độ dài ở đầu frame. Sai một chỗ là lệch hết phía sau."], ["Cắm cờ FLAG", "Sai thì mất tối đa 2 frame. PPP dùng cách này."], ["Độn byte", "Gặp FLAG hay ESC trong dữ liệu thì chèn thêm ESC đằng trước."]),
      S("6.4", ["Bit chẵn lẻ", "Số bit 1 chẵn thì bằng 0, lẻ thì bằng 1."], ["Điểm mù", "Lỗi số chẵn bit thì không biết. Biết có lỗi cũng không biết ở đâu."], ["Chẵn lẻ cải tiến", "Tính theo cột, truyền theo hàng, để bắt lỗi nhóm."]),
      S("6.5", ["Mã khối", "Chẵn lẻ cả hàng lẫn cột. Giao điểm là bit lỗi, đảo lại là xong."], ["Hamming", "Bit dự phòng ở vị trí 1, 2, 4, 8. Bên thu tính ra số khác 0 thì đó là vị trí lỗi."], ["Số bit dự phòng", "r nhỏ nhất thỏa 2^r > r + n. Dữ liệu 11 bit cần 4."]),
      S("6.6", ["CRC", "Bậc r thì thêm r số 0, chia cho G(x) lấy dư. Bên thu chia lại, dư 0 là không thấy lỗi."], ["Tự sửa và chỉ báo lỗi", "Tự sửa: Mã khối, Hamming. Chỉ báo: Chẵn lẻ, Checksum, CRC."], ["Khi nào cần tự sửa?", "Đường nhiều nhiễu, hoặc không xin gửi lại được: vệ tinh, đĩa CD, tàu vũ trụ."]),
      S("6.7", ["Piggybacking", "Nhét ACK vào frame dữ liệu gửi đi, đỡ tốn một frame."], ["Cửa sổ trượt", "Gửi nhiều frame không cần đợi từng ACK. Dừng và Chờ, Go-Back-N, Selective Repeat."], ["Hướng bit, hướng ký tự", "HDLC hướng bit. PPP và BSC hướng ký tự."]),
      S("6.8", ["FDM và TDM", "Chia kênh tĩnh theo tần số và theo thời gian. Dễ lãng phí."], ["Pure và Slotted ALOHA", "Pure: muốn phát là phát, khoảng 18%. Slotted: chỉ phát đầu khe, khoảng 36%."], ["802.3, 802.11, 802.5", "Xung đột rồi phục hồi, tránh xung đột, không xung đột."]),
      S("6.9", ["CS và CD", "CS: nghe trước khi nói. CD: nghe trong khi nói."], ["Khi đụng độ", "Dừng, phát tín hiệu jam 32 bit, chờ ngẫu nhiên, nghe lại."], ["Đụng lần i thì chờ bao lâu?", "Ngẫu nhiên từ 0 tới 2^i − 1 khe."]),
      S("6.10", ["Các đời Ethernet", "Fast 100 Mbps, Gigabit 1 Gbps, 10 Gigabit 10 Gbps (không tương thích ngược)."], ["Bridge", "Nối các chuẩn mạng khác nhau, tách mạng lớn thành nhiều LAN nhỏ."], ["Switch", "Đọc MAC đích, đưa frame ra đúng cổng nên hết xung đột."])
    ],
    recall: [
      R("Đổi card mạng rồi mang máy sang quán cà phê khác. Địa chỉ MAC và IP, cái nào đổi vì lý do nào?", "MAC đổi vì thay card mạng, địa chỉ này ghi trong card. IP đổi vì sang mạng khác, được cấp lại.", [["MAC", ["card|nic|ghi cứng|rom|nhà sản xuất|phần cứng"], 1, 0], ["IP", ["mạng khác|sang mạng|cấp lại|cấp|quán|wifi|mạng mới|chỗ khác"], 1, 1]], { from: ["6.2"], sub: [["mac"], ["ip"]] }),
      R("Payload là: ESC, A, FLAG. Độn byte rồi bọc cờ hai đầu thì thành gì?", "FLAG, ESC, ESC, A, ESC, FLAG, FLAG.", [["Chuỗi đúng", ["flag esc esc a esc flag flag"]]], { from: ["6.3"] }),
      R("Hai bit cùng bị lỗi. Chẵn lẻ một bit có phát hiện được không? Mã khối thì sao, nếu hai bit cùng hàng?", "Chẵn lẻ: không phát hiện. Mã khối: phát hiện được nhưng không sửa được.", [["Chẵn lẻ", ["không phát hiện|không nhận ra|không thấy|không được|không biết có lỗi|bỏ sót|lọt|mù"], 1, 0], ["Mã khối", ["phát hiện|biết có|biết lỗi|không sửa"], 1, 1]], { from: ["6.4", "6.5"], sub: [["chẵn lẻ", "parity"], ["mã khối"]] }),
      R("Xếp 5 cách: Chẵn lẻ, Checksum, CRC, Mã khối, Hamming vào hai nhóm tự sửa được và chỉ phát hiện.", "Tự sửa: Mã khối, Hamming. Chỉ phát hiện: Chẵn lẻ, Checksum, CRC.", [["Nhóm tự sửa", ["mã khối", "hamming"], 2, 0], ["Nhóm chỉ phát hiện", ["chẵn lẻ|parity", "checksum", "crc"], 3, 1]], { from: ["6.4", "6.5", "6.6"], sub: [["tự sửa", "sửa được", "sửa"], ["chỉ phát hiện", "phát hiện", "chỉ báo"]] }),
      R("Đa thức sinh G(x) bậc 3: thêm mấy bit 0 vào cuối dữ liệu? Bên thu thấy gì thì kết luận không lỗi?", "Thêm 3 bit 0. Bên thu chia lại cho G(x), dư 0 là không thấy lỗi.", [["Số bit thêm", ["3|ba"]], ["Dấu hiệu không lỗi", ["dư 0|dư bằng 0|số dư 0|số dư bằng 0|số dư là 0|dư là 0|chia hết|không dư"]]], { from: ["6.6"] }),
      R("Kể hai cách giúp gửi frame đỡ phí thời gian và băng thông ở bài kiểm soát luồng.", "Piggybacking: cõng ACK trong frame dữ liệu. Cửa sổ trượt: gửi nhiều frame liền không đợi từng ACK.", [["Cách 1", ["piggybacking|cõng|lồng|ghép|kèm|đi nhờ"]], ["Cách 2", ["cửa sổ trượt|sliding|cửa sổ|nhiều frame"]]], { from: ["6.7"] }),
      R("ALOHA, CSMA/CD, Token Ring: mỗi cái xin nói theo kiểu nào?", "ALOHA: muốn phát là phát. CSMA/CD: nghe trước, nghe cả trong khi nói. Token Ring: cầm thẻ mới được phát.", [["ALOHA", ["muốn|phát luôn|nói luôn|cứ phát|lúc nào|không nghe|tùy ý|đầu khe"], 1, 0], ["CSMA/CD", ["nghe"], 1, 1], ["Token Ring", ["thẻ|token|lần lượt"], 1, 2]], { from: ["6.8", "6.9"], sub: [["aloha"], ["csma cd", "csma"], ["token ring"]] }),
      R("Máy A muốn gửi cho máy B qua Switch. Switch nhìn địa chỉ nào, gửi ra đâu, vì sao không đụng độ?", "Nhìn địa chỉ MAC đích, gửi ra đúng cổng của B. Mỗi cặp máy có đường riêng nên không đụng độ.", [["Nhìn địa chỉ nào", ["mac"]], ["Gửi ra đâu, vì sao", ["đúng cổng|một cổng|1 cổng|cổng của b|cổng b|đường riêng|trực tiếp|xếp hàng|từng cặp"]]], { from: ["6.2", "6.10"] })
    ],
    twice: ["6.5", "6.9"],
    more: { "6.1": ["B36", "D65"], "6.2": ["D148", "D172"], "6.9": ["D184", "D185"], "6.10": ["D154", "D157", "D162"], "6.4": ["B17"] }
  };
})();
