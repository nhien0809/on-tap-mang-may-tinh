// Ôn tập cuối chương 7. Định dạng xem ontap1.js và ontap2.js.
(function () {
  const { R } = window.LK, S = (from, ...rows) => ({ from, rows });
  window.LESSONS.find((c) => c.id === 7).review = {
    id: "on7", review: true, title: "Ôn tập chương 7",
    sheet: [
      S("7.1", ["Tầng Vật lý quy định gì?", "Hình dạng, kích thước, đặc trưng điện của cáp và cổng."], ["Dữ liệu ở tầng này", "Dòng bit thô, không cấu trúc, không kiểm lỗi, không địa chỉ."], ["DTE và DCE", "DTE: thiết bị đầu cuối (PC). DCE: nối DTE với đường truyền (Modem)."]),
      S("7.2", ["Chuyển mạch kênh", "Đường dành riêng, đúng thứ tự, lãng phí. Tính tiền theo thời gian, kẹt lúc thiết lập."], ["Chuyển mạch gói", "Chia gói, dùng chung đường, có thể lộn thứ tự. Tính theo gói, kẹt trong khi truyền."]),
      S("7.3", ["Băng thông", "Dải tần số (Hz), hoặc tốc độ truyền tối đa (bit/giây)."], ["3 nguyên nhân sai lệch", "Suy giảm, méo do trễ, nhiễu."], ["Crosstalk", "Xuyên âm: các dây chạy gần nhau gây nhiễu cho nhau."]),
      S("7.4", ["Baseband", "Mỗi lúc một tín hiệu, chia bằng TDM (thời gian). Đa số cáp LAN."], ["Broadband", "Nhiều kênh cùng lúc, chia bằng FDM (tần số). Cáp truyền hình."]),
      S("7.5", ["Vì sao không dùng 0V cho bit 0?", "Dễ lẫn với lúc đường dây nghỉ."], ["Manchester", "Giữa mỗi bit luôn có một cú đổi mức điện áp."], ["Mã của các đời Ethernet", "Ethernet: Manchester. Gigabit: 8b/10b. 10 Gigabit: 64b/66b."], ["Số mức điện áp", "2^N mức thì mỗi tín hiệu chở N bit."]),
      S("7.6", ["Đọc tên cáp", "Tốc độ, kiểu truyền, rồi chiều dài hoặc loại cáp (T xoắn, F quang)."], ["10Base2 và 10Base5", "Mảnh, khoảng 200 m. Dày, 500 m."], ["Lưới kim loại", "Chống nhiễu, như lồng Faraday."]),
      S("7.7", ["Cáp UTP", "4 đôi 8 sợi, xoắn để chống nhiễu, tối đa 100 m."], ["Cat 5, 5e, 6", "100 Mbps, 1 Gbps, 10 Gbps."], ["Bấm thẳng và chéo", "Khác loại thì thẳng (PC và Switch). Cùng loại thì chéo (PC và PC, PC và Router)."]),
      S("7.8", ["Vì sao ánh sáng không lọt ra?", "Lớp áo (cladding) có chiết suất thấp hơn lõi nên phản xạ lại."], ["Single mode và multimode", "Single: laser, lõi nhỏ, rất xa. Multi: LED, lõi to, vài km."], ["Ưu và nhược", "Nhanh, đi xa, không nhiễu điện từ, khó thu trộm. Khó nối, khó uốn, giá cao."]),
      S("7.9", ["Repeater", "Khuếch đại, tái tạo tín hiệu yếu để đi xa hơn."], ["Hub", "Vào một cổng thì phát ra mọi cổng còn lại, tăng xung đột."], ["Modem", "Điều chế: số sang tương tự. Giải điều chế: tương tự về số."])
    ],
    recall: [
      R("Gọi điện bàn và gọi Zalo: mỗi cái dùng chuyển mạch gì? Cái nào lãng phí đường truyền hơn?", "Điện bàn: chuyển mạch kênh, lãng phí hơn vì giữ riêng đường. Zalo: chuyển mạch gói.", [["Điện bàn", ["kênh"], 1, 0], ["Zalo", ["gói"], 1, 1]], { from: ["7.2"], sub: [["điện bàn", "điện thoại bàn", "gọi điện bàn"], ["zalo"]] }),
      R("Tín hiệu đi xa bị yếu dần. Hiện tượng này tên gì, thiết bị nào chữa được, chữa bằng cách nào?", "Suy giảm tín hiệu. Dùng Repeater để khuếch đại, tái tạo tín hiệu.", [["Tên hiện tượng", ["suy giảm|suy hao|attenuation"]], ["Thiết bị", ["repeater|bộ lặp|hub"]], ["Cách chữa", ["khuếch đại|khuyếch đại|tái tạo|làm mạnh|lặp lại"]]], { from: ["7.3", "7.9"] }),
      R("Ghép cho đúng: Baseband, Broadband với FDM, TDM. Mỗi bên cho một ví dụ cáp.", "Baseband đi với TDM, ví dụ cáp mạng LAN. Broadband đi với FDM, ví dụ cáp truyền hình.", [["Baseband", ["tdm"], 1, 0], ["Broadband", ["fdm"], 1, 1]], { from: ["7.4"], sub: [["baseband"], ["broadband"]] }),
      R("Mã Manchester hơn cách ghi 0 volt cho bit 0 ở chỗ nào?", "Bit nào cũng có cú đổi mức điện áp ở giữa nên không lẫn với lúc đường dây nghỉ.", [["Đặc điểm hoặc lợi ích", ["đổi mức|nhảy|thay đổi|chuyển mức|không lẫn|không nhầm|phân biệt|nghỉ|bắt nhịp|đồng bộ"]]], { from: ["7.5"] }),
      R("Đọc tên 100Base-TX và 10Base5: tốc độ và loại cáp hoặc chiều dài?", "100Base-TX: 100 Mbps, cáp xoắn. 10Base5: 10 Mbps, đồng trục dày, 500 m.", [["100Base-TX", ["xoắn|utp|twisted"]], ["10Base5", ["500|đồng trục|dày"]]], { from: ["7.6", "7.7"] }),
      R("Nối PC với Switch, PC với PC, PC với Router: mỗi trường hợp bấm cáp thẳng hay chéo? Trả lời theo thứ tự.", "Thẳng, chéo, chéo.", [["Đúng cả ba, theo thứ tự", ["thẳng", "chéo", "chéo"], 3]], { from: ["7.7"], order: 1 }),
      R("Kéo cáp qua biển thì chọn single mode hay multimode? Nguồn sáng là gì, vì sao?", "Single mode, dùng laser, vì đi được hàng nghìn km.", [["Loại cáp", ["single|single mode|singlemode"]], ["Nguồn sáng", ["laser"]], ["Vì sao", ["xa|nghìn|ngàn|ít méo|một tần số"]]], { from: ["7.8"] }),
      R("Vì sao Hub, Repeater, Modem đều xếp ở tầng Vật lý?", "Vì chỉ xử lý tín hiệu, bit, không đọc địa chỉ MAC.", [["Lý do", ["tín hiệu|bit|không đọc|địa chỉ"]]], { from: ["7.1", "7.9"] })
    ],
    twice: ["7.2", "7.7", "7.8"],
    more: { "7.6": ["D223", "D224"], "7.7": ["D213", "D227", "D201", "D206", "D208"], "7.8": ["D233", "D237", "D236"], "7.9": ["D159", "D160"] }
  };
})();
