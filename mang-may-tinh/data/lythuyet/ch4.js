// Bài học lý thuyết chương 4, bám theo slide "Tầng Giao vận".
window.LESSONS = window.LESSONS || [];
(function () {
  const F = window.FIG, { R, Q } = window.LK;
  window.LESSONS.push({
    id: 4, title: "Tầng Giao vận",
    story: "Bưu điện chỉ giao thư tới cổng trường. Ai mang thư tới đúng tay người nhận, kiểm tra có mất tờ nào không? Phòng văn thư, tức tầng Giao vận.",
    lessons: [
      { id: "4.1", title: "Phòng văn thư và bưu điện",
        guess: { q: "Bưu tá mang thư tới cổng trường 1000 cán bộ. Ai đưa thư tới đúng người?", o: ["Bưu tá đi từng phòng", "Phòng văn thư của trường", "Hiệu trưởng"], a: 1, e: "Bưu điện lo từ nơi này tới nơi kia. Văn thư lo trong nội bộ." },
        ideas: [
          { t: "Hai người, hai việc", fig: F.cols("So sánh tầng Giao vận và tầng Mạng", [["Giao vận", ["phòng văn thư", "tiến trình ↔ tiến trình", "chỉ ở 2 máy đầu cuối"]], ["Mạng", ["bưu điện", "máy ↔ máy", "chạy qua các router"]]]), h: "<b>Tầng Mạng</b> chuyển tin giữa <b>hai thiết bị</b>. <b>Tầng Giao vận</b> chuyển dữ liệu giữa <b>hai tiến trình</b> (chương trình đang chạy) trên hai thiết bị đó." },
          { t: "Kênh ảo", h: "Tầng Giao vận mở, giữ và đóng một <b>kênh truyền ảo</b> giữa hai tiến trình. Gọi là “ảo” vì hai bên tưởng như nói trực tiếp, không cần biết bên dưới chạy thế nào.<br><br>Nó <b>không chạy trên switch hay router</b>, chỉ ở máy đầu cuối, thường nằm trong <b>nhân hệ điều hành</b>." },
          { t: "Văn thư giỏi mấy cũng cần bưu điện", h: "Tầng Mạng (giao thức IP) <b>không hứa</b> thư tới nơi, đúng thứ tự hay nguyên vẹn. Muốn chắc chắn thì tầng Giao vận phải lo: <b>đúng thứ tự, không trùng, không mất, không lỗi bit</b>. TCP làm được, UDP thì không." }
        ],
        hook: { big: "Mạng: máy tới máy. Giao vận: tiến trình tới tiến trình.", h: "Bưu điện và văn thư. Router nằm bên bưu điện, không nằm bên văn thư." },
        recall: [
          R("Tầng Giao vận và tầng Mạng khác nhau ở chỗ chuyển dữ liệu giữa ai với ai?", "Giao vận: giữa hai tiến trình. Mạng: giữa hai thiết bị.", [["Tầng Giao vận", ["tiến trình|process|ứng dụng|chương trình"], 1, 0], ["Tầng Mạng", ["thiết bị|máy|host|trạm"], 1, 1]], { sub: [["giao vận", "transport"], ["tầng mạng", "mạng", "network"]] }),
          R("Tầng Giao vận hoạt động ở thiết bị nào? Có chạy trên router không?", "Ở thiết bị đầu cuối (máy phát và máy thu), không chạy trên router hay switch.", [["Ở đâu", ["đầu cuối|máy người dùng|pc|máy phát|trạm phát|hai máy|2 máy|máy tính"]], ["Trên router", ["không"]]]),
          R("Truyền tin cậy nghĩa là đảm bảo những gì?", "Đúng thứ tự, không trùng lặp, không thất lạc, không lỗi bit.", [["Ít nhất 3 điều", ["thứ tự", "trùng|lặp", "mất|thất lạc|đủ", "lỗi|chính xác|toàn vẹn|sai"], 3]])
        ],
        quiz: ["D52", "D46", "B47", "D86"] },

      { id: "4.2", title: "Số cổng: số phòng trong tòa nhà",
        guess: { q: "Máy bạn đang mở Zalo, YouTube và Gmail. Gói tin tới nơi, làm sao biết của ai?", o: ["Nhìn số cổng ghi trên gói", "Gửi cho cả ba", "Hỏi lại người gửi"], a: 0, e: "Địa chỉ IP là địa chỉ tòa nhà, số cổng là số phòng." },
        ideas: [
          { t: "Địa chỉ nhà + số phòng", fig: F.demux(), h: "<b>Số hiệu cổng (port)</b> định danh tiến trình. <b>Socket</b> là cửa ra vào của tiến trình, xác định bằng <b>địa chỉ IP + số hiệu cổng</b>. Mọi thứ gửi ra hay nhận vào đều qua cửa này." },
          { t: "Dồn kênh, phân kênh", h: "Lúc gửi: gom gói của nhiều chương trình, <b>dán nhãn cổng</b> vào từng gói. Đó là <b>Dồn kênh (Multiplexing)</b>.<br><br>Lúc nhận: <b>đọc nhãn, chia về đúng tiến trình</b>. Đó là <b>Phân kênh (Demultiplexing)</b>.<br><br>Nhãn gồm <b>cổng nguồn</b> và <b>cổng đích</b>, mỗi cái <b>16 bit</b>." },
          { t: "Phòng VIP và phòng thường", h: "Cổng từ <b>0 tới 65535</b>.<br>• <b>0 – 1023</b>: cổng <b>well-known</b>, dành sẵn cho dịch vụ nổi tiếng.<br>• <b>1024 – 65535</b>: tiến trình lấy ngẫu nhiên, hệ điều hành kiểm tra xem đã có ai dùng chưa.<br><br>Server ngồi chờ ở cổng well-known để client biết đường mà tìm." },
          { t: "Mấy số phòng phải thuộc", fig: F.fields("Các cổng mặc định", [[["FTP 21", 1], ["Telnet 23", 1], ["SMTP 25", 1]], [["DNS 53", 1], ["HTTP 80", 1, 1], ["POP3 110", 1]], [["IMAP 143", 1], ["HTTPS 443", 1, 1]]]), h: "Ba số sát nhau: <b>21, 23, 25</b> là FTP, Telnet, SMTP." }
        ],
        hook: { big: "IP = tòa nhà, cổng = số phòng", h: "21 – 23 – 25: <b>F</b>ile, <b>T</b>elnet, thư. 53 hỏi tên, 80 xem web." },
        recall: [
          R("Socket được xác định bằng 2 thứ gì?", "Địa chỉ IP và số hiệu cổng.", [["Cả 2 thứ", ["ip", "cổng|port"], 2]]),
          R("Dồn kênh và phân kênh, bên nào làm việc nào?", "Dồn kênh: bên gửi gắn thông tin đánh dấu (số cổng) vào gói. Phân kênh: bên nhận dựa vào đó chuyển đúng tiến trình.", [["Dồn kênh", ["gửi|phát|gắn|dán|đánh dấu|gom"], 1, 0], ["Phân kênh", ["nhận|thu|chia|đúng tiến trình|đọc"], 1, 1]], { sub: [["dồn kênh", "dồn", "multiplexing"], ["phân kênh", "phân", "demultiplexing"]] }),
          R("Cổng well-known nằm trong khoảng nào? Cổng 21, 25, 53, 80 của ai?", "0 đến 1023. 21: FTP, 25: SMTP, 53: DNS, 80: HTTP.", [["Khoảng số", ["1023"]], ["Đủ 4 dịch vụ", ["ftp", "smtp|email|mail|thư", "dns|tên miền", "http|web|www"], 4]])
        ],
        quiz: ["B16", "M25", "B57", "D59", "D393"] },

      { id: "4.3", title: "UDP: ném qua hàng rào",
        guess: { q: "Gọi video bị mất một khung hình. Nên làm gì?", o: ["Dừng lại, gửi lại khung đó", "Kệ, chiếu tiếp"], a: 1, e: "Gửi lại thì đã muộn, chỉ làm giật hình thêm. Vì thế gọi video hợp với UDP." },
        ideas: [
          { t: "Cứ ném, không gọi trước", h: "<b>UDP</b> (User Datagram Protocol) là kiểu <b>phi kết nối</b>: không thiết lập kết nối, không báo nhận, không sắp thứ tự. Gói có thể <b>mất hoặc tới lộn xộn</b>.<br><br>Bù lại: <b>nhanh, gọn</b>. Thực tế tỷ lệ giao đúng vẫn từ <b>99%</b> trở lên." },
          { t: "Phong bì chỉ có 4 dòng", fig: F.fields("Header của UDP", [[["Cổng nguồn", 1, 1], ["Cổng đích", 1, 1]], [["Length", 1], ["Checksum", 1]], [["Dữ liệu", 1]]], "4 trường x 16 bit = 8 byte"), h: "Header UDP chỉ <b>8 byte</b> (TCP tới 20 byte). <b>Length</b> tính bằng byte, gồm cả header.<br><br>UDP chỉ làm 2 việc: <b>dồn/phân kênh</b> và <b>phát hiện lỗi thô sơ</b>." },
          { t: "Ai dùng UDP?", h: "Ai cần <b>nhanh</b> hơn cần đủ: <b>DNS, VoIP, xem video, game online, SNMP, RIP</b>.<br><br>UDP <b>không kiểm soát tốc độ gửi, không chống tắc nghẽn</b>. Bên nhận không kịp thì tràn bộ đệm, mất dữ liệu." }
        ],
        hook: { big: "UDP: nhanh – gọn – kệ", h: "<b>U</b>DP = <b>Ứ</b> cần biết bạn nhận được chưa. Header <b>8</b> byte." },
        recall: [
          R("Vì sao UDP nhanh hơn TCP?", "Không phải thiết lập kết nối, không báo nhận, không theo dõi trạng thái, header nhỏ chỉ 8 byte.", [["Ít nhất 1 lý do", ["không thiết lập|không cần thiết lập|không phải thiết lập|không kết nối|phi kết nối|không cần kết nối|bắt tay", "báo nhận|ack|xác nhận", "header|8 byte|nhỏ", "trạng thái|ít chức năng|đơn giản|không kiểm soát"], 1]]),
          R("Header của UDP có 4 trường nào? Dài bao nhiêu?", "Cổng nguồn, cổng đích, Length, Checksum. 8 byte.", [["Các trường", ["cổng nguồn|source", "cổng đích|destination", "length|độ dài|chiều dài", "checksum"], 3], ["Độ dài", ["8"]]]),
          R("Kể 3 ứng dụng dùng UDP.", "DNS, VoIP, xem video trực tuyến, game online, SNMP, RIP.", [["Đủ 3", ["dns", "voip|gọi điện|điện thoại|gọi video|call", "video|streaming|stream|livestream", "game", "snmp", "rip", "sip|rtp"], 3]])
        ],
        quiz: ["D371", "D377", "D381", "B51", "M9"] },

      { id: "4.4", title: "TCP: gửi thư bảo đảm",
        guess: { q: "Tải một file cài đặt, thiếu đúng 1 byte thì sao?", o: ["Vẫn chạy bình thường", "File hỏng"], a: 1, e: "Nên việc này phải dùng TCP, giao thức chăm chút từng gói." },
        ideas: [
          { t: "TCP và UDP cạnh nhau", fig: F.cols("So sánh TCP và UDP", [["TCP", ["gọi trước rồi mới nói", "đủ, đúng thứ tự", "header 20 byte", "web, mail, file"]], ["UDP", ["cứ thế mà gửi", "có thể mất, lộn xộn", "header 8 byte", "DNS, VoIP, game"]]]), h: "<b>TCP</b> là kiểu <b>hướng kết nối</b>, truyền <b>tin cậy</b>. Dồn/phân kênh và checksum thì giống hệt UDP." },
          { t: "Phong bì của TCP", fig: F.fields("Header của TCP", [[["Cổng nguồn", 1], ["Cổng đích", 1]], [["Sequence number", 1, 1]], [["ACK number", 1, 1]], [["Offset", 2], ["Dự trữ", 2], ["9 cờ", 2, 1], ["Window Size", 4]], [["Checksum", 1], ["Urgent pointer", 1]]]), h: "Thêm so với UDP:<br>• <b>Sequence number</b>: số thứ tự gói.<br>• <b>ACK number</b>: xác nhận đã nhận.<br>• <b>Window Size</b>: bên nhận còn chỗ trống bao nhiêu byte.<br>• <b>Data Offset</b>: header dài bao nhiêu, tức dữ liệu bắt đầu ở đâu." },
          { t: "Mấy lá cờ", h: "<b>SYN</b>: xin mở kết nối.<br><b>ACK</b>: xác nhận.<br><b>FIN</b>: tôi gửi xong rồi.<br><b>RST</b>: cắt kết nối, từ chối.<br><b>PSH</b>: đưa ngay lên tầng ứng dụng.<br><b>URG</b>: có dữ liệu khẩn." }
        ],
        hook: { big: "SYN mở, FIN đóng, RST đập", h: "Sequence = số trang. ACK = “đã nhận”. Window = “còn chừng này chỗ”." },
        recall: [
          R("So sánh TCP và UDP: kết nối, độ tin cậy, độ dài header.", "TCP: hướng kết nối, tin cậy, 20 byte. UDP: phi kết nối, không tin cậy, 8 byte.", [["TCP (ít nhất 2 ý)", ["hướng kết nối|có kết nối|kết nối trước|bắt tay", "tin cậy|đảm bảo|chính xác|đủ", "20"], 2, 0], ["UDP (ít nhất 2 ý)", ["phi kết nối|không kết nối|không cần kết nối", "không tin cậy|không đảm bảo|mất|kém tin cậy|nhanh", "8"], 2, 1]], { sub: [["tcp"], ["udp"]] }),
          R("Sequence number và Window Size để làm gì?", "Sequence number: số thứ tự gói, để ráp đúng thứ tự và biết gói nào mất. Window Size: bên thu báo còn nhận được bao nhiêu byte.", [["Sequence number", ["thứ tự|ráp|sắp xếp|đánh số"], 1, 0], ["Window Size", ["nhận được|còn trống|vùng đệm|bộ đệm|buffer|còn chỗ|tiếp nhận|bao nhiêu"], 1, 1]], { sub: [["sequence number", "sequence", "seq"], ["window size", "window", "windows size"]] }),
          R("Cờ SYN, FIN, RST dùng khi nào?", "SYN: thiết lập kết nối. FIN: kết thúc gửi. RST: cắt hoặc từ chối kết nối.", [["SYN", ["thiết lập|mở|bắt tay|xin kết nối|yêu cầu"], 1, 0], ["FIN", ["kết thúc|xong|đóng|hết"], 1, 1], ["RST", ["cắt|từ chối|đóng|hủy|huỷ|reset"], 1, 2]], { sub: [["syn"], ["fin"], ["rst"]] })
        ],
        quiz: ["D366", "D368", "D376", "M16", "M17"] },

      { id: "4.5", title: "Bắt tay 3 bước, chia tay 4 bước",
        guess: { q: "Gọi điện, trước khi vào chuyện hai người nói gì?", o: ["Vào chuyện luôn", "“Alo nghe không?” – “Nghe, bạn nghe tôi không?” – “Nghe”"], a: 1, e: "Đúng ba câu. TCP làm y như vậy." },
        ideas: [
          { t: "Alo ba câu", fig: F.seq("Bắt tay ba bước", "Client", "Server", [[">", "SYN  (seq = x)"], ["<", "SYN-ACK  (ack = x+1)"], [">", "ACK  (ack = y+1)"]]), h: "1. Client gửi <b>SYN</b>: cờ SYN = 1, số thứ tự ngẫu nhiên x.<br>2. Server đồng ý: <b>SYN-ACK</b>, xác nhận x+1, kèm số ngẫu nhiên y.<br>3. Client gửi <b>ACK</b>: xác nhận y+1. Xong, bắt đầu truyền." },
          { t: "Server từ chối thì sao?", h: "Server gửi lại gói có <b>SYN = 0, RST = 1</b>.<br><br>Hacker lợi dụng bước này để tấn công <b>DOS</b>: “alo” hàng loạt rồi bỏ đó, server chờ mòn mỏi hết tài nguyên." },
          { t: "Chia tay phải bốn bước", fig: F.seq("Đóng kết nối bốn bước", "Client", "Server", [[">", "FIN: tôi nói xong"], ["<", "ACK: ừ, biết rồi"], ["<", "FIN: tôi cũng xong"], [">", "ACK: ừ, chào nhé"]]), h: "Mỗi chiều phải đóng riêng nên cần <b>2 cặp FIN – ACK</b>. Bên nào cũng được quyền chủ động đóng. Đóng xong thì giải phóng bộ đệm." }
        ],
        hook: { big: "Mở: SYN → SYN-ACK → ACK", h: "Đóng: FIN → ACK → FIN → ACK. Chào thì nhanh (3), chia tay thì lâu (4)." },
        recall: [
          R("Kể 3 bước bắt tay của TCP.", "Client gửi SYN → server trả SYN-ACK → client gửi ACK.", [["3 gói, đúng thứ tự", ["syn", "syn ack|synack", "ack"], 3]], { order: 1 }),
          R("Đóng kết nối gồm 4 gói nào?", "FIN → ACK → FIN → ACK.", [["Hai loại gói", ["fin", "ack"], 2]]),
          R("Server không đồng ý kết nối thì trả lời thế nào?", "Gửi gói có cờ RST = 1 và SYN = 0.", [["Lá cờ dùng để từ chối", ["rst|reset"]]])
        ],
        quiz: ["B13", "M24", "D365", Q("Trong gói SYN-ACK, số ACK number server gửi về bằng bao nhiêu nếu client gửi số thứ tự x?", ["x + 1", "x", "x − 1", "Luôn bằng 0"], "Nghĩa là “tôi đã nhận x, chờ x + 1”.")] },

      { id: "4.6", title: "Checksum: cộng lại xem có khớp không",
        guess: { q: "Đưa bạn 5 tờ tiền kèm mẩu giấy ghi “tổng 700 nghìn”. Kiểm tra bằng cách nào?", o: ["Cộng lại rồi so với giấy", "Nhìn màu tiền", "Không thể kiểm tra"], a: 0, e: "Checksum đúng như thế: gửi dữ liệu kèm tổng." },
        ideas: [
          { t: "Bên gửi làm 2 bước", h: "Checksum dài <b>16 bit</b>, dùng cho cả TCP và UDP:<br>1. <b>Cộng</b> tất cả các từ 16 bit (tràn số thì cộng phần tràn vào cuối).<br>2. Lấy <b>bù 1</b> của tổng, tức <b>đảo hết bit</b>: 0 thành 1, 1 thành 0." },
          { t: "Bên nhận cộng tất", fig: F.fields("Tổng cộng với checksum ra toàn bit 1", [[["Tổng", 2], ["0100101011000001", 5]], [["Checksum", 2], ["1011010100111110", 5]], [["Cộng lại", 2], ["1111111111111111", 5, 1]]]), h: "Cộng hết dữ liệu <b>kể cả checksum</b>:<br>• ra <b>toàn bit 1</b> → không thấy lỗi.<br>• có <b>bit 0</b> → chắc chắn lỗi.<br><br>Dễ hiểu: một số cộng với chính nó đảo ngược thì luôn ra toàn 1." },
          { t: "Có qua mặt được không?", h: "Có. Nếu một bit tăng và một bit <b>cùng cột</b> ở từ khác giảm thì tổng không đổi, checksum không phát hiện ra. Vì vậy đây chỉ là cách kiểm tra <b>đơn giản</b>." }
        ],
        hook: { big: "Cộng → đảo → cộng lại ra toàn 1", h: "Thấy một số 0 trong kết quả là có lỗi." },
        recall: [
          R("Bên gửi tính checksum thế nào?", "Cộng tất cả các từ 16 bit, rồi lấy bù 1 (đảo bit) của tổng.", [["Bước 1", ["cộng|tổng"]], ["Bước 2", ["bù 1|đảo|bù một|ngược"]]]),
          R("Bên nhận kết luận không lỗi khi nào?", "Cộng tất cả kể cả checksum, kết quả toàn bit 1.", [["Kết quả phải ra sao", ["toàn bit 1|toàn 1|toàn số 1|đều là 1|đều bằng 1|tất cả bit 1|tất cả là 1|toàn bộ là 1|không có bit 0|không có số 0"]]])
        ],
        quiz: ["B44", "M41", "B29", "B23", "D367"] },

      { id: "4.7", title: "Nhận được chưa? ACK và đồng hồ đếm giờ",
        guess: { q: "Nhắn “đi ăn không?” mà 10 phút chưa thấy trả lời. Bạn làm gì?", o: ["Nhắn lại", "Coi như họ đồng ý"], a: 0, e: "Quá giờ không thấy trả lời thì gửi lại. TCP làm vậy, gọi là time-out." },
        ideas: [
          { t: "Đã nhận, cảm ơn", fig: F.seq("Gửi gói, nhận ACK, mất thì phát lại", "Trạm phát", "Trạm thu", [[">", "gói 1"], ["<", "ACK 1"], [">", "gói 2 (bị mất giữa đường)"], [">", "hết giờ: phát lại gói 2"]]), h: "Bên thu kiểm tra checksum: đúng thì gửi <b>ACK</b>. Gói lỗi thì có hai cách báo:<br>• gửi <b>NAK</b> (gói hỏng), hoặc<br>• <b>im lặng</b>, bên phát tự biết nhờ <b>time-out</b> rồi phát lại." },
          { t: "Lỡ ACK bị lạc thì sao?", h: "Gói tới nơi an toàn, nhưng ACK lạc. Bên phát hết giờ nên gửi lại → bên thu <b>nhận hai lần</b>.<br><br>Cách chữa: <b>đánh số thứ tự</b> (Sequence Number). Thấy số trùng thì bỏ bản thừa." },
          { t: "Kết quả cuối", h: "Checksum + ACK + time-out + số thứ tự = gói tới đích <b>đúng nội dung, đúng thứ tự, đúng một lần</b>." }
        ],
        hook: { big: "ACK – Hết giờ – Đánh số", h: "ACK chống mất, đồng hồ chống chờ mãi, đánh số chống trùng." },
        recall: [
          R("Bên phát làm sao biết gói bị mất khi bên thu không báo gì?", "Khởi động đồng hồ khi gửi, quá time-out không nhận được ACK thì coi như lỗi và phát lại.", [["Dấu hiệu", ["timeout|time out|hết giờ|quá thời gian|quá giờ|đồng hồ|không nhận được ack|không thấy ack"]], ["Hành động", ["gửi lại|phát lại|truyền lại"]]]),
          R("Khi nào gói bị nhận hai lần? Chữa bằng cách nào?", "Khi gói tới nơi nhưng ACK bị thất lạc nên bên phát gửi lại. Chữa bằng đánh số thứ tự gói.", [["Nguyên nhân", ["ack bị|ack mất|mất ack|lạc ack|ack lạc|ack thất lạc|không nhận được ack|ack"]], ["Cách chữa", ["đánh số|số thứ tự|sequence"]]]),
          R("ACK và NAK khác nhau thế nào?", "ACK: đã nhận đúng. NAK: gói bị lỗi.", [["ACK", ["đã nhận|nhận được|nhận đúng|an toàn|thành công|ok|đúng"], 1, 0], ["NAK", ["lỗi|hỏng|sai|không nhận"], 1, 1]], { sub: [["ack"], ["nak"]] })
        ],
        quiz: ["D58", "D380", "D379", "B64"] },

      { id: "4.8", title: "Đừng rót tràn ly, đừng làm tắc đường",
        guess: { q: "Rót nước vào ly bạn mình, ai nên quyết định khi nào dừng?", o: ["Người rót tự đoán", "Người cầm ly báo “còn chừng này chỗ”"], a: 1, e: "Đó là kiểm soát lưu lượng: bên thu báo chỗ trống." },
        ideas: [
          { t: "Hai chuyện dễ lẫn", fig: F.cols("Kiểm soát lưu lượng và chống tắc nghẽn", [["Flow control", ["sợ tràn ly", "do bên thu yếu", "nhìn Window Size"]], ["Congestion", ["sợ tắc đường", "do mạng đông", "nhìn gói bị mất"]]]), h: "<b>Kiểm soát lưu lượng</b> (flow control) bảo vệ <b>bên nhận</b>. <b>Chống tắc nghẽn</b> (congestion control) bảo vệ <b>đường truyền</b>. UDP không có cả hai." },
          { t: "Kiểm soát lưu lượng", h: "Bên thu liên tục báo <b>chỗ trống còn lại</b> trong vùng đệm qua trường <b>Window Size</b>. Bên phát dựa vào đó mà gửi vừa đủ." },
          { t: "Gửi liền tay: pipeline", h: "Gửi một gói rồi ngồi chờ ACK thì quá chậm. <b>Pipeline</b>: gửi <b>nhiều gói cùng lúc</b> không cần chờ. Hai bên cần <b>bộ đệm</b>, gói phải <b>đánh số</b>." },
          { t: "Nhích ga, thấy kẹt thì nhả", fig: F.flow("Tăng dần, mất gói thì giảm, rồi lại tăng", ["x nhỏ", "tăng dần", "mất gói", "giảm x"], "x = số gói được gửi khi chưa có ACK. Lặp mãi", { main: [2], back: true }), h: "TCP bắt đầu với x nhỏ, êm thì <b>tăng dần</b>. Khi <b>mất gói</b> (time-out hoặc nhận <b>hai ACK trùng</b>) thì <b>giảm</b>. Vì băng thông luôn thay đổi nên TCP lặp lại mãi." }
        ],
        hook: { big: "Flow: sợ tràn ly. Congestion: sợ kẹt đường.", h: "Window Size thuộc về cái ly." },
        recall: [
          R("Flow control khác congestion control ở chỗ nào?", "Flow control: không làm tràn bộ đệm bên thu. Congestion control: không làm nghẽn đường truyền mạng.", [["Flow control lo cho ai", ["bên thu|trạm thu|bên nhận|người nhận|bộ đệm|vùng đệm|buffer|tràn"], 1, 0], ["Congestion control lo cho ai", ["đường|mạng|nghẽn|tắc"], 1, 1]], { sub: [["flow control", "flow", "kiểm soát lưu lượng"], ["congestion control", "congestion", "chống tắc nghẽn"]] }),
          R("Pipeline là gì?", "Gửi nhiều gói tin liên tiếp mà không chờ ACK của từng gói.", [["Gửi thế nào", ["nhiều gói|nhiều|đồng thời|liên tiếp|liên tục"]], ["Bỏ qua cái gì", ["không chờ|không cần chờ|không đợi|không cần đợi|chưa nhận ack|khỏi chờ"]]]),
          R("TCP nhận ra tắc nghẽn bằng dấu hiệu nào, và phản ứng ra sao?", "Mất gói: time-out hoặc nhận hai ACK trùng. Phản ứng: giảm tốc độ phát.", [["Dấu hiệu", ["mất gói|timeout|time out|ack trùng|hai ack|2 ack|hết giờ|gói tin mất"]], ["Phản ứng", ["giảm|chậm|hạ"]]])
        ],
        quiz: ["M40", "D373", "M4", "D374"] }
    ]
  });
})();
