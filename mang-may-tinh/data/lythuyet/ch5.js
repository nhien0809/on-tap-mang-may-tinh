// Bài học lý thuyết chương 5, bám theo slide "Tầng Mạng".
window.LESSONS = window.LESSONS || [];
(function () {
  const F = window.FIG, { R, Q } = window.LK;
  window.LESSONS.push({
    id: 5, title: "Tầng Mạng",
    story: "Chương dài nhất: gói tin đi từ thành phố này sang thành phố khác. Phải biết địa chỉ nhà, biết hỏi đường ở từng ngã tư, và biết tránh chỗ kẹt.",
    lessons: [
      { id: "5.1", title: "Dừng ở từng ngã tư: Store and Forward",
        guess: { q: "Gói tin từ Hà Nội vào Sài Gòn chạy một mạch hay dừng dọc đường?", o: ["Chạy một mạch", "Dừng ở từng router"], a: 1, e: "Mỗi router là một trạm: kiểm tra, hỏi đường, rồi đi tiếp." },
        ideas: [
          { t: "Trạm trung chuyển", fig: F.storeFwd(), h: "Router nhận gói tin, <b>cất tạm vào bộ nhớ đệm (buffer)</b>, <b>kiểm tra checksum</b>, <b>chạy thuật toán tìm đường</b>, rồi chuyển sang router kế. Đó là <b>Store and Forward</b>." },
          { t: "Nhiệm vụ của tầng Mạng", h: "<b>Tìm đường đi tốt nhất</b>, thiết lập đường truyền, tránh tắc nghẽn. Gói dữ liệu ở tầng này gọi là <b>datagram</b> hay <b>packet</b>." },
          { t: "Gọi điện hay gửi thư", fig: F.cols("So sánh hướng kết nối và phi kết nối", [["Hướng kết nối", ["như gọi điện", "đặt tuyến trước", "tin cậy (ATM)"]], ["Phi kết nối", ["như gửi thư", "gửi luôn, mỗi gói tự đi", "không chắc chắn (IP)"]]]), h: "<b>Hướng kết nối</b>: xác định trước một tuyến gọi là <b>mạch ảo</b>, mạng lo cả kiểm soát luồng, phục hồi lỗi.<br><br><b>Phi kết nối</b>: mỗi gói mang <b>đủ địa chỉ đích</b>, đi độc lập. <b>IP là phi kết nối</b>, độ tin cậy để tầng Giao vận lo." }
        ],
        hook: { big: "Cất – Kiểm – Tìm – Chuyển", h: "Store = cất, Forward = chuyển. Ở giữa là kiểm tra và tìm đường." },
        recall: [
          R("Store and Forward: router làm gì với gói tin?", "Lưu tạm vào bộ đệm, kiểm tra checksum, tìm đường rồi chuyển tới router tiếp theo.", [["Ít nhất 3 việc", ["lưu|cất|bộ đệm|buffer|store", "checksum|kiểm tra", "tìm đường|định tuyến|hỏi đường", "chuyển|gửi|forward"], 3]]),
          R("IP là giao thức hướng kết nối hay phi kết nối? Vậy ai lo độ tin cậy?", "Phi kết nối. Tầng Giao vận ở hai đầu cuối lo.", [["Loại", ["phi kết nối|không kết nối|connectionless"]], ["Ai lo", ["giao vận|tcp|transport|đầu cuối"]]])
        ],
        quiz: ["B9", "D64", "D83", "B12"] },

      { id: "5.2", title: "Hỏi đường: định tuyến và tracert",
        guess: { q: "Đường tốt nhất tới đích là đường nào?", o: ["Luôn là đường ngắn nhất", "Tùy tiêu chí: nhanh, rẻ hay an toàn"], a: 1, e: "Như đi Google Maps: có lúc chọn nhanh, có lúc chọn không thu phí." },
        ideas: [
          { t: "Định tuyến là việc số một", h: "<b>Định tuyến (routing)</b>: chọn con đường tốt nhất cho gói tin. Tiêu chí <b>không cố định</b>, do người quản trị đặt: <b>cước phí, thời gian, độ an toàn, số router phải qua (hop-count)</b>.<br><br>Phải <b>cập nhật liên tục</b> vì mạng luôn thay đổi." },
          { t: "Hop: mỗi lần nhảy qua một router", fig: F.flow("Ba hop từ máy bạn tới đích", ["Bạn", "Router", "Router", "Đích"], "mỗi lần qua một router = 1 hop", { main: [1, 2] }), h: "Lệnh <b>tracert</b> (Linux, macOS: traceroute) hiện mọi router dọc đường. Cách làm: gửi gói echo với <b>TTL tăng dần</b> 1, 2, 3... TTL hết ở router nào thì router đó báo lại." },
          { t: "ICMP: người báo tin", h: "<b>ICMP</b> thuộc <b>tầng Mạng</b>, dùng để <b>báo lỗi</b> (không tới được đích, quá thời gian), <b>kiểm tra kết nối</b> (ping, tracert dùng nó), và cho router trao đổi trạng thái." },
          { t: "Nguyên tắc tối ưu", h: "Nếu J nằm trên đường tốt nhất từ I tới K, thì đoạn từ <b>J tới K cũng là tốt nhất</b>.<br><br>Gom hết đường tốt nhất về một đích sẽ thành một <b>cây không có vòng lặp</b>, gọi là <b>sink-tree</b>." }
        ],
        hook: { big: "tracert = thử TTL 1, 2, 3...", h: "Ping hỏi “có đó không?”. Tracert hỏi “đi qua những ai?”. Cả hai nhờ ICMP." },
        recall: [
          R("Kể 3 tiêu chí đánh giá một tuyến đường.", "Cước phí, thời gian truyền, độ an toàn, số router phải qua (hop-count).", [["Ít nhất 3 tiêu chí", ["cước|chi phí|giá|tiền|phí", "thời gian|nhanh|tốc độ", "an toàn|bảo mật", "hop|số router|router trung gian|khoảng cách"], 3]]),
          R("tracert làm cách nào để tìm ra từng router?", "Gửi nhiều gói echo qua ICMP, mỗi lần tăng dần TTL cho tới khi tới đích.", [["Thay đổi cái gì", ["ttl|time to live"]], ["Thay đổi thế nào", ["tăng"]]]),
          R("ICMP thuộc tầng nào, dùng để làm gì?", "Tầng Mạng. Báo lỗi và kiểm tra kết nối (ping, tracert).", [["Tầng", ["mạng|network"]], ["Việc", ["báo lỗi|kiểm tra|chẩn đoán|thông báo|ping|tracert"]]])
        ],
        quiz: ["B3", "B8", "B46", "D363", "D340"] },

      { id: "5.3", title: "Link State và Distance Vector: bản đồ hay hỏi hàng xóm",
        guess: { q: "Muốn biết đường tới chợ, cách nào chắc hơn?", o: ["Cầm bản đồ cả thành phố", "Hỏi hàng xóm, họ lại hỏi hàng xóm khác"], a: 0, e: "Cầm bản đồ là Link State. Hỏi hàng xóm là Distance Vector." },
        ideas: [
          { t: "Hai kiểu tìm đường", fig: F.cols("So sánh Link State và Distance Vector", [["Link State", ["có bản đồ cả mạng", "đổi là báo ngay", "tập trung, toàn cục", "Dijkstra, OSPF"]], ["Distance Vector", ["chỉ hỏi hàng xóm", "báo theo định kỳ", "phân tán", "RIP, IGRP"]]]), h: "<b>Distance Vector</b>: mỗi nút chỉ biết <b>nút kế tiếp</b>, không biết cả đường. Hạn chế: giới hạn hop (<b>RIP tối đa 15</b>), <b>hội tụ chậm</b>, tốn băng thông vì cứ định kỳ gửi." },
          { t: "Dijkstra: vết dầu loang", h: "Thuật toán của <b>Dijkstra (1959)</b> tìm đường ngắn nhất từ <b>một đỉnh tới mọi đỉnh</b>. Mỗi lượt: <b>chọn đỉnh gần nhất chưa chốt</b>, chốt nó, rồi xem đi qua nó có rút ngắn được cho các đỉnh khác không.<br><br>Trọng số <b>không âm</b>. Độ phức tạp <b>O(n²)</b>. Vì cần biết toàn mạng nên nó là kiểu <b>Link State</b>." },
          { t: "Hai cặp phân loại nữa", h: "<b>Tập trung</b> (một trung tâm tính hộ) ↔ <b>Phân tán</b> (mỗi router tự tìm, trao đổi với nhau).<br><br><b>Tĩnh, không thích nghi</b> (nạp sẵn từ lúc khởi động) ↔ <b>Động, thích nghi</b> (tự cập nhật khi mạng thay đổi)." }
        ],
        hook: { big: "Link State: bản đồ. Distance Vector: tin đồn.", h: "Bản đồ sửa là biết ngay. Tin đồn thì phải chờ người ta kể, nên chậm và dễ sai." },
        recall: [
          R("Link State và Distance Vector khác nhau về thông tin và thời điểm cập nhật thế nào?", "Link State: biết toàn mạng, cập nhật ngay khi có thay đổi. Distance Vector: chỉ trao đổi với hàng xóm, cập nhật định kỳ.", [["Link State", ["ngay|toàn mạng|toàn bộ|bản đồ|toàn cục|khi có thay đổi|khi thay đổi|tập trung|cả mạng"], 1, 0], ["Distance Vector", ["định kỳ|hàng xóm|chu kỳ|kế tiếp|lân cận|phân tán"], 1, 1]], { sub: [["link state", "ls"], ["distance vector", "dv"]] }),
          R("Mỗi lượt Dijkstra chọn đỉnh nào? Điều kiện của trọng số?", "Chọn đỉnh chưa chốt có khoảng cách nhỏ nhất. Trọng số không âm.", [["Chọn đỉnh nào", ["nhỏ nhất|gần nhất|min|ngắn nhất|bé nhất"]], ["Trọng số", ["không âm|dương|lớn hơn 0"]]]),
          R("Định tuyến tĩnh khác động ở đâu?", "Tĩnh: nạp sẵn, không tự cập nhật. Động: tự cập nhật khi mạng thay đổi.", [["Tĩnh", ["sẵn|không cập nhật|không tự|cố định|không thay đổi|không thích nghi|không đổi|thủ công"], 1, 0], ["Động", ["tự cập nhật|tự động|cập nhật|thích nghi|thay đổi"], 1, 1]], { sub: [["tĩnh"], ["động"]] })
        ],
        quiz: ["B5", "D140", Q("Vì sao Dijkstra thuộc loại Link State?", ["Cần biết thông tin toàn mạng để chọn đỉnh gần nhất", "Chỉ trao đổi với hàng xóm", "Cập nhật theo định kỳ", "Giới hạn 15 hop"], "Muốn tìm min thì phải thấy hết mọi nút."), Q("Hạn chế nào là của Distance Vector so với Link State?", ["Thời gian hội tụ dài", "Phải biết toàn bộ bản đồ mạng", "Không dùng được khi có nhiều router", "Chỉ chạy trên mạng không dây"], "Tin phải truyền dần từ hàng xóm này sang hàng xóm khác.")] },

      { id: "5.4", title: "Đi lòng vòng (Loop) và bản đồ thế giới (BGP)",
        guess: { q: "A chỉ sang B, B lại chỉ về A. Gói tin sẽ ra sao?", o: ["Tới đích chậm hơn", "Chạy qua chạy lại mãi"], a: 1, e: "Đó là hiện tượng Loop." },
        ideas: [
          { t: "Tin tới muộn", fig: F.loop(), h: "A đi C qua B. Đường <b>B – C đứt</b>, B biết nhưng <b>phải chờ tới chu kỳ</b> mới báo A. B lại nghe A nói “tôi có đường tới C”, thế là B gửi ngược về A. A gửi lại B. <b>Loop</b>.<br><br>Loop xảy ra với <b>Distance Vector</b> vì cập nhật định kỳ. <b>Link State không bị</b> vì báo ngay." },
          { t: "Đừng kể lại chuyện cho người vừa kể", h: "Cách chữa <b>Split Horizon</b>: router <b>không gửi thông tin ngược lại cổng mà nó vừa nhận thông tin đó</b>. Bạn kể tôi nghe, tôi không kể lại cho chính bạn như chuyện mới." },
          { t: "AS và BGP: định tuyến giữa các nước", h: "<b>AS</b> (hệ thống tự trị): một mạng lớn có <b>chung chính sách định tuyến</b>, như mạng của Viettel, VNPT. Internet = nhiều AS nối lại.<br><br><b>Bên trong AS</b>: OSPF, RIP, EIGRP.<br><b>Giữa các AS</b>: <b>BGP</b>, chọn đường theo <b>chính sách</b> chứ không chỉ khoảng cách. BGP thuộc loại <b>Path Vector</b>, chạy trên <b>TCP</b>, nằm ở <b>tầng Ứng dụng</b>." }
        ],
        hook: { big: "Trong nhà OSPF, ra ngõ BGP", h: "BGP = <b>B</b>order = biên giới. Loop là bệnh của Distance Vector." },
        recall: [
          R("Vì sao Distance Vector hay bị Loop còn Link State thì không?", "Distance Vector cập nhật định kỳ nên tin sự cố tới muộn. Link State báo ngay khi mạng thay đổi.", [["Distance Vector", ["định kỳ|chu kỳ|muộn|chậm|phải chờ|phải đợi"], 1, 0], ["Link State", ["ngay|lập tức|tức thì"], 1, 1]], { sub: [["distance vector", "dv"], ["link state", "ls"]] }),
          R("Split Horizon quy định gì?", "Router không gửi thông tin cập nhật ngược lại cổng mà từ đó nó đã nhận thông tin.", [["Cấm làm gì", ["không gửi|không được gửi|không báo|không kể|không truyền"]], ["Với cổng nào", ["cổng|ngược|gửi lại|trở lại|đã nhận|vừa nhận|nơi đã"]]]),
          R("BGP dùng ở đâu, chọn đường dựa trên gì?", "Dùng giữa các AS. Dựa trên chính sách, quy tắc chứ không chỉ khoảng cách ngắn nhất.", [["Dùng ở đâu", ["giữa các as|các as|as|hệ thống tự trị|toàn cầu|liên vùng"]], ["Dựa trên", ["chính sách|quy luật|quy tắc|luật"]]])
        ],
        quiz: [
          Q("Loop thường xảy ra với loại giao thức định tuyến nào?", ["Distance Vector", "Link State", "Path Vector", "ICMP"], "Vì cập nhật theo chu kỳ, tin sự cố tới muộn."),
          Q("Giao thức nào dùng để định tuyến giữa các AS?", ["BGP", "RIP", "OSPF", "EIGRP"], "Ba giao thức kia dùng bên trong một AS."),
          Q("Mệnh đề nào đúng về BGP?", ["Chạy trên TCP và thuộc tầng Ứng dụng của TCP/IP", "Chạy trên UDP và thuộc tầng Giao vận", "Chỉ xét số hop ít nhất", "Là giao thức Link State thuần túy"], "BGP là Path Vector, chọn đường theo chính sách.")
        ] },

      { id: "5.5", title: "Kẹt xe trên mạng và hai cái xô",
        guess: { q: "Xô nước thủng đáy: đổ ào ào thì nước chảy ra thế nào?", o: ["Chảy ào theo", "Vẫn chảy đều"], a: 1, e: "Lỗ thủng to chừng nào thì chảy chừng đó. Leaky Bucket dùng ý này." },
        ideas: [
          { t: "Vì sao tắc?", h: "Gửi nhiều hơn sức chở thì gói bị mất, càng thêm càng tắc, có thể <b>đứng hẳn</b>. Nguyên nhân: một trạm bỗng <b>thành tâm điểm</b>, <b>thiết bị yếu</b>, <b>hỏng hóc hay phá hoại</b>.<br><br><b>Thắt cổ chai (bottleneck)</b>: một chỗ yếu kéo cả hệ thống chậm theo." },
          { t: "Leaky Bucket: xô thủng", fig: F.leaky(), h: "Gói tin đổ vào nhanh chậm thất thường, <b>ra luôn đều một tốc độ</b>. Xô chính là bộ đệm." },
          { t: "Token Bucket: xô đựng vé", h: "Xô không chứa gói tin mà chứa <b>token (vé truyền tin)</b>, sinh ra <b>đều đặn</b>. Muốn gửi gói thì phải có vé.<br><br>Lúc rảnh thì vé tích lại, nên khi cần có thể <b>gửi dồn một đợt</b>. Đó là điểm linh hoạt hơn xô thủng." }
        ],
        hook: { big: "Leaky: ra đều. Token: có vé mới đi.", h: "Xô thủng đựng <b>gói</b>, xô vé đựng <b>token</b>." },
        recall: [
          R("Leaky Bucket hoạt động thế nào?", "Gói vào với tốc độ thay đổi được giữ trong bộ đệm, ra với tốc độ không đổi.", [["Đầu ra thế nào", ["đều|không đổi|cố định|ổn định|kiểm soát"]]]),
          R("Token Bucket chứa cái gì trong xô? Chúng sinh ra thế nào?", "Chứa token (thẻ truyền tin), sinh ra đều đặn theo thời gian.", [["Chứa gì", ["token|thẻ|vé"]], ["Sinh ra thế nào", ["đều|khoảng thời gian|định kỳ|nhất định"]]]),
          R("Bottleneck là gì?", "Một bộ phận hay thiết bị kém hiệu quả kéo hiệu suất chung của cả hệ thống xuống.", [["Ý chính", ["một bộ phận|một thiết bị|thiết bị|một chỗ|yếu|kém|chậm|cổ chai"]], ["Hậu quả", ["cả hệ thống|hiệu suất|kéo|toàn mạng|cả mạng|chung"]]])
        ],
        quiz: ["B1", "B28", "B10"] },

      { id: "5.6", title: "Nhãn dán trên gói tin IP",
        guess: { q: "Gói tin đi lạc có chạy mãi trên Internet không?", o: ["Có, mãi mãi", "Không, nó có số mạng đếm ngược"], a: 1, e: "Trường TTL giảm dần, về 0 thì gói bị hủy." },
        ideas: [
          { t: "Tờ nhãn", fig: F.fields("Header của gói IPv4", [[["Ver", 4], ["HL", 4], ["ToS", 8], ["Total length", 16]], [["Identification", 16], ["Flags", 5], ["Offset", 11]], [["TTL", 8, 1], ["Protocol", 8, 1], ["Checksum", 16]], [["Source address", 32, 1]], [["Destination address", 32, 1]], [["Options + Padding", 32]]]), h: "Header bình thường dài <b>20 byte</b>, tối đa 60. Cả gói dài tối đa <b>64 KB</b> vì Total length có 16 bit." },
          { t: "Bốn dòng quan trọng nhất", h: "<b>TTL</b>: số router còn được qua. Mỗi router trừ 1, <b>bằng 0 thì hủy</b>, để gói không chạy vòng mãi.<br><b>Protocol</b>: tầng trên là ai. <b>TCP = 6, UDP = 17, ICMP = 1</b>.<br><b>Source, Destination</b>: địa chỉ nguồn, đích, mỗi cái <b>32 bit</b>." },
          { t: "Các dòng còn lại", h: "<b>Version</b>: 4 hay 6. <b>Header length</b>: header dài mấy từ 4 byte.<br><b>Type of Service</b>: tem “hàng dễ vỡ”, xin ưu tiên.<br><b>Header checksum</b>: chỉ kiểm lỗi <b>phần header</b>, không kiểm dữ liệu.<br><b>Padding</b>: đệm cho header tròn bội số 32 bit." },
          { t: "Router nhận gói thì làm gì?", h: "Tính checksum, sai thì bỏ → <b>giảm TTL</b>, bằng 0 thì hủy → chọn đường → phân mảnh nếu cần → <b>tạo lại header</b> → chuyển đi." }
        ],
        hook: { big: "TTL = số mạng còn lại", h: "Protocol: ICMP <b>1</b>, TCP <b>6</b>, UDP <b>17</b>." },
        recall: [
          R("TTL dùng để làm gì? Bằng 0 thì sao?", "Giới hạn số router gói được đi qua, tránh chạy vòng mãi. Bằng 0 thì gói bị hủy.", [["Mục đích", ["vòng|lặp|mãi|vô hạn|giới hạn|số router|hop|thời gian"]], ["Bằng 0 thì", ["hủy|huỷ|bỏ|xóa|chết"]]]),
          R("Trường Protocol cho biết gì? Mã của TCP và UDP?", "Giao thức tầng trên. TCP = 6, UDP = 17.", [["Cho biết gì", ["giao thức|tầng trên|tầng giao vận|transport"]], ["Hai mã số", ["6", "17"], 2]]),
          R("Checksum ở tầng IP (IPv4) kiểm tra phần nào của gói tin?", "Chỉ phần header, không kiểm tra dữ liệu.", [["Phần nào", ["header|tiêu đề|phần đầu"]]])
        ],
        quiz: ["B38", "D360", "D362", "B48", "D361"] },

      { id: "5.7", title: "Chặt nhỏ gói hàng: phân mảnh",
        guess: { q: "Tủ quá to, cửa quá nhỏ. Làm sao đưa vào nhà?", o: ["Tháo rời, đánh dấu từng tấm rồi ráp lại", "Bỏ tủ"], a: 0, e: "Gói IP to quá thì chia mảnh, đánh dấu để ráp lại ở đích." },
        ideas: [
          { t: "Ba dấu để ráp lại", h: "<b>Identification</b>: các mảnh của cùng một gói có <b>cùng số</b>.<br><b>Offset</b>: mảnh này nằm ở <b>vị trí nào</b> trong gói gốc.<br><b>Cờ MF</b> (More Fragment): <b>1</b> = còn mảnh sau, <b>0</b> = mảnh cuối (hoặc không chia).<br><b>Cờ DF</b> (Don't Fragment): <b>1</b> = cấm chia." },
          { t: "Ví dụ: 4000 byte qua cửa 1500", fig: F.fields("Ba mảnh của gói 4000 byte", [[["Mảnh", 2, 1], ["Dài", 2, 1], ["MF", 1, 1], ["Offset", 2, 1]], [["1", 2], ["1500", 2], ["1", 1], ["0", 2]], [["2", 2], ["1500", 2], ["1", 1], ["1480", 2]], [["3", 2], ["1040", 2], ["0", 1], ["2960", 2]]]), h: "4000 = 20 header + <b>3980 dữ liệu</b>. Mỗi mảnh cũng cần <b>20 byte header riêng</b>, nên chỉ còn chở 1480.<br><br>3980 = 1480 + 1480 + <b>1020</b>. Mảnh cuối dài 1020 + 20 = 1040." },
          { t: "Bẫy tính toán", h: "Đừng chia thẳng 4000 cho 1500. Phải <b>trừ header trước</b>, rồi chia phần dữ liệu cho 1480.<br><br><small>Slide ghi offset theo byte. Trong gói tin thật, số này được chia cho 8 trước khi ghi (0, 185, 370). Đi thi thì theo cách ghi của slide.</small>" }
        ],
        hook: { big: "Cùng ID, khác Offset, MF = 0 là hết", h: "Mảnh nào cũng phải mặc áo riêng 20 byte." },
        recall: [
          R("Ba trường nào giúp ráp các mảnh lại?", "Identification, Flags (MF), Fragment offset.", [["Đủ 3 trường", ["identification|id|định danh", "flag|flags|mf|cờ", "offset"], 3]]),
          R("MF = 1 và MF = 0 nghĩa là gì?", "MF = 1: còn mảnh tiếp theo. MF = 0: mảnh cuối cùng hoặc gói không phân mảnh.", [["Khi bằng 1", ["còn"]], ["Khi bằng 0", ["cuối|hết|không phân mảnh"]]]),
          R("Gói 4000 byte qua đường tối đa 1500 byte thì chia mấy mảnh? Mỗi mảnh chở tối đa bao nhiêu byte dữ liệu?", "3 mảnh. Mỗi mảnh chở tối đa 1480 byte dữ liệu (trừ 20 byte header).", [["Số mảnh", ["3|ba"]], ["Dữ liệu tối đa mỗi mảnh", ["1480"]]])
        ],
        quiz: ["B7", "B34", Q("Mảnh nào có cờ MF = 0?", ["Mảnh cuối cùng", "Mảnh đầu tiên", "Mọi mảnh", "Mảnh ở giữa"], "MF = More Fragment. Hết mảnh thì bằng 0."), Q("Cờ DF = 1 có nghĩa gì?", ["Không được phân mảnh gói tin", "Còn mảnh tiếp theo", "Đây là mảnh cuối", "Gói tin bị lỗi"], "DF = Don't Fragment.")] },

      { id: "5.8", title: "Các lớp địa chỉ A, B, C, D, E",
        guess: { q: "Địa chỉ IPv4 dài bao nhiêu bit?", o: ["16", "32", "48", "128"], a: 1, e: "32 bit, chia 4 phần, mỗi phần 8 bit. 48 là MAC, 128 là IPv6." },
        ideas: [
          { t: "Tên phố + số nhà", h: "IPv4 dài <b>32 bit = 4 octet</b>. Gồm <b>Network ID</b> (tên phố, định danh mạng) và <b>Host ID</b> (số nhà, phân biệt máy trong mạng). Mỗi giao diện mạng có một địa chỉ IP riêng." },
          { t: "Lớp nào phố dài, lớp nào phố ngắn", fig: F.fields("Phần mạng và phần máy của lớp A, B, C", [[["A", .6], ["Net", 1, 1], ["Host", 3]], [["B", .6], ["Net", 2, 1], ["Host", 2]], [["C", .6], ["Net", 3, 1], ["Host", 1]]], "A: 1 octet mạng, B: 2, C: 3"), h: "Lớp A: ít mạng nhưng mạng khổng lồ (2²⁴ − 2 máy). Lớp C: rất nhiều mạng, mỗi mạng chỉ <b>254 máy</b>. Lớp B: 65534 máy." },
          { t: "Nhìn số đầu là biết lớp", fig: F.fields("Octet đầu của từng lớp", [[["A", 1, 1], ["0 – 127", 2], ["bit 0", 2]], [["B", 1, 1], ["128 – 191", 2], ["bit 10", 2]], [["C", 1, 1], ["192 – 223", 2], ["bit 110", 2]], [["D", 1, 1], ["224 – 239", 2], ["multicast", 2]], [["E", 1, 1], ["240 – 255", 2], ["dự phòng", 2]]]), h: "Mốc cần thuộc: <b>128, 192, 224, 240</b>." },
          { t: "Ai phát địa chỉ?", h: "<b>IANA → APNIC → VNNIC → ISP → bạn</b>.<br><br><b>IP động</b>: cấp tự động bằng <b>DHCP</b>, mỗi lần có thể khác. <b>IP tĩnh</b>: cố định, dành cho máy chủ, máy in mạng." }
        ],
        hook: { big: "128 – 192 – 224 – 240", h: "Dưới 128 là A. Cộng 64 ra 192, cộng 32 ra 224, cộng 16 ra 240." },
        recall: [
          R("Octet đầu của lớp A, B, C nằm trong khoảng nào?", "A: 0–127 (dùng 1–126). B: 128–191. C: 192–223.", [["Đủ các mốc", ["127|126", "128", "191", "192", "223"], 4]]),
          R("Mỗi mạng lớp C có tối đa bao nhiêu máy? Vì sao phải trừ 2?", "2⁸ − 2 = 254. Trừ địa chỉ mạng và địa chỉ quảng bá.", [["Số máy", ["254"]], ["Trừ 2 địa chỉ nào", ["địa chỉ mạng|network", "quảng bá|broadcast"], 2]]),
          R("Địa chỉ IP được cấp từ trên xuống qua những tổ chức nào?", "IANA → APNIC → VNNIC → ISP → người dùng.", [["4 cấp, đúng thứ tự", ["iana", "apnic", "vnnic", "isp|nhà mạng"], 4]], { order: 1 })
        ],
        quiz: ["D306", "D309", "D352", "D350", "D358", "B43"] },

      { id: "5.9", title: "Những địa chỉ đặc biệt",
        guess: { q: "Địa chỉ 192.168.1.255 (mask 255.255.255.0) gán cho máy tính được không?", o: ["Được", "Không, đó là loa phường của mạng"], a: 1, e: "Host ID toàn bit 1 là địa chỉ quảng bá." },
        ideas: [
          { t: "Đầu sổ và cuối sổ", fig: F.fields("Các địa chỉ trong mạng 192.168.1.0", [[["192.168.1.0", 2, 1], ["tên của cả mạng", 3]], [[".1 đến .254", 2], ["cấp cho máy", 3]], [["192.168.1.255", 2, 1], ["gọi cả mạng", 3]]]), h: "<b>Địa chỉ mạng</b>: Host ID <b>toàn bit 0</b>. Không gán cho máy, không làm nguồn hay đích.<br><b>Địa chỉ quảng bá</b>: Host ID <b>toàn bit 1</b>. Chỉ dùng làm <b>đích</b>." },
          { t: "127: nói chuyện với chính mình", h: "Địa chỉ bắt đầu bằng <b>127</b> là <b>loopback</b>. Gói tin <b>không ra khỏi máy</b>. <b>ping 127.0.0.1</b> để kiểm tra bộ giao thức TCP/IP trên máy có ổn không." },
          { t: "Gửi cho mấy người?", h: "<b>Unicast</b>: một người.<br><b>Broadcast</b>: cả mạng con, không ra khỏi mạng.<br><b>Multicast</b>: một <b>nhóm</b> định trước, có thể ở nhiều mạng, dùng <b>lớp D</b>." },
          { t: "Ping đo gì?", h: "<b>ping</b> dùng ICMP để: xem <b>có kết nối không</b>, đo <b>độ trễ</b> (time, ms), đo <b>tỷ lệ mất gói</b> (Lost).<br><br>Xem IP máy mình: <b>ipconfig</b>. Xem cả MAC: <b>ipconfig /all</b>." }
        ],
        hook: { big: "Toàn 0 = tên phố. Toàn 1 = loa phường.", h: "127 = nói với chính mình." },
        recall: [
          R("Địa chỉ mạng và địa chỉ quảng bá có Host ID thế nào?", "Địa chỉ mạng: Host ID toàn bit 0. Địa chỉ quảng bá: Host ID toàn bit 1.", [["Địa chỉ mạng", ["0"], 1, 0], ["Địa chỉ quảng bá", ["1|255"], 1, 1]], { sub: [["địa chỉ mạng", "mạng", "network"], ["quảng bá", "broadcast"]] }),
          R("Unicast, Broadcast, Multicast khác nhau thế nào?", "Unicast: một nơi nhận. Broadcast: tất cả trong mạng con. Multicast: một nhóm xác định.", [["Unicast", ["một|1|duy nhất"], 1, 0], ["Broadcast", ["tất cả|mọi|cả mạng|toàn bộ|toàn mạng"], 1, 1], ["Multicast", ["nhóm|tập hợp|một số"], 1, 2]], { sub: [["unicast"], ["broadcast"], ["multicast"]] }),
          R("ping 127.0.0.1 để làm gì?", "Kiểm tra bộ giao thức TCP/IP trên chính máy mình, gói tin không ra khỏi máy.", [["Ý chính", ["tcp ip|tcp|giao thức|chính mình|máy mình|máy hiện tại|không ra khỏi|chính máy|loopback"]]])
        ],
        quiz: ["B33", "D332", "D330", "D335", "D331"] },

      { id: "5.10", title: "Subnet mask: hàng xóm hay người ngoài?",
        guess: { q: "Máy bạn muốn gửi cho máy khác. Việc đầu tiên nó tự hỏi là gì?", o: ["Người đó có cùng mạng với mình không?", "Người đó dùng Windows không?", "Hôm nay thứ mấy?"], a: 0, e: "Cùng mạng thì đi thẳng, khác mạng thì nhờ router." },
        ideas: [
          { t: "Tấm mặt nạ che số nhà", h: "<b>Subnet mask</b> có bit ở phần <b>mạng = 1</b>, phần <b>máy = 0</b>.<br>• A: 255.0.0.0 = <b>/8</b><br>• B: 255.255.0.0 = <b>/16</b><br>• C: 255.255.255.0 = <b>/24</b><br><br><b>Địa chỉ mạng = IP AND mask</b>. Mẹo: chỗ nào mask là 255 thì <b>giữ nguyên</b>, chỗ nào 0 thì <b>thành 0</b>." },
          { t: "Tính thử", fig: F.fields("198.53.147.45 AND 255.255.255.0", [[["IP", 1], ["198.53.147.45", 3]], [["Mask", 1], ["255.255.255.0", 3]], [["Mạng", 1, 1], ["198.53.147.0", 3, 1]]]), h: "Ba octet đầu gặp 255 nên giữ nguyên, octet cuối gặp 0 nên về 0." },
          { t: "Hàng xóm thì gõ cửa, xa thì ra bến xe", fig: F.gateway(), h: "A lấy địa chỉ đích AND với mask của mình rồi so với mạng mình.<br>• <b>Cùng mạng</b>: hỏi <b>ARP</b> ra địa chỉ MAC, gửi thẳng qua switch.<br>• <b>Khác mạng</b>: gửi cho <b>default gateway</b>, tức <b>router</b>." },
          { t: "ARP: biết tên, hỏi mặt", h: "<b>ARP</b>: có <b>IP</b>, hỏi ra <b>MAC</b>. A hét “ai là 10.0.0.2?”, B trả lời kèm MAC.<br><br><b>RARP</b> thì ngược lại: có MAC, hỏi ra IP." }
        ],
        hook: { big: "255 giữ, 0 xóa. Cùng mạng ARP, khác mạng router.", h: "ARP: IP → MAC." },
        recall: [
          R("Tính địa chỉ mạng của 172.16.5.9 với mask 255.255.0.0.", "172.16.0.0.", [["Kết quả", ["172.16.0.0"]]]),
          R("Máy gửi cùng mạng và khác mạng khác nhau thế nào?", "Cùng mạng: tìm MAC bằng ARP rồi gửi thẳng qua switch. Khác mạng: gửi tới default gateway (router).", [["Cùng mạng", ["arp|thẳng|trực tiếp|switch|mac"], 1, 0], ["Khác mạng", ["gateway|router"], 1, 1]], { sub: [["cùng mạng", "cùng"], ["khác mạng", "khác"]] }),
          R("ARP làm gì?", "Từ địa chỉ IP tìm ra địa chỉ MAC.", [["Có cái gì, tìm cái gì", ["ip", "mac"], 2]])
        ],
        quiz: ["B22", "D298", "D313", "D287", "D324", "D346"] },

      { id: "5.11", title: "NAT: cả công ty dùng chung một số điện thoại",
        guess: { q: "Nhà bạn 10 thiết bị cùng vào mạng. Internet thấy mấy địa chỉ?", o: ["10", "1"], a: 1, e: "Router đứng ra thay mặt cả nhà. Đó là NAT." },
        ideas: [
          { t: "Tổng đài của công ty", fig: F.nat(), h: "<b>NAT</b> đổi <b>địa chỉ riêng ↔ địa chỉ public</b>. Sinh ra vì <b>thiếu địa chỉ IPv4</b>. Lợi thêm: <b>che giấu mạng nội bộ</b>, tăng bảo mật.<br><br>Router ghi vào <b>bảng NAT</b>, chỉ sửa <b>địa chỉ IP và checksum trong header</b>, không đụng nội dung." },
          { t: "NAT tĩnh: mỗi người một số", h: "Ánh xạ <b>một – một cố định</b>. Hợp với <b>Web server, Mail server</b> cần bên ngoài gọi vào.<br><br>Nhược: <b>không giải quyết được thiếu địa chỉ</b>." },
          { t: "NAT động: dùng xong trả", h: "Cũng <b>một – một nhưng không cố định</b>: ai cần thì được cấp, <b>xong phiên thì trả lại</b> cho người khác.<br><br>Nhược: bên ngoài chủ động gọi vào có thể <b>không gặp</b>, nếu máy đó chưa tới lượt." },
          { t: "Kèm thêm số máy lẻ", h: "<b>PAT</b>: thêm <b>số cổng</b> để phân biệt các máy, như số máy lẻ.<br><b>NAT overload</b>: cả mạng ẩn sau <b>một hoặc vài</b> địa chỉ, dùng rộng rãi nhất.<br><br><b>IPv6 không cần NAT</b>, bảo mật do firewall lo." }
        ],
        hook: { big: "Tĩnh: số riêng. Động: mượn số. Overload: chung số, thêm máy lẻ.", h: "NAT = <b>N</b>etwork <b>A</b>ddress <b>T</b>ranslation (dịch địa chỉ)." },
        recall: [
          R("NAT sinh ra để giải quyết vấn đề gì? Lợi ích phụ?", "Thiếu địa chỉ IPv4. Lợi ích phụ: ẩn mạng nội bộ, tăng bảo mật.", [["Vấn đề", ["thiếu|cạn|không đủ|hết địa chỉ"]], ["Lợi ích phụ", ["bảo mật|ẩn|che|giấu|an toàn"]]]),
          R("NAT tĩnh và NAT động khác nhau thế nào?", "NAT tĩnh: ánh xạ một-một cố định. NAT động: một-một nhưng thay đổi, xong phiên thì nhường cho máy khác.", [["NAT tĩnh", ["cố định|luôn|không đổi"], 1, 0], ["NAT động", ["thay đổi|không cố định|nhường|xong|tạm|mượn|đến lượt|trả lại|lần lượt"], 1, 1]], { sub: [["tĩnh", "static"], ["động", "dynamic"]] }),
          R("Vì sao Web server nên dùng NAT tĩnh?", "Vì cần địa chỉ cố định để bên ngoài truy cập vào được.", [["Lý do", ["cố định|bên ngoài|truy cập|không đổi|không thay đổi"]]])
        ],
        quiz: ["B18", "B54", "D342", Q("Cơ chế NAT nào cho cả mạng nội bộ ẩn sau một địa chỉ public?", ["NAT overload", "NAT tĩnh", "ARP", "DHCP"], "NAT tĩnh cần mỗi máy một địa chỉ public.")] },

      { id: "5.12", title: "IPv6: địa chỉ dài và cách viết tắt",
        guess: { q: "IPv6 dài gấp mấy lần IPv4?", o: ["2 lần", "4 lần", "6 lần"], a: 1, e: "128 bit so với 32 bit. Số lượng địa chỉ thì gấp 2⁹⁶ lần." },
        ideas: [
          { t: "Hết nhà để cấp", h: "IPv4 chỉ có khoảng <b>4,3 tỷ</b> địa chỉ, năm <b>2011</b> IANA phát khối cuối. <b>IPv6</b> (1998) dài <b>128 bit</b>, chia đôi:<br>• <b>Network Prefix</b> 64 bit đầu, giống Net ID.<br>• <b>Interface ID</b> 64 bit sau, giống Host ID.<br><br>Hai nửa cố định nên <b>không cần subnet mask</b>." },
          { t: "Hai cách viết tắt", fig: F.stack("Rút gọn địa chỉ IPv6", ["2805:F298:0004:0148:", "0000:0000:0740:F5E9", "↓ bỏ số 0 đầu, gộp dãy 0", "2805:F298:4:148::740:F5E9"], [3]), h: "8 cụm hexa, mỗi cụm 4 chữ số.<br>1. <b>Bỏ số 0 đứng đầu</b> mỗi cụm: 0004 → 4.<br>2. Một dãy cụm toàn 0 thay bằng <b>::</b>, <b>chỉ được một lần</b>.<br><br>Vì sao một lần? Hai chỗ :: thì không biết mỗi chỗ giấu mấy cụm." },
          { t: "Ba kiểu gửi, không còn broadcast", h: "<b>Unicast</b>: một – một.<br><b>Multicast</b>: một – nhiều, bắt đầu <b>ff</b>. Thay cho broadcast.<br><b>Anycast</b>: một – <b>gần nhất</b>.<br><br>IPv6 <b>không có Broadcast</b>." },
          { t: "Mấy đầu số quen", h: "<b>2000::/3</b>: Global, ra được Internet.<br><b>fe80::/10</b>: Link-Local, chỉ trong một đoạn mạng, không qua router.<br><b>fc00::/7</b>: Unique Local, mạng nội bộ, giống 192.168.x.x.<br><b>::1</b>: loopback, giống 127.0.0.1." }
        ],
        hook: { big: ":: chỉ được dùng một lần", h: "Unicast một, Multicast nhóm, Anycast <b>gần nhất</b>. Hết loa phường." },
        recall: [
          R("Rút gọn địa chỉ 2001:0DB8:0000:0000:0000:0000:0012:0001.", "2001:DB8::12:1", [["Kết quả", ["2001 db8 12 1"]]]),
          R("IPv6 dài bao nhiêu bit, chia 2 phần thế nào? Vì sao không cần subnet mask?", "128 bit: 64 bit Network Prefix, 64 bit Interface ID. Vì độ dài hai phần đã cố định.", [["Độ dài", ["128"]], ["Mỗi phần", ["64"]], ["Vì sao", ["cố định|bằng nhau|không đổi|không thay đổi"]]]),
          R("IPv6 có 3 kiểu truyền nào? Kiểu nào của IPv4 bị bỏ?", "Unicast, Multicast, Anycast. Bỏ Broadcast.", [["3 kiểu", ["unicast", "multicast", "anycast"], 3], ["Kiểu bị bỏ", ["broadcast|quảng bá"]]])
        ],
        quiz: ["B45", Q("Cách viết tắt nào KHÔNG hợp lệ?", ["2001::4:0::9", "2001:DB8::1", "::1", "FE80::A:B"], "Dấu :: chỉ được xuất hiện một lần."), Q("Địa chỉ bắt đầu bằng fe80 là loại nào?", ["Link-Local", "Global Unicast", "Multicast", "Loopback"], "Chỉ dùng trong một đoạn mạng, không đi qua router."), Q("Gói tin gửi tới địa chỉ Anycast sẽ tới đâu?", ["Thiết bị gần nhất về mặt mạng", "Mọi thiết bị trong nhóm", "Mọi thiết bị trong mạng", "Chính máy gửi"], "Anycast: một – gần nhất.")] },

      { id: "5.13", title: "IPv6 bỏ bớt hành lý",
        guess: { q: "IPv6 dài hơn mà router lại xử lý nhanh hơn. Vì sao?", o: ["Header ít trường và dài cố định", "Router đời mới mạnh hơn", "Gói tin nhỏ hơn"], a: 0, e: "Bỏ những thứ không cần, header luôn đúng 40 byte." },
        ideas: [
          { t: "Tờ nhãn mới", fig: F.fields("Header của IPv6", [[["Ver", 4], ["Traffic class", 8], ["Flow label", 14, 1]], [["Payload length", 16], ["Next header", 9], ["Hop limit", 8]], [["Source address (128 bit)", 1, 1]], [["Destination address (128 bit)", 1, 1]]], "luôn dài 40 byte"), h: "Trường <b>mới hoàn toàn: Flow Label</b> (20 bit), gom các gói cùng một dòng (gọi VoIP, video) để xin chất lượng dịch vụ." },
          { t: "Bỏ gì, vì sao?", h: "• <b>Options, Padding, IHL</b>: bỏ để header <b>dài cố định 40 byte</b>.<br>• <b>Header checksum</b>: tầng TCP đã kiểm lỗi rồi, tính lại ở mỗi router chỉ thêm chậm.<br>• <b>Identification, Flags, Offset</b>: <b>router không phân mảnh nữa</b>, máy nguồn tự lo, thông tin chuyển sang header mở rộng." },
          { t: "Đổi tên thôi", h: "Type of Service → <b>Traffic Class</b><br>Total Length → <b>Payload Length</b><br>TTL → <b>Hop Limit</b><br>Protocol → <b>Next Header</b>" },
          { t: "Sao chưa bỏ hẳn IPv4?", h: "Vì thói quen, địa chỉ IPv4 dễ nhớ, có NAT cứu, thiết bị cũ chưa hỗ trợ. Việt Nam đạt khoảng <b>64%</b> dùng IPv6 năm 2026, <b>thứ 7 thế giới</b> (theo VNNIC).<br><br>IPv6 còn tự cấu hình <b>không cần DHCP</b>, hỗ trợ di động và bảo mật tốt hơn." }
        ],
        hook: { big: "Bỏ checksum, bỏ phân mảnh, thêm Flow Label", h: "TTL đổi tên thành Hop Limit: gọi đúng bản chất là đếm hop." },
        recall: [
          R("Kể 3 trường của IPv4 bị IPv6 bỏ.", "Header checksum, IHL, Options/Padding, Identification, Flags, Fragment offset.", [["Ít nhất 3 trường", ["checksum", "ihl|header length|độ dài header", "options|option|padding", "identification", "flag|flags|cờ", "offset"], 3]]),
          R("TTL và Protocol của IPv4 đổi tên thành gì?", "TTL → Hop Limit. Protocol → Next Header.", [["TTL thành", ["hop limit"]], ["Protocol thành", ["next header"]]]),
          R("Flow Label dùng để làm gì?", "Đánh dấu các gói thuộc cùng một dòng để yêu cầu chất lượng dịch vụ (QoS), ví dụ thoại, video.", [["Ý chính", ["cùng dòng|cùng một dòng|một dòng|luồng|qos|chất lượng|thời gian thực|voip|video"]]])
        ],
        quiz: ["B4", Q("Trường nào mới xuất hiện ở IPv6, không có ở IPv4?", ["Flow Label", "Version", "Source Address", "Hop Limit"], "Hop Limit chỉ là TTL đổi tên."), Q("Trong IPv6, việc phân mảnh do ai làm?", ["Trạm nguồn", "Mọi router trên đường", "Switch", "Máy chủ DNS"], "Router khỏi phân mảnh nên xử lý nhanh hơn."), Q("Header cơ bản của IPv6 dài bao nhiêu?", ["Cố định 40 byte", "Cố định 20 byte", "Từ 20 đến 60 byte", "8 byte"], "Bỏ Options và Padding nên độ dài không đổi.")] },

      { id: "5.14", title: "Mổ bụng một con router",
        guess: { q: "Router giống thiết bị nào nhất?", o: ["Cái quạt", "Một máy tính"], a: 1, e: "Cũng có CPU, RAM, ROM, hệ điều hành riêng." },
        ideas: [
          { t: "Thiết bị nào ở tầng nào", fig: F.fields("Thiết bị theo tầng", [[["Mạng", 2, 1], ["Router", 3]], [["Liên kết DL", 2, 1], ["Bridge, Switch", 3]], [["Vật lý", 2, 1], ["Repeater, Hub, Modem", 3]]]), h: "Làm việc của tầng nào thì xếp vào tầng đó. <b>Router</b>: <b>định tuyến</b>, giữ <b>bảng định tuyến</b>, kiêm <b>tường lửa</b>." },
          { t: "Ba loại router", h: "<b>Core router</b>: xương sống, chuyển gói <b>bên trong</b> mạng lớn, băng thông rất lớn.<br><b>Edge router</b> (Gateway): đứng ở <b>cửa ra Internet</b>.<br><b>Virtual router</b>: <b>phần mềm</b> chạy trên server.<br><br>Distribution router: như Core nhưng nhỏ hơn." },
          { t: "Bốn loại trí nhớ", fig: F.fields("Bộ nhớ trong router", [[["ROM", 2, 1], ["chương trình khởi động", 5]], [["RAM", 2, 1], ["bảng định tuyến, tắt là mất", 5]], [["NVRAM", 2, 1], ["file cấu hình, tắt vẫn còn", 5]], [["FLASH", 2, 1], ["hệ điều hành (như ổ cứng)", 5]]]), h: "RAM còn chứa bảng ARP, hàng đợi gói tin. Hệ điều hành nằm ở Flash, khi bật thì <b>nạp lên RAM để chạy</b>." },
          { t: "Các cổng cắm", h: "<b>Console, AUX</b>: cắm máy tính để <b>cấu hình</b>.<br><b>Ethernet</b>: nối <b>LAN</b>.<br><b>Serial</b>: nối ra <b>WAN, Internet</b>." }
        ],
        hook: { big: "NVRAM nhớ cấu hình, FLASH chứa hệ điều hành", h: "NV = Non-Volatile = không bay hơi. RAM thì bay." },
        recall: [
          R("RAM, NVRAM, FLASH của router chứa gì?", "RAM: bảng định tuyến, dữ liệu tạm. NVRAM: file cấu hình. FLASH: hệ điều hành.", [["RAM", ["bảng định tuyến|tạm|arp|hàng đợi|routing table|đang chạy"], 1, 0], ["NVRAM", ["cấu hình|config"], 1, 1], ["FLASH", ["hệ điều hành|ios|os"], 1, 2]], { sub: [["ram"], ["nvram"], ["flash"]] }),
          R("Core router và Edge router khác nhau thế nào?", "Core: chuyển gói bên trong mạng, là xương sống. Edge: kết nối mạng ra Internet bên ngoài.", [["Core router", ["bên trong|nội bộ|xương sống|backbone|trong mạng"], 1, 0], ["Edge router", ["internet|ra ngoài|bên ngoài|gateway|cửa"], 1, 1]], { sub: [["core"], ["edge"]] }),
          R("Router, Switch, Hub ở tầng nào?", "Router: tầng Mạng. Switch: Liên kết dữ liệu. Hub: Vật lý.", [["Router", ["mạng|network|tầng 3|3"], 1, 0], ["Switch", ["liên kết|data link|datalink|tầng 2|2"], 1, 1], ["Hub", ["vật lý|vật lí|physical|tầng 1|1"], 1, 2]], { sub: [["router"], ["switch"], ["hub"]] })
        ],
        quiz: ["B40", "B30", "D180", "D178", Q("File cấu hình của router được lưu ở đâu để tắt nguồn không mất?", ["NVRAM", "RAM", "ROM", "Bảng ARP"], "NV = Non-Volatile, không mất khi tắt điện.")] }
    ]
  });
})();
