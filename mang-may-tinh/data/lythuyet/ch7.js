// Bài học lý thuyết chương 7, bám theo slide "Tầng Vật lý".
window.LESSONS = window.LESSONS || [];
(function () {
  const F = window.FIG, { R, Q } = window.LK;
  window.LESSONS.push({
    id: 7, title: "Tầng Vật lý",
    story: "Tầng cuối cùng, sờ được bằng tay: ổ cắm, sợi dây, xung điện, tia sáng. Mọi thứ ở trên rốt cuộc đều thành 0 và 1 chạy trong đây.",
    lessons: [
      { id: "7.1", title: "Ổ cắm phải vừa phích",
        guess: { q: "Vì sao dây sạc USB hãng nào cũng cắm vừa?", o: ["Tình cờ", "Vì có chuẩn quy định hình dạng, kích thước"], a: 1, e: "Quy định những thứ như vậy là việc của tầng Vật lý." },
        ideas: [
          { t: "Quy định thứ sờ được và đo được", h: "Tầng Vật lý mô tả:<br>• <b>Hình dạng, kích thước</b> thiết bị, cáp, cổng cắm.<br>• <b>Đặc trưng điện</b> của tín hiệu, tốc độ cáp.<br><br>Ví dụ chuẩn <b>RS-232</b>: bit 0 là −12V, bit 1 là +12V (theo slide)." },
          { t: "Chỉ biết 0 và 1", h: "Dữ liệu ở đây là <b>dòng bit thô, không có cấu trúc</b>. Tầng này không biết đâu là frame, <b>không kiểm lỗi, không biết địa chỉ</b>. Mấy việc đó để tầng Liên kết dữ liệu lo." },
          { t: "DTE và DCE", fig: F.flow("DTE nối vào đường truyền qua DCE", ["PC\n(DTE)", "Modem\n(DCE)", "Đường truyền"], "DCE đổi tín hiệu cho hợp đường truyền", { main: [1] }), h: "<b>DTE</b>: thiết bị <b>đầu cuối</b> của người dùng (máy tính, điện thoại), nơi ứng dụng chạy.<br><b>DCE</b>: thiết bị <b>nối DTE với đường truyền</b> (Modem, Hub, Multiplexer)." },
          { t: "Ví dụ: USB 2.0", h: "480 Mbps, truyền <b>nối tiếp</b> từng bit, cáp dài tối đa <b>5 m</b>, tối đa <b>127</b> thiết bị. 4 sợi: đỏ (nguồn 5V), trắng (D−), xanh lá (D+), đen (đất)." }
        ],
        hook: { big: "Tầng Vật lý: hình dạng, điện áp, dòng bit", h: "DT<b>E</b> = <b>E</b>nd (đầu cuối). D<b>C</b>E = <b>C</b>ầu nối ra đường truyền." },
        recall: [
          R("Tầng Vật lý quy định những gì?", "Hình dạng, kích thước thiết bị, cáp, cổng cắm và các đặc trưng điện của tín hiệu.", [["Phần sờ được", ["hình dạng|kích thước|cổng|cáp|thiết bị|cơ học"]], ["Phần đo được", ["điện|tín hiệu|tốc độ"]]]),
          R("DTE và DCE là gì? Cho ví dụ.", "DTE: thiết bị đầu cuối như PC, điện thoại. DCE: thiết bị nối DTE với đường truyền như Modem, Hub.", [["DTE", ["đầu cuối|pc|máy tính|điện thoại|smartphone|người dùng"], 1, 0], ["DCE", ["nối|modem|hub|đường truyền|multiplexer|chuyển đổi"], 1, 1]], { sub: [["dte"], ["dce"]] }),
          R("Dữ liệu ở tầng Vật lý có dạng gì?", "Dòng bit thô, không có cấu trúc.", [["Dạng", ["bit|0 và 1|0 1"]]])
        ],
        quiz: ["D79", "D80", "D81"] },

      { id: "7.2", title: "Đường riêng hay chia nhỏ: chuyển mạch",
        guess: { q: "Hai người gọi điện bàn, im lặng 5 phút. Đường dây lúc đó có ai dùng nhờ được không?", o: ["Được", "Không, vẫn giữ riêng cho họ"], a: 1, e: "Đó là chuyển mạch kênh: giữ riêng cả con đường, dùng hay không cũng mất." },
        ideas: [
          { t: "Hai cách đi", fig: F.switchKinds(), h: "<b>Chuyển mạch kênh</b>: như bao nguyên một làn đường. <b>Chuyển mạch gói</b>: như gửi nhiều bưu kiện, mỗi cái tự chọn đường." },
          { t: "Chuyển mạch kênh", h: "Phải <b>thiết lập đường vật lý dành riêng</b> trước. Dùng cho <b>điện thoại (PSTN), ISDN</b>.<br><br>Được: <b>băng thông cố định</b>, tới <b>đúng thứ tự</b>, truyền liên tục.<br>Mất: <b>lãng phí</b>, đứt một chỗ là <b>gián đoạn</b>. Tính tiền theo <b>thời gian</b>." },
          { t: "Chuyển mạch gói", h: "Chặt dữ liệu thành <b>gói</b>, mỗi gói có header, data, trailer, đi theo đường tốt nhất lúc đó rồi <b>ghép lại</b>. Dùng trong <b>TCP/IP, X25, Frame Relay, MPLS</b>.<br><br>Được: <b>không lãng phí</b>, nhiều người dùng chung, chịu lỗi tốt.<br>Mất: tới <b>lộn thứ tự</b>, chậm vì store-and-forward. Tính tiền theo <b>gói</b>." },
          { t: "Kẹt ở lúc nào?", h: "<b>Kênh</b>: kẹt lúc <b>bắt đầu</b>, khi xin đường (“máy bận”). Vào được rồi thì êm.<br><b>Gói</b>: kẹt <b>trong khi truyền</b>." }
        ],
        hook: { big: "Kênh = bao xe. Gói = gửi bưu kiện.", h: "Bao xe tính theo giờ, bưu kiện tính theo kiện." },
        recall: [
          R("So sánh chuyển mạch kênh và gói về đường truyền và lãng phí.", "Kênh: đường dành riêng, thiết lập trước, lãng phí. Gói: chia thành gói, không cần đường riêng, không lãng phí.", [["Kênh", ["riêng|thiết lập|lãng phí|phí|cố định|trước"], 1, 0], ["Gói", ["không lãng phí|chia|nhỏ|không cần|không phải|nhiều đường|chung|tiết kiệm|tự chọn"], 1, 1]], { sub: [["kênh"], ["gói"]] }),
          R("Cách tính cước của mỗi loại?", "Kênh: theo thời gian. Gói: theo số gói tin.", [["Kênh", ["thời gian|giờ|phút"], 1, 0], ["Gói", ["số gói|gói tin|số lượng|lượng|theo gói|dung lượng"], 1, 1]], { sub: [["kênh"], ["gói"]] }),
          R("Mỗi loại dễ tắc nghẽn vào lúc nào?", "Kênh: lúc thiết lập kết nối. Gói: trong khi truyền.", [["Kênh", ["thiết lập|bắt đầu|khởi động|lúc đầu|ban đầu"], 1, 0], ["Gói", ["trong khi|trong lúc|đang truyền|khi truyền"], 1, 1]], { sub: [["kênh"], ["gói"]] })
        ],
        quiz: ["D260", "D261", "D263", "D264"] },

      { id: "7.3", title: "Băng thông, suy hao và tiếng ồn",
        guess: { q: "Đứng càng xa loa thì nghe thế nào?", o: ["Càng to", "Càng nhỏ và lẫn tiếng ồn"], a: 1, e: "Tín hiệu trong dây cũng yếu dần và lẫn nhiễu y như vậy." },
        ideas: [
          { t: "Con đường rộng bao nhiêu", h: "<b>Băng thông (Bandwidth)</b> có hai cách hiểu:<br>• Gốc: <b>dải tần số</b> truyền được, đơn vị <b>Hz</b>.<br>• Thông dụng: <b>tốc độ truyền</b> tối đa, đơn vị <b>bit/giây</b>.<br><br><b>Thông lượng (Throughput)</b>: tốc độ truyền dữ liệu, bps hoặc gói/giây." },
          { t: "Ba lý do tín hiệu bị sai lệch", fig: F.noise(), h: "1. <b>Suy giảm</b> (attenuation): càng xa càng yếu.<br>2. <b>Méo do trễ</b> (delay distortion): các tần số <b>tới không cùng lúc</b>.<br>3. <b>Nhiễu</b> (noise): tín hiệu lạ chen vào." },
          { t: "Bốn loại nhiễu", h: "<b>Nhiễu nhiệt</b>: điện tử trong dây dao động vì nóng.<br><b>Nhiễu điều chế</b>: nhiều tần số chung đường trộn vào nhau.<br><b>Nhiễu điện từ (EMI)</b>: sóng từ ngoài, như đài phát, trạm BTS, sét, bão mặt trời.<br><b>Xuyên âm (crosstalk)</b>: các <b>dây chạy gần nhau</b> gây nhiễu cho nhau." }
        ],
        hook: { big: "Yếu – Méo – Nhiễu", h: "Crosstalk = hai bàn cạnh nhau nói chuyện, nghe lẫn sang nhau." },
        recall: [
          R("Ba nguyên nhân làm sai lệch tín hiệu?", "Suy giảm tín hiệu, méo do trễ lan truyền, nhiễu.", [["Đủ 3", ["suy giảm|suy hao|yếu|attenuation", "méo|trễ|delay", "nhiễu|noise"], 3]]),
          R("Băng thông có 2 cách hiểu nào, đơn vị gì?", "Dải tần số truyền được (Hz), hoặc tốc độ truyền dữ liệu (bit/giây).", [["Theo tần số", ["hz|tần số|dải tần|hertz"]], ["Theo tốc độ", ["bps|bit|tốc độ"]]]),
          R("Crosstalk là gì?", "Nhiễu xuyên âm: các dây cáp chạy gần nhau gây nhiễu lẫn nhau.", [["Do đâu", ["gần nhau|cạnh nhau|sát nhau|dây|lẫn nhau"]]])
        ],
        quiz: ["D244", "D245", "K93", Q("Các dây cáp chạy sát nhau gây nhiễu cho nhau gọi là gì?", ["Nhiễu xuyên âm (crosstalk)", "Nhiễu nhiệt", "Méo do trễ", "Suy giảm tín hiệu"], "Là một dạng đặc biệt của nhiễu điện từ.")] },

      { id: "7.4", title: "Một làn hay nhiều làn: Baseband, Broadband",
        guess: { q: "Một sợi cáp tivi mang trăm kênh cùng lúc. Nhờ đâu?", o: ["Mỗi kênh một dải tần riêng", "Mỗi kênh một sợi dây riêng"], a: 0, e: "Đó là truyền Broadband, chia theo tần số." },
        ideas: [
          { t: "Chia theo làn hay theo lượt", fig: F.fdmTdm(), h: "<b>FDM</b> chia <b>tần số</b>: ai cũng chạy cùng lúc, mỗi người một làn.<br><b>TDM</b> chia <b>thời gian</b>: một làn duy nhất, lần lượt từng người." },
          { t: "Baseband: một làn", h: "<b>Baseband</b> (băng thông hẹp): mỗi thời điểm <b>cả đường truyền chỉ phục vụ một tín hiệu</b>. Muốn chia sẻ thì dùng <b>TDM</b>.<br><br>Ví dụ: đa số cáp mạng <b>LAN</b>." },
          { t: "Broadband: nhiều làn", h: "<b>Broadband</b> (băng thông rộng): chia thành nhiều <b>dải tần</b>, mỗi kênh một dải, dùng <b>FDM</b>. Thiết bị dồn, phân kênh là <b>MUX</b>.<br><br>Ví dụ: <b>cáp truyền hình</b>." }
        ],
        hook: { big: "Broad = rộng = nhiều làn = FDM", h: "Base đi với <b>T</b>DM (<b>T</b>ime, từng lượt). Broad đi với <b>F</b>DM (<b>F</b>requency, từng làn)." },
        recall: [
          R("Baseband và Broadband khác nhau thế nào?", "Baseband: mỗi thời điểm chỉ một tín hiệu. Broadband: nhiều kênh cùng lúc, mỗi kênh một dải tần.", [["Baseband", ["một|1|tdm|duy nhất|thời gian"], 1, 0], ["Broadband", ["nhiều|fdm|tần"], 1, 1]], { sub: [["baseband"], ["broadband"]] }),
          R("FDM và TDM chia theo cái gì?", "FDM chia theo tần số. TDM chia theo thời gian.", [["FDM", ["tần"], 1, 0], ["TDM", ["thời gian|lượt|time"], 1, 1]], { sub: [["fdm"], ["tdm"]] })
        ],
        quiz: [
          Q("Cáp truyền hình mang nhiều kênh cùng lúc là ví dụ của chế độ nào?", ["Broadband", "Baseband", "Half-duplex", "Token Passing"], "Mỗi kênh một dải tần riêng."),
          Q("Kỹ thuật dồn kênh nào đi với Baseband?", ["TDM", "FDM", "NAT", "CSMA/CA"], "Chỉ có một làn nên phải chia theo lượt thời gian."),
          Q("Chữ Base trong 10Base2 cho biết điều gì?", ["Truyền kiểu Baseband", "Cáp dài 10 mét", "Dùng cáp quang", "Dùng nhiều dải tần"], "Mỗi thời điểm chỉ một tín hiệu trên cáp.")
        ] },

      { id: "7.5", title: "Viết 0 và 1 bằng điện: mã Manchester",
        guess: { q: "Dùng 0 volt để biểu diễn bit 0. Có gì không ổn?", o: ["Không có gì", "Không phân biệt được với lúc chẳng ai gửi gì"], a: 1, e: "Dây im lặng cũng là 0 volt. Bit 0 hay là không có tín hiệu?" },
        ideas: [
          { t: "Im lặng hay là nói “không”?", h: "Trước khi truyền phải <b>mã hóa (encode)</b> bit thành tín hiệu, tới nơi <b>giải mã (decode)</b>.<br><br>Cách thường: 1 = điện áp cao, 0 = <b>0 volt</b>. Dở ở chỗ <b>lẫn với trạng thái nghỉ</b> của đường dây." },
          { t: "Manchester: bit nào cũng nhảy", fig: F.manch(), h: "Mã <b>Manchester</b>: mỗi bit đều có <b>một cú đổi mức ở giữa</b>, dùng hai mức <b>+0,85V và −0,85V</b>. Không bao giờ nằm im ở 0V nên không lẫn, bên thu còn dựa vào cú nhảy để bắt nhịp.<br><br><small>Hình vẽ theo một quy ước (1 đi xuống, 0 đi lên). Có tài liệu dùng chiều ngược lại.</small>" },
          { t: "Ethernet các đời dùng mã gì?", fig: F.fields("Mã hóa của các đời Ethernet", [[["Ethernet", 1, 1], ["Manchester", 1]], [["Gigabit", 1, 1], ["8b/10b", 1]], [["10 Gigabit", 1, 1], ["64b/66b", 1]]]), h: "Càng nhanh càng cần mã ít tốn: <b>Manchester → 8b/10b → 64b/66b</b>." },
          { t: "Một tín hiệu chở nhiều bit", h: "Có <b>2^N mức điện áp</b> thì một tín hiệu chở được <b>N bit</b>. Ví dụ 4 mức điện áp → 2 bit mỗi lần." }
        ],
        hook: { big: "Manchester: giữa bit luôn có cú nhảy", h: "Đời tiếp theo: 8/10, rồi 64/66. Bên phải hơn bên trái đúng 2." },
        recall: [
          R("Vì sao không dùng 0 volt để biểu diễn bit 0?", "Dễ nhầm với trạng thái nghỉ, khi không có điện áp trên dây.", [["Nhầm với gì", ["nghỉ|không có điện|không có tín hiệu|im lặng|đường rỗi|rảnh|không ai gửi|không gửi|không truyền"]]]),
          R("Ethernet, Gigabit, 10 Gigabit dùng mã nào?", "Manchester, 8b/10b, 64b/66b.", [["Đủ 3 loại, theo thứ tự", ["manchester", "8b|8 10", "64b|64 66"], 3]], { order: 1 }),
          R("Có 8 mức điện áp thì mỗi tín hiệu chở mấy bit?", "3 bit, vì 2³ = 8.", [["Số bit", ["3|ba"]]])
        ],
        quiz: [
          Q("Gigabit Ethernet dùng cách mã hóa nào?", ["8b/10b", "Manchester", "64b/66b", "RS-232"], "Manchester là của Ethernet đời đầu, 64b/66b của 10 Gigabit."),
          Q("Ưu điểm của mã Manchester so với cách mã hóa thông thường?", ["Không lẫn bit 0 với trạng thái nghỉ của đường dây", "Gửi được xa vô hạn", "Không cần giải mã", "Tự sửa được lỗi"], "Mỗi bit đều có một cú đổi mức điện áp."),
          Q("Muốn mỗi tín hiệu mang 4 bit thì cần bao nhiêu mức điện áp?", ["16", "4", "8", "2"], "2 mũ 4 = 16.")
        ] },

      { id: "7.6", title: "Cáp đồng trục và cách đọc tên cáp",
        guess: { q: "10Base5: số 5 nghĩa là gì?", o: ["5 máy tính", "500 mét", "5 volt"], a: 1, e: "10 Mbps, Baseband, 500 mét. Tên cáp tự nói hết." },
        ideas: [
          { t: "Bốn lớp từ trong ra", fig: F.stack("Cấu tạo cáp đồng trục", ["Lõi: truyền tín hiệu", "Lớp cách điện", "Lưới kim loại: chống nhiễu", "Vỏ bảo vệ"], [0]), h: "Giống dây ăng-ten tivi. <b>Lưới kim loại</b> hoạt động như <b>lồng Faraday</b>, chặn nhiễu từ ngoài. Loại cáp này <b>đã lỗi thời</b> trong mạng LAN." },
          { t: "Đọc tên cáp", fig: F.fields("Ý nghĩa tên 10Base2", [[["10", 1, 1], ["Base", 1, 1], ["2", 1, 1]], [["Mbps", 1], ["Baseband", 1], ["~200 mét", 1]]]), h: "<b>Tốc độ + kiểu truyền + chiều dài hoặc loại cáp</b>.<br>• Số cuối: x100 mét.<br>• Chữ <b>T</b>: Twisted pair, cáp xoắn.<br>• Chữ <b>F</b>: Fiber, cáp quang." },
          { t: "Mảnh và dày", h: "<b>Mảnh</b> (thinnet): <b>10Base2</b>, khoảng <b>200 m</b> (chính xác 185), cáp RG-58.<br><b>Dày</b> (thicknet): <b>10Base5</b>, <b>500 m</b>, đường kính 1,3 cm, cần <b>transceiver</b> nối vào cổng <b>AUI</b>." }
        ],
        hook: { big: "Tốc độ – Base – dài hoặc loại", h: "2 là mảnh, 5 là dày. T là xoắn, F là quang." },
        recall: [
          R("Giải thích 100Base-FX và 10Base5.", "100Base-FX: 100 Mbps, Baseband, cáp quang. 10Base5: 10 Mbps, Baseband, dài 500 m.", [["100Base-FX", ["quang|fiber"]], ["10Base5", ["500|đồng trục|dày"]]]),
          R("Lưới kim loại trong cáp đồng trục để làm gì?", "Chống nhiễu.", [["Tác dụng", ["nhiễu|faraday"]]])
        ],
        quiz: ["D215", "D214", "D225", "D226", "D197"] },

      { id: "7.7", title: "Cáp xoắn UTP: vì sao phải xoắn?",
        guess: { q: "Hai sợi dây trong cáp mạng xoắn vào nhau để làm gì?", o: ["Cho gọn", "Để chống nhiễu", "Cho chắc"], a: 1, e: "Xoắn đều thì nhiễu lên hai sợi triệt tiêu nhau. Bell nghĩ ra từ năm 1881." },
        ideas: [
          { t: "Mẹo của ông Bell", fig: F.twisted(), h: "Cáp <b>UTP</b> (Unshielded Twisted Pair) có <b>4 đôi, 8 sợi</b>, vỏ nhựa, <b>không bọc kim loại</b>. Rẻ, dễ lắp, <b>thống lĩnh mạng LAN</b>. Dài tối đa <b>100 m</b>.<br><br><b>STP</b>: thêm lớp <b>giấy tráng kim loại nối đất</b>, chống nhiễu tốt hơn nhưng đắt, to, khó lắp, hiếm dùng." },
          { t: "Các đời Cat", fig: F.fields("Tốc độ các loại cáp Cat", [[["Cat 3", 1, 1], ["Cat 4", 1, 1], ["Cat 5", 1, 1], ["Cat 5e", 1, 1], ["Cat 6", 1, 1]], [["10 M", 1], ["16 M", 1], ["100 M", 1], ["1 G", 1], ["10 G", 1]]]), h: "<b>Cat 5</b> chỉ dùng <b>2 đôi</b> (chân 1, 2, 3, 6). <b>Cat 5e</b> dùng <b>cả 8 sợi</b> nên lên 1 Gbps. <b>Cat 6</b> nâng tần số từ 100 lên <b>250 MHz</b>." },
          { t: "Thứ tự màu", h: "1 <b>trắng cam</b>, 2 <b>cam</b>, 3 <b>trắng xanh lá</b>, 4 <b>xanh dương</b>, 5 <b>trắng xanh dương</b>, 6 <b>xanh lá</b>, 7 <b>trắng nâu</b>, 8 <b>nâu</b>.<br><br>Đọc: <b>Cam – Lá – Dương – Lá – Nâu</b>, đôi xanh lá bị tách ra ôm lấy đôi xanh dương." },
          { t: "Bấm thẳng hay bấm chéo", fig: F.cols("Bấm thẳng và bấm chéo", [["Thẳng", ["khác loại", "PC – Switch", "Switch – Router"]], ["Chéo", ["cùng loại", "PC – PC", "PC – Router"]]]), h: "Hai thiết bị <b>khác loại</b> thì bấm <b>thẳng</b>, <b>cùng loại</b> thì bấm <b>chéo</b>.<br><br>Bẫy: <b>PC và Router cùng nhóm</b> nên bấm <b>chéo</b>. Hub và Switch cũng cùng nhóm." }
        ],
        hook: { big: "Khác loại thẳng, cùng loại chéo", h: "Phe 1: PC, Router. Phe 2: Hub, Switch, Bridge. Khác phe thì thẳng." },
        recall: [
          R("Vì sao các sợi trong cáp UTP được xoắn đôi?", "Để chống nhiễu: nhiễu tác động lên hai sợi triệt tiêu nhau.", [["Mục đích", ["nhiễu|triệt tiêu"]]]),
          R("Khi nào bấm cáp thẳng, khi nào bấm chéo? Cho ví dụ.", "Thẳng: nối hai thiết bị khác loại, như PC – Switch. Chéo: nối cùng loại, như PC – PC, PC – Router.", [["Thẳng", ["khác|pc switch|switch router|pc với switch|pc hub"], 1, 0], ["Chéo", ["cùng|giống|pc pc|pc router|switch switch|hub"], 1, 1]], { sub: [["thẳng"], ["chéo"]] }),
          R("Cat 5, Cat 5e, Cat 6 nhanh tới đâu?", "100 Mbps, 1 Gbps, 10 Gbps.", [["Đủ 3 tốc độ", ["100|100mbps|100m", "1gbps|1 gbps|1000|1g|1 gb|1 g|1gb", "10gbps|10 gbps|10g|10 gb|10 g|10gb"], 3]])
        ],
        quiz: ["D222", "K88", "D199", "D207", "D209", "D229"] },

      { id: "7.8", title: "Cáp quang: nhốt ánh sáng trong sợi tóc",
        guess: { q: "Sét đánh gần đường dây. Cáp quang có bị nhiễu không?", o: ["Có", "Không, vì nó truyền ánh sáng"], a: 1, e: "Ánh sáng không sợ điện từ. Drone quân sự còn thả dây cáp quang để khỏi bị phá sóng." },
        ideas: [
          { t: "Ánh sáng nảy trong ống", fig: F.fiber(), h: "<b>Có ánh sáng = bit 1, tắt = bit 0.</b><br><br><b>Lõi (core)</b> bằng thủy tinh hoặc nhựa. <b>Lớp áo (cladding)</b> có <b>chiết suất thấp hơn lõi</b> nên ánh sáng <b>phản xạ</b> trở vào. Ngoài là <b>lớp phủ dẻo</b>, rồi vỏ <b>jacket</b>." },
          { t: "Đèn LED hay tia laser", fig: F.cols("So sánh multimode và single mode", [["Multimode", ["đèn LED, rẻ", "lõi to, từ 50 μm", "vài km"]], ["Single mode", ["laser, một màu", "lõi nhỏ, 8 μm", "hàng nghìn km"]]]), h: "<b>LED</b> lẫn nhiều màu, các tia tới lệch nhau nên dễ méo. <b>Laser</b> chỉ một tần số nên đi rất xa, dùng cho <b>WAN, cáp quang biển</b>." },
          { t: "Vì sao ai cũng mê cáp quang", h: "• <b>Rất nhanh, băng thông rộng</b>.<br>• <b>Suy hao rất thấp</b>, đi rất xa.<br>• <b>Miễn nhiễm nhiễu điện từ</b>.<br>• <b>Không bị thu trộm từ xa</b>.<br>• Không dẫn điện nên <b>không gây cháy</b>.<br>• Sợi nhỏ, bó được nhiều.<br><br>Nhược điểm: <b>khó nối, khó uốn, giá cao</b>." },
          { t: "Cáp quang về tới nhà bạn", h: "Cần <b>hộp chia (ODF)</b> và <b>bộ chuyển đổi (converter)</b> đổi ánh sáng thành điện trước khi vào router.<br><br>Tuyến biển lớn nhất của Việt Nam là <b>ADC</b> (vận hành 12/2024). Tuyến đất liền <b>VSTN</b> nối Đà Nẵng tới Singapore (8/2025)." }
        ],
        hook: { big: "Single = laser = lõi nhỏ = đi xa", h: "Multi = LED = lõi to = đi gần. Nghe ngược tai nhưng đúng." },
        recall: [
          R("Vì sao ánh sáng không lọt ra khỏi lõi cáp quang?", "Lớp áo (cladding) có chiết suất thấp hơn lõi nên phản xạ ánh sáng trở lại.", [["Lý do", ["phản xạ|chiết suất"]], ["Nhờ lớp nào", ["cladding|lớp áo|lớp phản quang|lớp bọc|vỏ|lớp ngoài"]]]),
          R("So sánh single mode và multimode: nguồn sáng, độ xa.", "Single mode: laser, hàng nghìn km. Multimode: LED, vài km.", [["Single mode", ["laser", "xa|nghìn|ngàn|wan|biển"], 1, 0], ["Multimode", ["led", "gần|vài km|không xa|ngắn"], 1, 1]], { sub: [["single mode", "single", "singlemode"], ["multimode", "multi mode", "multi"]] }),
          R("Kể 3 ưu điểm của cáp quang.", "Tốc độ cao, suy hao thấp nên truyền xa, không bị nhiễu điện từ, khó bị thu trộm, không gây cháy.", [["Ít nhất 3", ["nhanh|tốc độ|băng thông", "suy hao|xa", "nhiễu", "thu trộm|nghe trộm|nghe lén|bảo mật", "cháy|hỏa hoạn|không dẫn điện", "nhỏ|nhẹ"], 3]])
        ],
        quiz: ["K5", "D234", "D238", "D235", "D239"] },

      { id: "7.9", title: "Repeater, Hub, Modem",
        guess: { q: "Truyền lời qua sân vận động rộng, làm sao cho tới cuối?", o: ["Hét to hơn", "Cứ một đoạn có người nhắc lại thật to"], a: 1, e: "Người nhắc lại là Repeater." },
        ideas: [
          { t: "Repeater: người nhắc lời", fig: F.noise(), h: "Nhận tín hiệu yếu, <b>tái tạo, khuếch đại</b> rồi phát tiếp sang cổng kia. Nối <b>2 mạng giống nhau</b> (cùng giao thức). Có 2 cổng, <b>không biết địa chỉ MAC</b>." },
          { t: "Hub: người hét cho cả nhà", h: "Nhiều cổng. Tín hiệu vào một cổng thì <b>phát ra tất cả cổng còn lại</b> → <b>tăng xung đột</b>. Không điều phối được nên các máy <b>phải cùng tốc độ</b>.<br><br>Nó ở tầng <b>Vật lý</b> vì chỉ lặp lại tín hiệu, không đọc địa chỉ." },
          { t: "Modem: phiên dịch viên", fig: F.flow("Modem đổi số sang tương tự và ngược lại", ["PC\nsố", "Modem", "Đường dây\ntương tự"], "đi: điều chế, về: giải điều chế", { main: [1], back: true }), h: "<b>Mo</b>dulator – <b>Dem</b>odulator.<br><b>Điều chế</b>: số (digital) → tương tự (analog) để đi xa.<br><b>Giải điều chế</b>: tách lại tín hiệu số.<br><br>Ba cách điều chế: <b>AM</b> biên độ, <b>FM</b> tần số, <b>PM</b> pha." }
        ],
        hook: { big: "Repeater nhắc, Hub hét, Modem dịch", h: "Cả ba ở tầng Vật lý: không ai trong số này đọc địa chỉ." },
        recall: [
          R("Repeater dùng để làm gì?", "Tái tạo và khuếch đại tín hiệu bị suy hao để truyền đi xa hơn.", [["Việc làm", ["khuếch đại|khuyếch đại|tái tạo|làm mạnh|lặp"]], ["Mục đích", ["xa|suy hao|yếu|suy giảm"]]]),
          R("Vì sao Hub làm tăng xung đột?", "Tín hiệu vào một cổng thì phát ra tất cả các cổng còn lại.", [["Lý do", ["tất cả|mọi cổng|các cổng|hết các cổng|mọi máy"]]]),
          R("Điều chế và giải điều chế khác nhau thế nào?", "Điều chế: đổi tín hiệu số thành tương tự. Giải điều chế: tách tín hiệu số từ tín hiệu tương tự.", [["Hai dạng tín hiệu", ["số|digital", "tương tự|analog"], 2]])
        ],
        quiz: ["D175", "D164", "D258", "D149", "D181"] }
    ]
  });
})();
