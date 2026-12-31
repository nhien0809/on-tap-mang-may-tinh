// Bài học lý thuyết chương 6, bám theo slide "Tầng Liên kết dữ liệu".
window.LESSONS = window.LESSONS || [];
(function () {
  const F = window.FIG, { R, Q } = window.LK;
  window.LESSONS.push({
    id: 6, title: "Tầng Liên kết dữ liệu",
    story: "Từ ngã tư này sang ngã tư kế tiếp: đóng hàng vào thùng, kiểm hàng có móp không, và nhường nhau khi cả xóm chung một con đường.",
    lessons: [
      { id: "6.1", title: "Đóng thùng: frame",
        guess: { q: "Trước khi giao cho xe chở, người ta làm gì với món hàng?", o: ["Đóng thùng, dán nhãn, niêm phong", "Để trần rồi chở"], a: 0, e: "Nhãn là Header, món hàng là Payload, niêm phong là Trailer." },
        ideas: [
          { t: "Cái thùng ba phần", fig: F.fields("Cấu trúc frame", [[["Header", 2, 1], ["Payload (packet)", 4], ["Trailer", 2, 1]], [["địa chỉ", 2], ["món hàng", 4], ["checksum", 2]]]), h: "Tầng Liên kết dữ liệu nhận <b>packet</b> từ tầng Mạng, đóng thành <b>frame (khung tin)</b> rồi đưa xuống tầng Vật lý.<br><br><b>Header</b>: địa chỉ trạm phát, thu. <b>Trailer</b>: thông tin kiểm lỗi." },
          { t: "Bốn việc của tầng này", h: "1. <b>Đóng gói</b> thành frame.<br>2. <b>Phát hiện và xử lý lỗi</b>.<br>3. <b>Kiểm soát lưu lượng</b>: bên phát không gửi nhanh hơn bên thu nhận.<br>4. <b>Điều khiển truy cập đường truyền</b>: bớt đụng độ." },
          { t: "Trông giống tầng Giao vận?", h: "Cũng kiểm soát lưu lượng, cũng truyền tin cậy, nhưng phạm vi khác:<br><br><b>Giao vận</b>: giữa <b>hai tiến trình</b> ở hai đầu cuối.<br><b>Liên kết dữ liệu</b>: giữa <b>hai trạm kề nhau</b> trên một đường truyền vật lý." },
          { t: "Hai phòng ban bên trong", fig: F.stack("Hai tầng con của tầng Liên kết dữ liệu", ["Tầng Mạng", "LLC: kiểm soát luồng", "MAC: truy cập đường truyền", "Tầng Vật lý"], [1, 2]), h: "<b>LLC</b> (Logical Link Control) ở trên lo <b>kiểm soát luồng</b>. <b>MAC</b> (Media Access Control) ở dưới lo <b>ai được dùng đường truyền</b>." }
        ],
        hook: { big: "Đóng – Kiểm – Hãm – Nhường", h: "Đóng thùng, kiểm lỗi, hãm tốc độ, nhường đường. LLC <b>l</b>o <b>l</b>uồng, MAC lo đường." },
        recall: [
          R("Frame gồm 3 phần nào, mỗi phần chứa gì?", "Header: địa chỉ phát, thu. Payload: dữ liệu cần truyền. Trailer: thông tin kiểm lỗi (checksum).", [["Đủ 3 phần", ["header|tiêu đề", "payload|dữ liệu|thông tin cần truyền|data", "trailer|đuôi"], 3], ["Phần kiểm lỗi hoặc địa chỉ", ["checksum|kiểm lỗi|lỗi|crc", "địa chỉ"], 1]]),
          R("Kể 4 chức năng của tầng Liên kết dữ liệu.", "Đóng gói frame, phát hiện và xử lý lỗi, kiểm soát lưu lượng, điều khiển truy cập đường truyền.", [["Ít nhất 3 việc", ["đóng gói|đóng thùng|frame|khung", "lỗi", "lưu lượng|luồng|tốc độ|flow", "truy cập|đường truyền|xung đột|đụng độ|nhường"], 3]]),
          R("LLC và MAC mỗi tầng con lo việc gì?", "LLC: kiểm soát luồng. MAC: điều khiển truy cập đường truyền.", [["LLC", ["luồng|lưu lượng|flow"], 1, 0], ["MAC", ["truy cập|đường truyền|kênh|đụng độ|xung đột"], 1, 1]], { sub: [["llc"], ["mac"]] })
        ],
        quiz: ["D63", "D66", "D72", "D82", "B25"] },

      { id: "6.2", title: "Địa chỉ MAC: số khung xe",
        guess: { q: "Đổi biển số xe thì số khung có đổi không?", o: ["Có", "Không, số khung đóng từ nhà máy"], a: 1, e: "IP là biển số, MAC là số khung." },
        ideas: [
          { t: "Biển số và số khung", fig: F.cols("So sánh địa chỉ IP và MAC", [["Địa chỉ IP", ["biển số xe", "đổi được", "32 bit", "tầng Mạng"]], ["Địa chỉ MAC", ["số khung", "khó đổi, ghi ở ROM", "48 bit", "tầng Liên kết DL"]]]), h: "Địa chỉ <b>MAC</b> (địa chỉ vật lý) do <b>nhà sản xuất ghi cứng vào ROM</b>, dùng để phân biệt thiết bị <b>trong mạng LAN</b>." },
          { t: "Đọc một địa chỉ MAC", fig: F.fields("Cấu trúc địa chỉ MAC", [[["B4-2E-99", 1, 1], ["76-63-3D", 1]], [["mã hãng", 1], ["số seri", 1]]]), h: "<b>12 chữ số hexa</b>. <b>6 số đầu</b>: mã nhà sản xuất, do <b>IEEE</b> cấp. <b>6 số sau</b>: số seri thiết bị." },
          { t: "NIC: tấm vé vào mạng", h: "<b>NIC</b> (card mạng) nối máy với đường truyền qua cổng RJ45, cáp quang hoặc Wi-Fi. NIC làm hầu hết việc của tầng này: đóng frame, checksum, kiểm soát luồng, dưới sự điều khiển của <b>driver</b>.<br><br>Xem MAC: <b>ipconfig /all</b> hoặc <b>getmac</b>." }
        ],
        hook: { big: "6 số đầu là hãng, 6 số sau là máy", h: "12 số hexa x 4 bit = 48 bit." },
        recall: [
          R("Địa chỉ MAC khác địa chỉ IP ở đâu?", "MAC do nhà sản xuất ghi cứng, khó đổi, 48 bit. IP có thể thay đổi dễ dàng, 32 bit.", [["MAC", ["nhà sản xuất|ghi cứng|rom|không đổi|khó đổi|không thay đổi|khó thay đổi|cố định|vật lý|48"], 1, 0], ["IP", ["thay đổi|đổi được|không cố định|dễ đổi|32|logic"], 1, 1]], { sub: [["mac"], ["ip"]] }),
          R("12 chữ số của MAC chia thế nào? Ai quản lý kho địa chỉ?", "6 số đầu: mã nhà sản xuất. 6 số sau: số seri. IEEE quản lý.", [["Hai nửa", ["sản xuất|hãng|công ty", "seri|serial|thiết bị|máy"], 2], ["Tổ chức", ["ieee"]]]),
          R("Lệnh nào xem được địa chỉ MAC?", "ipconfig /all hoặc getmac.", [["Tên lệnh", ["ipconfig|getmac"]]])
        ],
        quiz: ["D145", "D165", "D177", "D146", "K47"] },

      { id: "6.3", title: "Đâu là đầu, đâu là cuối: tách frame",
        guess: { q: "Một chuỗi chữ viết liền không dấu cách. Khó nhất là gì?", o: ["Biết từ nào bắt đầu ở đâu", "Đọc to"], a: 0, e: "Bên thu nhận một dòng bit liền tù tì, phải tìm ra ranh giới từng frame." },
        ideas: [
          { t: "Cách 1: đếm byte", fig: F.fields("Phương pháp đếm byte", [[["5", 1, 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["3", 1, 1], ["8", 1], ["9", 1]]], "ô đậm = độ dài frame, tính cả chính nó"), h: "Ghi <b>độ dài frame ở đầu</b>. Đơn giản nhưng <b>chịu lỗi kém</b>: một con số độ dài bị sai là <b>tất cả frame phía sau đều lệch</b>, như cài nhầm khuy áo đầu tiên." },
          { t: "Cách 2: cắm cờ", h: "Dùng byte đặc biệt <b>FLAG</b> đánh dấu đầu và cuối. <b>Hai FLAG liền nhau</b> = hết frame này, bắt đầu frame kia. Sai một chỗ thì <b>mất tối đa 2 frame</b>.<br><br>Giao thức <b>PPP</b> dùng cách này." },
          { t: "Lỡ dữ liệu cũng có chữ FLAG?", fig: F.stack("Độn byte ESC", ["Gốc:  A  ESC  FLAG  B", "↓ độn thêm ESC", "A  ESC ESC  ESC FLAG  B"], [2]), h: "<b>Độn byte (byte-stuffing)</b>: gặp FLAG hay ESC trong dữ liệu thì <b>chèn thêm một ESC đứng trước</b>. Bên thu bỏ ESC đó đi.<br><br>Cuối cùng bọc FLAG ở hai đầu cả frame." }
        ],
        hook: { big: "Gặp FLAG hay ESC thì chèn ESC đằng trước", h: "Đếm sai một lần, lệch cả hàng. Cắm cờ thì chỉ mất hai." },
        recall: [
          R("Nhược điểm của phương pháp đếm byte?", "Chịu lỗi kém: header một frame sai thì xác định nhầm tất cả frame tiếp theo.", [["Hậu quả", ["tất cả|tiếp theo|phía sau|đằng sau|cả hàng|lệch|theo sau|các frame sau|chịu lỗi kém"]]]),
          R("Payload là: A, FLAG, B. Sau khi độn byte và bọc cờ thì thành gì?", "FLAG, A, ESC, FLAG, B, FLAG.", [["Chuỗi đúng", ["flag a esc flag b flag"]]]),
          R("Cờ báo bị sai thì mất tối đa mấy frame? Giao thức nào dùng cách này?", "2 frame. Giao thức PPP.", [["Số frame", ["2|hai"]], ["Giao thức", ["ppp|point to point"]]])
        ],
        quiz: ["B2", "B52", "B26", "B65"] },

      { id: "6.4", title: "Bit chẵn lẻ: đếm số người trên xe",
        guess: { q: "Xe đi 20 người, về đếm được số lẻ. Kết luận gì?", o: ["Chắc chắn thiếu hoặc thừa người", "Bình thường"], a: 0, e: "Chẵn thành lẻ là có chuyện. Nhưng nếu thiếu đúng 2 người thì sao? Vẫn chẵn, không biết." },
        ideas: [
          { t: "Một bit làm chứng", fig: F.fields("Bit chẵn lẻ của 1011001", [[["1 0 1 1 0 0 1", 5], ["0", 1, 1]], [["có 4 số 1 → chẵn", 5], ["bit 0", 1]]]), h: "Lấy <b>XOR</b> cả chuỗi: số bit 1 <b>chẵn → bit chẵn lẻ = 0</b>, <b>lẻ → 1</b>. Gửi kèm. Bên thu XOR lại tất cả, khác 0 là có lỗi." },
          { t: "Điểm mù", h: "• Số bit lỗi <b>lẻ</b>: phát hiện được, nhưng <b>không biết ở đâu</b> nên không sửa được.<br>• Số bit lỗi <b>chẵn</b>: <b>không phát hiện</b>.<br><br>Vậy <b>độ tin cậy = 1</b>. Tỷ lệ bit dự phòng = <b>1/(m+1)</b> với m bit dữ liệu." },
          { t: "Chẵn lẻ cải tiến: xếp hàng ngang, đếm hàng dọc", h: "Nhiễu thường làm hỏng <b>một cụm bit liền nhau</b> (lỗi nhóm). Mẹo: xếp ký tự thành <b>cột</b>, mỗi cột tính một bit chẵn lẻ (<b>VRC</b>), nhưng <b>truyền theo hàng</b>.<br><br>Cụm lỗi nằm trên một hàng sẽ <b>rải ra nhiều cột</b>, mỗi cột chỉ sai 1 bit nên bị phát hiện hết." },
          { t: "Đừng tưởng nó mạnh hẳn lên", h: "Bắt được lỗi nhóm dài <b>≤ n</b> (n là số cột). Nhưng <b>độ tin cậy vẫn là 1</b>: 2 bit lỗi rơi cùng một cột là lọt. Tỷ lệ bit dự phòng cũng không đổi." }
        ],
        hook: { big: "Lỗi lẻ thì biết, lỗi chẵn thì mù", h: "Cải tiến: <b>tính theo cột, truyền theo hàng</b>." },
        recall: [
          R("Bit chẵn lẻ của chuỗi 1110100 là gì? Vì sao?", "Bằng 0, vì có 4 bit 1 (số chẵn).", [["Giá trị", ["0"]], ["Lý do", ["chẵn|4 bit|bốn bit|4 số 1|xor"]]]),
          R("Thêm một bit parity thì bỏ sót lỗi khi nào? Có sửa được lỗi không?", "Khi số bit lỗi là số chẵn. Không sửa được vì không biết vị trí.", [["Khi nào bỏ sót", ["chẵn|2 bit|hai bit"]], ["Sửa được không", ["không"]]]),
          R("Chẵn lẻ cải tiến tính và truyền theo hướng nào? Để làm gì?", "Tính bit chẵn lẻ theo cột, truyền theo hàng. Để phát hiện lỗi nhóm.", [["Hai hướng", ["cột|dọc", "hàng|dòng|ngang"], 2], ["Để làm gì", ["lỗi nhóm|cụm|liền nhau|liên tiếp|phân tán|rải"]]])
        ],
        quiz: ["B24", "B39", "B41", "B14", "B62", "B37"] },

      { id: "6.5", title: "Tìm đúng chỗ sai: Mã khối và Hamming",
        guess: { q: "Tìm một ghế trong rạp cần biết gì?", o: ["Chỉ cần số hàng", "Số hàng và số cột"], a: 1, e: "Mã khối làm đúng như vậy: hàng nào sai, cột nào sai, giao nhau là bit lỗi." },
        ideas: [
          { t: "Mã khối: hàng gặp cột", fig: F.parityGrid(), h: "Tính bit chẵn lẻ cho <b>từng cột (VRC)</b> và <b>từng hàng (LRC)</b>. Một bit lỗi làm sai đúng một hàng và một cột → <b>giao điểm là bit lỗi</b> → đảo lại là xong, <b>khỏi gửi lại</b>." },
          { t: "Khi nào nó thua?", h: "• <b>2 bit lỗi cùng hàng</b> (hoặc cùng cột): biết có lỗi nhưng <b>không sửa được</b>.<br>• <b>4 bit lỗi thành hình chữ nhật</b>: tưởng là không lỗi.<br><br>Độ tin cậy vẫn là <b>1</b>, tốn nhiều bit dự phòng hơn." },
          { t: "Hamming: bit lỗi tự khai tên", h: "Bit dự phòng đặt ở các vị trí <b>1, 2, 4, 8...</b> (lũy thừa của 2).<br><br>Cách làm: lấy <b>số thứ tự các vị trí có bit 1</b>, đổi ra nhị phân rồi <b>XOR</b>. Bên thu làm lại: ra <b>0</b> là đúng, khác 0 thì <b>kết quả chính là vị trí bit lỗi</b>." },
          { t: "Ví dụ và số bit cần", h: "Bit 1 ở các vị trí 3, 5, 7: 011 ⊕ 101 ⊕ 111 = <b>001</b> → c1 = 1, c2 = 0, c4 = 0.<br><br>Số bit dự phòng r nhỏ nhất thỏa <b>2^r > r + n</b>. Dữ liệu 11 bit thì cần <b>4</b> (16 > 15).<br><br>Muốn sửa lỗi nhóm: xếp thành khối, <b>truyền theo cột</b> (Hamming cải tiến)." }
        ],
        hook: { big: "Mã khối: hàng x cột. Hamming: XOR ra vị trí.", h: "Hamming ngồi ghế 1, 2, 4, 8." },
        recall: [
          R("Mã khối tìm vị trí bit lỗi thế nào?", "Tính bit chẵn lẻ cho từng hàng và từng cột, giao điểm của hàng sai và cột sai là bit lỗi.", [["Cần cả hai", ["hàng|dòng|lrc", "cột|vrc"], 2]]),
          R("Bit dự phòng Hamming nằm ở những vị trí nào? Dữ liệu 11 bit cần mấy bit?", "Vị trí 1, 2, 4, 8 (lũy thừa của 2). Cần 4 bit.", [["Vị trí", ["1 2 4|1 2 4 8|lũy thừa|luỹ thừa"]], ["Số bit cần", ["4|bốn"]]]),
          R("Bên thu tính Hamming ra kết quả 9. Nghĩa là gì, làm gì tiếp?", "Bit ở vị trí thứ 9 bị lỗi, đảo bit đó lại là xong, không cần phát lại.", [["Ý nghĩa", ["vị trí|thứ 9|bit 9|số 9"]], ["Việc cần làm", ["đảo|sửa|đổi"]]])
        ],
        quiz: ["B11", "B15", "B49", "B55", "B61"] },

      { id: "6.6", title: "CRC và câu hỏi: báo lỗi hay tự sửa?",
        guess: { q: "Gửi lệnh lên tàu thăm dò sao Hỏa, gói tin hỏng. Bảo gửi lại thì sao?", o: ["Nhanh thôi", "Chờ hàng chục phút, nên để tàu tự sửa"], a: 1, e: "Vì thế chỗ xa, chỗ một chiều thì dùng kiểu tự sửa lỗi." },
        ideas: [
          { t: "CRC: phép chia có dư", h: "Coi chuỗi bit là một <b>đa thức</b>: 110001 là x⁵ + x⁴ + 1. Hai bên hẹn trước <b>đa thức sinh G(x)</b> bậc r.<br><br>1. Thêm <b>r số 0</b> vào cuối dữ liệu.<br>2. <b>Chia</b> cho G(x), lấy <b>số dư</b>.<br>3. Trừ số dư đi để chuỗi gửi <b>chia hết</b> cho G(x)." },
          { t: "Bên thu chỉ cần chia lại", fig: F.fields("Ví dụ CRC với G = 10011", [[["Gốc", 1], ["1101011011", 4]], [["+0000", 1], ["1101011011 0000", 4]], [["Dư", 1], ["1110", 4]], [["Gửi đi", 1, 1], ["1101011011 1110", 4, 1]]]), h: "Chia cho G(x): <b>dư 0 là không thấy lỗi</b>, khác 0 thì yêu cầu gửi lại.<br><br>CRC <b>chỉ phát hiện, không sửa</b>, nhưng <b>độ tin cậy rất cao</b>. Chỉ bị lừa khi đa thức nhiễu tình cờ chia hết cho G(x)." },
          { t: "Báo lỗi hay tự sửa?", fig: F.cols("Error detection và Error correction", [["Phát hiện", ["ít bit dự phòng", "hỏng thì gửi lại", "đường sạch: cáp quang", "CRC, Checksum"]], ["Tự sửa", ["nhiều bit dự phòng", "sửa tại chỗ", "đường nhiễu: vệ tinh", "Mã khối, Hamming"]]]), h: "Bắt buộc tự sửa khi <b>không thể xin gửi lại</b>: đĩa CD/DVD đã phát hành, truyền hình trực tiếp, liên lạc tàu vũ trụ, bus trong PC, RAM ECC của server." }
        ],
        hook: { big: "Sạch thì báo, nhiễu và xa thì tự sửa", h: "Tự sửa chỉ có hai: <b>Mã khối</b> và <b>Hamming</b>. Còn lại chỉ biết báo." },
        recall: [
          R("Bên thu dùng CRC kiểm tra lỗi thế nào?", "Lấy chuỗi nhận được chia cho đa thức sinh G(x): dư 0 là không lỗi, khác 0 là có lỗi.", [["Phép tính", ["chia"]], ["Dấu hiệu", ["dư"]]]),
          R("Phương pháp nào sửa được lỗi, phương pháp nào chỉ phát hiện?", "Sửa được: Mã khối, Hamming. Chỉ phát hiện: Chẵn lẻ, Checksum, CRC.", [["Sửa được", ["mã khối", "hamming"], 2], ["Chỉ phát hiện (ít nhất 2)", ["chẵn lẻ|parity", "checksum", "crc|kiểm tra vòng"], 2]]),
          R("Khi nào phải dùng Error correction thay vì Error detection?", "Khi đường truyền nhiều lỗi (vô tuyến, vệ tinh) hoặc không thể yêu cầu phát lại: đĩa CD, truyền trực tiếp, tàu vũ trụ.", [["Ít nhất 1 trường hợp", ["nhiều lỗi|tỷ lệ lỗi cao|nhiễu|vô tuyến|không dây|wifi|vệ tinh", "không thể gửi lại|không gửi lại|không phát lại|không thể phát lại|không xin lại", "đĩa|cd|dvd", "trực tiếp|real time|thời gian thực", "vũ trụ|sao hỏa|rất xa|xa"], 1]])
        ],
        quiz: ["B32", "B42", "K19", Q("Đa thức sinh bậc 4 thì phải thêm mấy bit 0 vào cuối xâu gốc?", ["4", "3", "5", "8"], "Bậc r thì thêm r bit 0.")] },

      { id: "6.7", title: "Kiểm soát luồng: cõng thêm và cửa sổ trượt",
        guess: { q: "Bạn định trả lời thư, sẵn tiện báo “đã nhận thư trước”. Nên làm gì?", o: ["Gửi hai lá riêng", "Viết chung vào một lá"], a: 1, e: "Đỡ một con tem. Mạng gọi mẹo này là piggybacking, tức là cõng." },
        ideas: [
          { t: "Đừng đổ nhanh hơn người ta uống", h: "<b>Kiểm soát luồng</b> giữ cho tốc độ gửi <b>không vượt quá khả năng nhận</b>. Do tầng con <b>LLC</b> lo.<br><br>Đồ nghề: phát hiện lỗi, frame <b>ACK</b> (tới an toàn), <b>NAK</b> (bị hỏng), và <b>đánh số frame</b> để ráp đúng thứ tự, tránh nhận trùng." },
          { t: "Piggybacking: cõng ACK", fig: F.seq("ACK đi nhờ trong frame dữ liệu", "A", "B", [[">", "dữ liệu 1"], ["<", "dữ liệu của B + ACK 1"], [">", "dữ liệu 2 + ACK của B"]]), h: "Thay vì gửi riêng một frame ACK, bên thu <b>chờ tới lúc mình cũng có dữ liệu cần gửi rồi nhét ACK vào header</b>. Tiết kiệm băng thông, ít frame hơn nên <b>ít đụng độ hơn</b>." },
          { t: "Cửa sổ trượt", h: "<b>Sliding Window</b>: được gửi <b>nhiều frame liền</b> mà không cần đợi từng ACK. ACK về tới đâu thì cửa sổ trượt tới đó.<br><br>Ba giao thức dùng nó: <b>Dừng và Chờ</b>, <b>Go-Back-N</b>, <b>Selective Repeat</b>." },
          { t: "Hướng bit hay hướng ký tự", h: "<b>HDLC</b>: hướng <b>bit</b>. <b>BSC</b>: hướng <b>ký tự</b>.<br><b>PPP</b>: hướng <b>ký tự</b>, nối <b>điểm – điểm</b>, dùng giữa các router WAN và được đa số <b>ISP</b> dùng để cấp Internet." }
        ],
        hook: { big: "Cõng ACK, trượt cửa sổ", h: "HDLC = bit. PPP và BSC = ký tự." },
        recall: [
          R("Piggybacking là gì, lợi gì?", "Lồng ACK vào header của frame dữ liệu gửi đi thay vì gửi ACK riêng. Tiết kiệm băng thông, giảm đụng độ.", [["Cách làm", ["lồng|nhét|ghép|cõng|kèm|gắn|chung|đi nhờ"]], ["Lợi ích", ["tiết kiệm|băng thông|ít frame|đụng độ|xung đột|collision|giảm"]]]),
          R("Cửa sổ trượt cho phép bên phát làm gì? Ba giao thức dùng nó?", "Gửi nhiều frame mà không cần đợi ACK. Dừng và Chờ, Go-Back-N, Selective Repeat.", [["Cho phép gì", ["nhiều frame|nhiều|không cần đợi|không cần chờ|không chờ|không đợi"]], ["Ít nhất 2 giao thức", ["dừng và chờ|stop and wait|dừng chờ", "go back n|go back", "selective repeat|selective"], 2]]),
          R("PPP là giao thức hướng gì, dùng ở đâu?", "Hướng ký tự. Dùng giữa các router WAN, ISP cấp Internet cho khách.", [["Hướng gì", ["ký tự|kí tự"]], ["Ở đâu", ["wan|router|isp|nhà mạng|internet|điểm nối điểm"]]])
        ],
        quiz: ["D56", "D55", Q("Giao thức nào là giao thức hướng bit?", ["HDLC", "PPP", "BSC", "SMTP"], "PPP và BSC hướng ký tự."), Q("Kỹ thuật lồng ACK vào frame dữ liệu gọi là gì?", ["Piggybacking", "Byte-stuffing", "Multiplexing", "Pipeline"], "Piggyback = cõng trên lưng.")] },

      { id: "6.8", title: "Cả xóm chung một đường: ALOHA",
        guess: { q: "Lớp 40 người, ai muốn nói cứ nói. Kết quả?", o: ["Rất hiệu quả", "Phần lớn thời gian chẳng nghe được ai"], a: 1, e: "ALOHA gốc đúng như vậy, hiệu suất chỉ khoảng 18%." },
        ideas: [
          { t: "Chia đều thì phí", h: "<b>Cấp phát tĩnh</b>: chia đường thành N phần bằng nhau.<br>• <b>FDM</b>: chia theo <b>tần số</b>.<br>• <b>TDM</b>: chia theo <b>thời gian</b>.<br><br>Dở ở chỗ: số máy luôn đổi, nhu cầu mỗi lúc một khác. Người cần thì thiếu, người có thì bỏ không." },
          { t: "Bốn kiểu cư xử", h: "<b>Xung đột rồi phục hồi</b> (Collision Recovery): ALOHA, CSMA/CD, chuẩn <b>802.3</b>.<br><b>Tránh xung đột</b> (Avoidance): CSMA/CA, <b>802.11</b> (Wi-Fi).<br><b>Không xung đột</b> (Free): Token Ring, <b>802.5</b>.<br><b>Chịu trễ, chịu lỗi</b>: mạng Mobile Ad-hoc." },
          { t: "ALOHA ở Hawaii", fig: F.aloha(), h: "<b>Pure ALOHA</b> (1970): muốn phát là phát, đụng thì <b>chờ ngẫu nhiên</b> rồi phát lại. Hiệu suất <b>≈ 18%</b>. Khoảng nguy hiểm dài <b>2t</b>.<br><br><b>Slotted ALOHA</b> (1972): chia thời gian thành khe, <b>chỉ phát đầu khe</b>. Bớt một nửa nguy cơ → hiệu suất <b>≈ 36%</b>." }
        ],
        hook: { big: "18 → gấp đôi → 36", h: "Có vạch xuất phát chung thì hiệu quả gấp đôi. CD = phát hiện, CA = tránh (Avoid)." },
        recall: [
          R("Nhược điểm của cấp phát kênh tĩnh?", "Số máy luôn thay đổi, nhu cầu mỗi máy khác nhau nên lãng phí hoặc thiếu kênh.", [["Ít nhất 1 ý", ["lãng phí|phí|bỏ không", "thay đổi|không cố định", "thiếu|không đủ|không được truyền", "nhu cầu"], 1]]),
          R("Slotted ALOHA khác Pure ALOHA ở đâu? Hiệu suất mỗi cái?", "Slotted chỉ được phát ở đầu mỗi khe thời gian. Pure ≈ 18%, Slotted ≈ 36%.", [["Điểm khác", ["đầu khe|đầu mỗi|slot|khe|thời điểm"]], ["Hai con số", ["18", "36"], 2]]),
          R("802.3, 802.11, 802.5 xử lý xung đột thế nào?", "802.3: xung đột rồi phục hồi. 802.11: tránh xung đột. 802.5: không xung đột.", [["802.3", ["phục hồi|phát lại|cd|recovery|chấp nhận|phát hiện"], 1, 0], ["802.11", ["tránh|ca|avoidance"], 1, 1], ["802.5", ["không|loại trừ|free|token"], 1, 2]], { sub: [["802.3"], ["802.11"], ["802.5"]] })
        ],
        quiz: ["K56", "K11", "D99", "D100"] },

      { id: "6.9", title: "CSMA/CD: phép lịch sự trên bàn ăn",
        guess: { q: "Người lịch sự muốn nói thì làm gì trước?", o: ["Nói luôn", "Nghe xem có ai đang nói không"], a: 1, e: "Và lỡ nói cùng lúc thì cả hai cùng dừng. Đó là trọn vẹn CSMA/CD." },
        ideas: [
          { t: "Nghe trước khi nói, nghe trong khi nói", h: "<b>CS</b> = <b>nghe trước khi nói</b>: đường rỗi mới phát.<br><b>CD</b> = <b>nghe trong khi nói</b>: phát hiện đụng độ thì dừng ngay.<br><br>Đây là giao thức của <b>Ethernet (IEEE 802.3)</b>." },
          { t: "Đường bận thì sao?", fig: F.cols("Ba kiểu chờ khi đường bận", [["Non", ["bỏ đi, lát", "quay lại nghe"]], ["1-Persist.", ["đứng canh,", "rỗi là phát"]], ["p-Persist.", ["đứng canh, rỗi", "thì phát với p"]]]), h: "Kiểu <b>1-Persistent</b> dễ đụng: nhiều người cùng canh, cùng lao vào. Chọn <b>p hợp lý</b> thì vừa ít đụng vừa ít để đường trống." },
          { t: "Nghe rồi mà vẫn đụng?", h: "Có, vì <b>độ trễ truyền</b>: người kia đã phát nhưng tiếng <b>chưa tới tai bạn</b>. Nên phải nghe cả trong lúc nói.<br><br>Khi đụng: <b>ngừng phát</b> → phát <b>tín hiệu báo động (jam) 32 bit</b> → <b>chờ ngẫu nhiên</b> → nghe lại." },
          { t: "Chờ bao lâu?", fig: F.fields("Số khe chờ sau mỗi lần đụng", [[["Đụng lần", 2, 1], ["1", 1], ["2", 1], ["3", 1], ["i", 1]], [["Chờ 0 đến", 2, 1], ["1", 1], ["3", 1], ["7", 1], ["2^i − 1", 1]]], "đụng càng nhiều, khoảng chờ càng rộng"), h: "Chờ ngẫu nhiên từ <b>0 đến 2^i − 1</b> khe. Rộng dần để hai máy khó chọn trùng nhau." }
        ],
        hook: { big: "CS: nghe trước. CD: nghe trong khi nói.", h: "Đụng rồi: dừng → báo động → chờ ngẫu nhiên → nghe lại." },
        recall: [
          R("CS và CD trong CSMA/CD nghĩa là gì?", "CS: nghe trước khi nói. CD: nghe trong khi nói, phát hiện xung đột.", [["CS", ["trước"], 1, 0], ["CD", ["trong khi|phát hiện|trong lúc|đang nói"], 1, 1]], { sub: [["cs"], ["cd"]] }),
          R("Phát hiện đụng độ thì trạm làm những gì?", "Ngừng phát, gửi tín hiệu báo động (jam), chờ một khoảng ngẫu nhiên rồi nghe lại.", [["Đủ 3 việc", ["ngừng|dừng|ngưng|thôi phát", "jam|báo động", "chờ|đợi|ngẫu nhiên"], 3]]),
          R("Đã nghe thấy đường rỗi mới phát, sao vẫn đụng độ?", "Vì độ trễ truyền: trạm khác đã phát nhưng tín hiệu chưa tới, hoặc nhiều trạm cùng nghe thấy rỗi và cùng phát.", [["Lý do", ["trễ|chưa tới|chưa đến|cùng nghe|cùng phát|cùng lúc|đồng thời"]]])
        ],
        quiz: ["D186", "D190", "D187", "D193", "K75"] },

      { id: "6.10", title: "Ethernet lớn lên, Bridge và Switch",
        guess: { q: "Ethernet ngày nay còn hay đụng độ không?", o: ["Còn nhiều", "Hầu như hết, nhờ Switch"], a: 1, e: "Switch tạo đường riêng cho từng cặp máy, khỏi chung đường." },
        ideas: [
          { t: "Mỗi đời nhanh gấp mười", fig: F.fields("Các đời Ethernet", [[["Fast", 2, 1], ["1995", 1], ["100 Mbps", 2], ["802.3u", 2]], [["Gigabit", 2, 1], ["1998", 1], ["1 Gbps", 2], ["802.3z/ab", 2]], [["10 Gigabit", 2, 1], ["2002", 1], ["10 Gbps", 2], ["802.3ae", 2]]]), h: "Ethernet <b>cổ điển</b> dùng CSMA/CD, đã lỗi thời. Nay là <b>Ethernet chuyển mạch</b>.<br><br><b>Gigabit</b> còn tương thích ngược (Hub, bán song công). <b>10 Gigabit</b> thì <b>không</b>." },
          { t: "Bridge: cây cầu có người gác", h: "<b>Bridge</b> làm hai việc:<br>1. <b>Nối các chuẩn mạng khác nhau</b> (Ethernet với Token Ring).<br>2. <b>Tách mạng lớn thành nhiều LAN nhỏ</b>, giảm lưu lượng, tăng bảo mật.<br><br>Có <b>bảng địa chỉ MAC</b> và <b>tự học</b>. Phải đổi khuôn frame nên tốn thời gian." },
          { t: "Switch: đường riêng cho từng cặp", fig: F.hubSwitch(), h: "<b>Switch</b> đọc <b>MAC đích</b>, đưa frame ra <b>đúng cổng</b>. Nhiều cặp máy nói chuyện cùng lúc không đụng nhau. Nhiều frame cùng tới một máy thì <b>xếp hàng</b>.<br><br>Chưa biết MAC nằm cổng nào thì phát ra tất cả các cổng còn lại." },
          { t: "Access Point: switch không dây", h: "<b>Access Point</b> cũng dùng <b>địa chỉ MAC</b> để gửi frame, chạy ở <b>cả hai tầng</b> Liên kết dữ liệu và Vật lý, kiểu <b>bán song công</b> (lúc nói lúc nghe).<br><br><b>NIC</b> cũng là thiết bị của tầng này." }
        ],
        hook: { big: "100 → 1000 → 10000", h: "Mỗi đời thêm một số 0. Tầng này nhìn <b>MAC</b>, tầng trên mới nhìn <b>IP</b>." },
        recall: [
          R("Hai chức năng chính của Bridge?", "Nối các chuẩn mạng khác nhau; tách mạng chung thành nhiều LAN nhỏ.", [["Việc 1", ["nối|kết nối"]], ["Việc 2", ["tách|chia"]]]),
          R("Vì sao Switch loại bỏ được xung đột?", "Đọc địa chỉ MAC đích và chỉ gửi ra đúng cổng, tạo kết nối trực tiếp giữa từng cặp máy; nhiều frame cùng đích thì xếp hàng.", [["Cách gửi", ["đúng cổng|một cổng|1 cổng|trực tiếp|đường riêng|đúng máy|xếp hàng|hàng đợi|point to point|từng cặp"]], ["Dựa vào gì", ["mac|địa chỉ"]]]),
          R("Fast, Gigabit, 10 Gigabit Ethernet: tốc độ bao nhiêu? Loại nào không tương thích ngược?", "100 Mbps, 1000 Mbps, 10 Gbps. 10 Gigabit không tương thích ngược.", [["Tốc độ", ["100|100mbps", "1000|1gbps|1 gbps|1000mbps|1g", "10 gbps|10gbps|10000|10 gb|10g"], 3]])
        ],
        quiz: ["D141", "D484", "B67", "K84", "D156"] }
    ]
  });
})();
