// Bài học lý thuyết chương 1, bám theo slide "Khái niệm cơ bản".
// Mỗi bài: guess (đoán trước) → ideas (kể chuyện) → hook (móc nhớ) → recall (che lại) → quiz.
// recall.ck: các ý cần có để chấm câu tự gõ (n = gợi ý, k = từ khóa, | là đồng nghĩa, need = cần mấy từ, s = thuộc phần nào của sub).
// recall.order: từ khóa nhóm đầu phải đúng thứ tự.
// quiz: chuỗi = mã câu trong data/tailieu/ch1.js; object = câu viết riêng cho bài (cùng định dạng).
window.LESSONS = window.LESSONS || [];
(function () {
  const F = window.FIG;
  window.LESSONS.push({
    id: 1,
    title: "Khái niệm cơ bản",
    story: "Cả môn này là chuyện gửi một món hàng. Chương 1 là tấm bản đồ: đường sá nối thế nào, ai giao cho ai, và luật giao hàng chung.",
    lessons: [
      {
        id: "1.1", title: "Mạng để làm gì?",
        guess: {
          q: "Phòng có 4 người nhưng chỉ có 1 máy in. Nối mạng xong thì được lợi gì lớn nhất?",
          o: ["Máy in chạy nhanh hơn", "Cả 4 người dùng chung được máy in", "Máy tính ít bị virus hơn"], a: 1,
          e: "Đúng một chữ: <b>chung</b>. Lợi ích gốc của mạng là chia sẻ tài nguyên."
        },
        ideas: [
          { t: "Một phòng trọ, dùng chung đồ", fig: F.share(), h: "Bạn có máy in, bạn kia có ổ cứng to, bạn nọ có bộ phim. Không có mạng thì ai dùng đồ người nấy. Có mạng, <b>đồ của một người thành đồ dùng chung</b>. Thứ được dùng chung gọi là <b>tài nguyên mạng</b>." },
          { t: "Đồ sờ được và đồ không sờ được", h: "<b>Tài nguyên phần cứng</b> (sờ được): thiết bị ngoại vi như máy in, scanner, camera số; CPU, RAM, thiết bị lưu trữ.<br><br><b>Tài nguyên phần mềm</b> (không sờ được): dữ liệu, thông điệp, trình ứng dụng <i>mạng</i> như Zalo, Gmail." },
          { t: "Bẫy hay gặp: có phải ứng dụng mạng không?", h: "Tự hỏi: <b>rút mạng ra thì nó còn làm được việc chính không?</b><br><br>Word, Excel vẫn gõ được → không phải ứng dụng mạng. Zalo, Gmail, trình duyệt thì chịu → là ứng dụng mạng." },
          { t: "Mặt trái", h: "Cửa mở cho bạn thì cũng mở cho kẻ xấu: phần mềm độc hại, thư rác, tin tặc, lừa đảo, bôi nhọ. Còn chính người dùng thì dễ <b>nghiện mạng, lười nhớ, ngại nghĩ, bị bắt nạt</b>." }
        ],
        hook: { big: "Mạng = dùng chung", h: "Gặp câu hỏi “mục đích”, “ý nghĩa cơ bản nhất” của mạng thì tìm phương án có chữ <b>trao đổi, chia sẻ</b>." },
        recall: [
          { q: "Lợi ích gốc của mạng là gì?", a: "Chia sẻ tài nguyên mạng (cả phần cứng lẫn phần mềm).",
            ck: [{ n: "Hành động chính: làm gì với đồ của nhau", k: ["chia sẻ|dùng chung|share|xài chung"], need: 1 }, { n: "Thứ được đem ra dùng chung", k: ["tài nguyên|phần cứng|phần mềm|dữ liệu|thiết bị|máy in"], need: 1 }] },
          { q: "Kể 2 tài nguyên phần cứng và 2 tài nguyên phần mềm.", a: "Phần cứng: máy in, scanner, camera, CPU, RAM, ổ đĩa. Phần mềm: dữ liệu, thông điệp, trình ứng dụng mạng.", sub: [["phần cứng"], ["phần mềm"]],
            ck: [{ n: "2 tài nguyên phần cứng", k: ["máy in|in ấn|printer", "scanner|máy quét|máy scan", "camera", "cpu|vi xử lý|chip", "ram|bộ nhớ", "ổ đĩa|ổ cứng|lưu trữ|usb|ssd|hdd", "ngoại vi", "laptop|máy tính|điện thoại|smartphone"], need: 2, s: 0 }, { n: "2 tài nguyên phần mềm", k: ["dữ liệu|data|file|tệp|phim|ảnh", "thông điệp|tin nhắn|email|thư", "ứng dụng|app|phần mềm mạng", "zalo", "web|trình duyệt|website|chrome", "gmail", "facebook|messenger", "database|cơ sở dữ liệu"], need: 2, s: 1 }] },
          { q: "Mẹo để biết một phần mềm có phải ứng dụng mạng không?", a: "Rút mạng ra: nếu nó không làm được việc chính nữa thì là ứng dụng mạng.",
            ck: [{ n: "Thử làm gì với mạng", k: ["rút mạng|ngắt mạng|tắt mạng|không có mạng|mất mạng|bỏ mạng|không mạng|rút dây|tắt wifi|ngắt kết nối"], need: 1 }, { n: "Nhìn vào dấu hiệu gì của phần mềm", k: ["không làm được|không dùng được|không chạy|không hoạt động|còn dùng được|còn làm được|còn chạy|có chạy|việc chính|chịu|vô dụng|không xài được|ngừng"], need: 1 }] }
        ],
        quiz: ["D2", "E14", "E37", "M12"]
      },
      {
        id: "1.2", title: "Loa phường và loa ống bơ",
        guess: {
          q: "Loa phường đọc: “Mời ông Tư lên nhận quà”. Ai nghe thấy?",
          o: ["Chỉ ông Tư", "Cả phường", "Ông Tư và hàng xóm sát vách"], a: 1,
          e: "Cả phường nghe, nhưng chỉ ông Tư đi. Đó chính là kiểu truyền <b>Broadcast</b>."
        },
        ideas: [
          { t: "Broadcast: loa phường", fig: F.broadcast(), h: "Các trạm <b>dùng chung một kênh</b>. Một trạm phát thì <b>tất cả đều nhận được</b>. Vì ai cũng nghe nên phải kèm <b>địa chỉ</b> để biết gói tin dành cho ai.<br><br>Ví dụ: phát sóng vệ tinh, topo Bus, topo Ring." },
          { t: "Point-to-Point: loa ống bơ", fig: F.p2p(), h: "Hai lon sữa bò nối sợi dây: <b>chỉ hai đầu nghe được nhau</b>. Tín hiệu chỉ đi giữa một máy phát và một máy thu.<br><br>Ví dụ: liên lạc qua Switch." },
          { t: "Hai người cùng nói thì hỏng cả hai", fig: F.collision(), h: "Trên loa phường, hai người cùng cướp micro thì không ai nghe được gì. Hai tín hiệu cùng lúc trên một đường truyền → cùng bị hỏng. Đó là <b>đụng độ (Collision)</b>.<br><br>Càng dùng chung kênh càng dễ đụng độ, nên Broadcast làm <b>tăng</b> nguy cơ, Point-to-Point làm <b>giảm</b>." }
        ],
        hook: { big: "Broadcast = loa phường<br>Point-to-Point = loa ống bơ", h: "Đụng độ = hai người cướp một micro. Nghe càng đông, cướp càng dễ." },
        recall: [
          { q: "Broadcast là gì? Cho một ví dụ.", a: "Các trạm dùng chung một kênh, một trạm gửi thì tất cả nhận được. Ví dụ: loa phường, vệ tinh, topo Bus và Ring.",
            ck: [{ n: "Ai nhận được tín hiệu", k: ["tất cả|mọi máy|mọi trạm|ai cũng|cả phường|toàn bộ|các máy đều|đều nhận|đều nghe"], need: 1 }, { n: "Một ví dụ", k: ["loa phường", "vệ tinh", "bus", "ring", "hub"], need: 1 }] },
          { q: "Point-to-Point là gì? Thiết bị nào liên lạc kiểu này?", a: "Tín hiệu chỉ truyền giữa hai máy phát và thu. Ví dụ: liên lạc qua Switch.",
            ck: [{ n: "Bao nhiêu máy tham gia", k: ["hai máy|2 máy|hai trạm|2 trạm|hai đầu|2 đầu|một máy phát|1 phát 1 thu|một phát một thu|hai bên|2 bên|1 1|hai người|2 người"], need: 1 }, { n: "Thiết bị liên lạc kiểu này", k: ["switch"], need: 1 }] },
          { q: "Collision xảy ra khi nào? Kiểu truyền nào dễ bị hơn?", a: "Khi trên cùng đường truyền có từ 2 tín hiệu trở lên cùng lúc. Broadcast dễ bị hơn.",
            ck: [{ n: "Xảy ra khi nào", k: ["cùng lúc|đồng thời|cùng một lúc|2 tín hiệu|hai tín hiệu|cùng phát|cùng truyền|cùng gửi|nhiều tín hiệu"], need: 1 }, { n: "Kiểu truyền dễ bị hơn", k: ["broadcast|quảng bá"], need: 1 }] }
        ],
        quiz: ["E50", "E1", "M48", "E5"]
      },
      {
        id: "1.3", title: "PAN, LAN, MAN, WAN",
        guess: {
          q: "Tai nghe Bluetooth nối với điện thoại của bạn là loại mạng nào?",
          o: ["LAN", "PAN", "WAN"], a: 1,
          e: "P là Personal: mạng cá nhân, trong tầm tay một người."
        },
        ideas: [
          { t: "Đứng một chỗ rồi lùi dần ra xa", fig: F.scale(), h: "Tưởng tượng camera bay lên: <b>người</b> → <b>toà nhà</b> → <b>thành phố</b> → <b>cả nước, cả thế giới</b>. Bốn loại mạng chỉ khác nhau ở <b>phạm vi</b>." },
          { t: "Hai loại nhỏ", h: "<b>PAN</b> (Personal): một người, nhiều thiết bị, trong tầm tay.<br><br><b>LAN</b> (Local): một văn phòng, cơ quan nhỏ, toà nhà. Vài chục tới ba bốn trăm máy, khoảng cách vài trăm mét tới vài nghìn mét." },
          { t: "Hai loại lớn", h: "<b>MAN</b> (Metropolitan): mạng đô thị, <b>dưới 100 km</b>, nối nhiều LAN lại.<br><br><b>WAN</b> (Wide): diện rộng, ghép từ nhiều LAN và MAN. Có 2 loại: <b>WAN xí nghiệp</b> và <b>WAN công cộng, chính là Internet</b>." },
          { t: "Chuyện nước Nga rút dây", h: "Tháng 12/2019, Nga tuyên bố thử ngắt kết nối với Internet toàn cầu và vẫn chạy bằng mạng nội bộ <b>RuNet</b>. Mục đích: bớt lệ thuộc Internet, có phương án dự phòng khi bị tấn công mạng." }
        ],
        hook: { big: "P – L – M – W", h: "<b>P</b>hòng mình → <b>L</b>ầu toà nhà → <b>M</b>ột thành phố → <b>W</b>orld (thế giới). Cứ thế rộng dần." },
        recall: [
          { q: "Xếp 4 loại mạng từ nhỏ tới lớn và nói phạm vi từng loại.", a: "PAN (một người) → LAN (văn phòng, toà nhà) → MAN (đô thị, dưới 100 km) → WAN (diện rộng).", order: 1,
            ck: [{ n: "Đủ 4 loại, xếp từ nhỏ tới lớn", k: ["pan", "lan", "man", "wan"], need: 4 }, { n: "Phạm vi của ít nhất 2 loại", k: ["cá nhân|một người|1 người|tầm tay", "văn phòng|cơ quan|toà nhà|tòa nhà|công ty|gia đình", "đô thị|thành phố|100 km|100km", "diện rộng|quốc gia|thế giới|toàn cầu|cả nước|internet"], need: 2 }] },
          { q: "WAN gồm 2 loại nào? Internet thuộc loại nào?", a: "WAN xí nghiệp và WAN công cộng. Internet là WAN công cộng.",
            ck: [{ n: "Loại dùng trong công ty lớn", k: ["xí nghiệp|doanh nghiệp|enterprise"], need: 1 }, { n: "Loại mà Internet thuộc về", k: ["công cộng|public"], need: 1 }] },
          { q: "PAN, LAN, MAN, WAN phân biệt nhau bằng tiêu chí gì?", a: "Quy mô, tức khoảng cách địa lý.",
            ck: [{ n: "Tiêu chí phân biệt", k: ["quy mô|qui mô|khoảng cách|phạm vi|địa lý|diện tích|to nhỏ|độ lớn|kích thước"], need: 1 }] }
        ],
        quiz: ["D11", "D12", "D9", "M22"]
      },
      {
        id: "1.4", title: "Bốn nhân viên trong cục Wi-Fi",
        guess: {
          q: "Cáp quang ngoài đường mang ánh sáng, còn dây mạng trong nhà mang điện. Ai đứng ra đổi hai thứ này?",
          o: ["Router", "Switch", "Modem"], a: 2,
          e: "Modem là phiên dịch viên: đổi tín hiệu từ dạng này sang dạng kia."
        },
        ideas: [
          { t: "Đi theo tín hiệu vào nhà", fig: F.home(), h: "Cục Wi-Fi ở nhà thực ra là <b>bốn nhân viên</b> ngồi chung một hộp (All-in-One). Hãy đi theo tín hiệu từ ngoài đường vào." },
          { t: "Modem phiên dịch, Router bảo vệ kiêm chỉ đường", h: "<b>Modem</b>: chuyển đổi tín hiệu, quang ↔ điện, analog ↔ digital.<br><br><b>Router</b>: đứng ở cổng nhà, làm 4 việc: <b>định tuyến</b> gói tin, <b>cấp địa chỉ IP</b>, làm <b>tường lửa</b>, <b>đổi địa chỉ (NAT)</b> để máy trong nhà ra được Internet." },
          { t: "Access Point phát sóng, Switch chia ổ cắm", h: "<b>Access Point</b>: phát sóng Wi-Fi cho điện thoại, laptop.<br><br><b>Switch</b>: có nhiều cổng LAN để cắm dây cho máy tính để bàn." },
          { t: "Dây hay sóng?", h: "<b>Có dây</b>: nhanh hơn, ổn định hơn, ít nhiễu, khó bị nghe trộm.<br><b>Không dây</b>: tiện hơn, gọn đẹp hơn.<br><br>Giống ống nước và vòi phun: ống thì chắc, vòi thì tiện nhưng bắn lung tung." }
        ],
        hook: { big: "Dịch – Chỉ – Phát – Chia", h: "Modem <b>dịch</b>, Router <b>chỉ</b> đường, Access Point <b>phát</b> sóng, Switch <b>chia</b> cổng." },
        recall: [
          { q: "Modem làm gì?", a: "Chuyển đổi tín hiệu: quang ↔ điện, analog ↔ digital.",
            ck: [{ n: "Hành động chính", k: ["chuyển đổi|đổi tín hiệu|phiên dịch|dịch tín hiệu|chuyển tín hiệu|biến đổi|dịch"], need: 1 }, { n: "Đổi từ dạng gì sang dạng gì", k: ["quang|ánh sáng", "điện", "analog|tương tự", "digital|số"], need: 2 }] },
          { q: "Kể 4 việc của Router trong nhà.", a: "Định tuyến gói tin, cấp địa chỉ IP, tường lửa, chuyển đổi địa chỉ (NAT).",
            ck: [{ n: "Đủ 4 việc", k: ["định tuyến|chỉ đường|tìm đường|dẫn đường", "cấp ip|cấp địa chỉ|cấp phát|dhcp|cho địa chỉ|phát ip", "tường lửa|firewall|bảo vệ", "nat|đổi địa chỉ|chuyển đổi địa chỉ|chuyển địa chỉ"], need: 4 }] },
          { q: "Access Point và Switch khác nhau ở đâu?", a: "Access Point kết nối máy bằng sóng Wi-Fi, Switch kết nối máy bằng cáp.", sub: [["access point", "ap", "điểm truy cập"], ["switch"]],
            ck: [{ n: "Access Point nối máy bằng gì", k: ["sóng|wifi|wi-fi|không dây"], need: 1, s: 0 }, { n: "Switch nối máy bằng gì", k: ["cáp|dây mạng|có dây|cắm dây|bằng dây|dây|cổng"], need: 1, s: 1 }] },
          { q: "Mạng có dây hơn mạng không dây ở điểm nào?", a: "Nhanh hơn, ổn định hơn, ít nhiễu, khó bị nghe trộm hay phá sóng.",
            ck: [{ n: "Ít nhất 2 ưu điểm", k: ["nhanh|tốc độ", "ổn định", "nhiễu", "nghe trộm|nghe lén|bảo mật|an toàn|phá sóng"], need: 2 }] }
        ],
        quiz: [
          { q: "Thiết bị nào chuyển tín hiệu ánh sáng từ cáp quang thành tín hiệu điện để chạy trong cáp mạng?", o: ["Modem", "Router", "Switch", "Access Point"], m: [0], s: 1, e: "Đổi dạng tín hiệu là việc của Modem." },
          { q: "Việc nào KHÔNG phải của Router trong mạng gia đình?", o: ["Phát sóng Wi-Fi", "Định tuyến gói tin", "Cấp phát địa chỉ IP", "Chuyển đổi địa chỉ mạng (NAT)"], m: [0], s: 1, e: "Phát sóng là việc của Access Point. Cục Wi-Fi ở nhà làm được cả hai vì gộp nhiều thiết bị vào một." },
          { q: "So với mạng không dây, mạng có dây có những ưu điểm nào?", o: ["Tốc độ truyền nhanh hơn", "Ít bị nhiễu hơn", "Khó bị nghe trộm hơn", "Tiện di chuyển hơn"], m: [0, 1, 2] }
        ]
      },
      {
        id: "1.5", title: "Đường hầm bí mật (VPN) và luật chung",
        guess: {
          q: "Công ty có chi nhánh ở Hà Nội và Sài Gòn, muốn dùng chung mạng nội bộ mà không kéo cáp riêng. Làm sao?",
          o: ["Dùng Internet công cộng nhưng mã hóa dữ liệu", "Bắt buộc phải thuê cáp riêng", "Không thể làm được"], a: 0,
          e: "Đi nhờ đường công cộng, nhưng đi trong đường hầm kín. Đó là VPN."
        },
        ideas: [
          { t: "Xe bọc kín trên đường công cộng", fig: F.vpn(), h: "VPN (Virtual Private Network, <b>mạng riêng ảo</b>) là một dạng đặc biệt của LAN. Nó <b>không lắp đường riêng mà dùng Internet</b>. Người ngoài thấy xe chạy nhưng không thấy trong xe có gì, vì dữ liệu được <b>mã hóa</b> bằng giao thức như <b>IPSec</b>." },
          { t: "Hai loại VPN", h: "<b>Client to site</b>: một người → một mạng LAN. Nhân viên đi công tác vào mạng cơ quan.<br><br><b>Site to site</b>: mạng LAN ↔ mạng LAN. Các chi nhánh nối với nhau và với trụ sở.<br><br>Nhớ: <i>site</i> = mạng LAN, <i>client</i> = máy trạm." },
          { t: "Giao thức: phải nói cùng một thứ tiếng", h: "Hai bên muốn hiểu nhau thì phải theo cùng một bộ luật: mã hóa ra sao, gói tin cấu trúc thế nào, lỗi thì xử lý kiểu gì. Bộ luật đó là <b>giao thức (Protocol)</b>." },
          { t: "Mạng cảm biến không dây (WSN)", h: "Cũng là một dạng đặc biệt của LAN: nhiều <b>cảm biến</b> nối không dây với nhau để đo môi trường. Dùng để chống cháy rừng, camera chống trộm, nhà thông minh, giao thông thông minh." }
        ],
        hook: { big: "VPN = đường công cộng + mã hóa", h: "Thiếu một trong hai là sai. Thấy “lắp đường truyền riêng” thì loại ngay." },
        recall: [
          { q: "VPN dùng đường truyền nào, và giữ bí mật bằng cách nào?", a: "Dùng Internet công cộng, mã hóa bằng giao thức như IPSec.",
            ck: [{ n: "Đi trên đường nào", k: ["internet|công cộng"], need: 1 }, { n: "Giữ bí mật bằng cách nào", k: ["mã hóa|mã hoá|ipsec"], need: 1 }] },
          { q: "Phân biệt client to site và site to site.", a: "Client to site: một máy kết nối vào mạng LAN ở xa. Site to site: hai hay nhiều mạng LAN nối với nhau.", sub: [["client to site"], ["site to site"]],
            ck: [{ n: "Client to site: ai nối với ai", k: ["một máy|1 máy|máy trạm|một người|1 người|cá nhân|nhân viên|người dùng|công tác|từ xa|client với"], need: 1, s: 0 }, { n: "Site to site: cái gì nối với cái gì", k: ["chi nhánh|nhiều mạng|hai mạng|2 mạng|các mạng|lan với lan|2 lan|hai lan|nhiều lan|các lan|trụ sở|mạng lan với"], need: 1, s: 1 }] },
          { q: "Giao thức là gì?", a: "Bộ quy tắc chung mà các bên phải cùng theo để trao đổi được với nhau: cách mã hóa, cấu trúc gói tin, cách xử lý lỗi.",
            ck: [{ n: "Bản chất của nó", k: ["quy tắc|qui tắc|luật|quy định|qui định|quy ước|bộ quy|ngôn ngữ chung|chuẩn chung"], need: 1 }, { n: "Dùng để làm gì", k: ["trao đổi|giao tiếp|nói chuyện|hiểu nhau|truyền|kết nối|liên lạc"], need: 1 }] }
        ],
        quiz: ["E3", "M35", "M20", "D75"]
      },
      {
        id: "1.6", title: "Bus và Star: đường làng và bùng binh",
        guess: {
          q: "Cả làng chỉ có một con đường. Đường sập một chỗ thì sao?",
          o: ["Chỉ nhà ở chỗ đó bị ảnh hưởng", "Cả làng tê liệt", "Không sao cả"], a: 1,
          e: "Đó là topo Bus: một đường cáp duy nhất, đứt một chỗ là cả mạng mất kết nối."
        },
        ideas: [
          { t: "Topo là hình dáng của mạng", h: "<b>Topo</b> (lược đồ mạng) là cách bố trí máy trạm, dây cáp và thiết bị về mặt <b>hình học</b>. Có dây thì có 3 topo chính: <b>Bus, Star, Ring</b>." },
          { t: "Bus: một con đường làng", fig: F.bus(), h: "<b>Một đường cáp duy nhất</b> nối mọi máy. Cáp đứt một chỗ → <b>cả mạng mất kết nối</b>, lại khó tìm chỗ đứt. Muốn thêm bớt máy phải dừng mạng. Hay đụng độ. <b>Đã lỗi thời từ lâu</b>." },
          { t: "Star: bùng binh ở giữa", fig: F.star(), h: "Mọi máy nối vào <b>một thiết bị trung tâm</b> (Hub hoặc Switch). Đứt một nhánh → <b>chỉ máy đó mất mạng</b>, sửa dễ, mạng vẫn chạy.<br><br>Điểm yếu: <b>thiết bị trung tâm hỏng thì cả mạng dừng</b>." },
          { t: "Hub và Switch: người hét và người đưa thư", fig: F.hubSwitch(), h: "<b>Hub</b> nhận gói tin rồi <b>phát ra tất cả các cổng</b> → tăng xung đột, giảm hiệu suất.<br><br><b>Switch</b> <b>nhớ địa chỉ MAC</b> của máy ở từng cổng, chỉ đưa tới <b>đúng cổng cần nhận</b> → hạn chế xung đột." }
        ],
        hook: { big: "Hub hét, Switch soi", h: "<b>H</b>ub <b>h</b>ét cho cả nhà. <b>S</b>witch <b>s</b>oi địa chỉ rồi mới đưa." },
        recall: [
          { q: "Cáp đứt một chỗ: Bus bị gì, Star bị gì?", a: "Bus: cả mạng mất kết nối. Star: chỉ máy ở nhánh đó mất kết nối.", sub: [["bus"], ["star", "sao"]],
            ck: [{ n: "Bus bị gì", k: ["cả mạng|toàn mạng|toàn bộ|tất cả|cả làng|sập hết|mất hết|tê liệt|cả hệ thống"], need: 1, s: 0 }, { n: "Star bị gì", k: ["chỉ máy|chỉ một|chỉ 1|máy đó|một máy|1 máy|nhánh đó|máy tương ứng|mỗi máy|trạm đó|chỉ nhánh|máy ở nhánh"], need: 1, s: 1 }] },
          { q: "Điểm yếu nhất của Star nằm ở đâu?", a: "Thiết bị trung tâm. Switch hỏng thì cả mạng dừng.",
            ck: [{ n: "Điểm yếu nằm ở đâu", k: ["trung tâm|switch|hub|ở giữa"], need: 1 }] },
          { q: "Hub và Switch xử lý một gói tin khác nhau thế nào?", a: "Hub phát ra tất cả các cổng. Switch nhớ địa chỉ MAC nên chỉ phát ra cổng có máy nhận.", sub: [["hub"], ["switch"]],
            ck: [{ n: "Hub phát đi đâu", k: ["tất cả|mọi cổng|các cổng|hết|cả nhà|toàn bộ|mọi máy"], need: 1, s: 0 }, { n: "Switch phát đi đâu", k: ["đúng cổng|một cổng|1 cổng|cổng có|đúng máy|cần nhận|máy nhận|cổng nhận|đúng người|đúng địa chỉ|cổng cần"], need: 1, s: 1 }, { n: "Switch nhớ cái gì", k: ["mac|địa chỉ"], need: 1, s: 1 }] }
        ],
        quiz: ["E6", "E7", "K61", "M39"]
      },
      {
        id: "1.7", title: "Ring: ai cầm thẻ thì được nói",
        guess: {
          q: "Một nhóm hay nói chen nhau. Cách nào để chắc chắn không ai cướp lời ai?",
          o: ["Nói to hơn", "Truyền tay một cái micro, ai cầm mới được nói", "Đợi im lặng rồi nói"], a: 1,
          e: "Chỉ có một micro thì không thể có hai người cùng nói. Mạng Ring làm đúng như vậy."
        },
        ideas: [
          { t: "Vòng tròn và một cái thẻ", fig: F.ring(), h: "Các máy nối thành <b>vòng tròn</b>, tín hiệu đi <b>theo một chiều</b>. Có <b>duy nhất một thẻ bài (token)</b> chạy quanh vòng. Trạm nào cầm thẻ mới được phát, và chỉ trong một thời hạn.<br><br>Kiểu này gọi là <b>Token Passing</b>, <b>loại trừ hoàn toàn xung đột</b>." },
          { t: "Mặt nạ: trông là Star, chạy là Ring", h: "Token Ring (chuẩn <b>IEEE 802.5</b> của IBM) dùng <b>hai lược đồ</b> cùng lúc:<br>• <b>Vật lý</b> (dây nối thật): <b>Star</b><br>• <b>Logic</b> (tín hiệu chạy): <b>vòng, chuyển thẻ bài</b><br><br>Nhờ dây nối kiểu Star nên dễ mở rộng, dễ bảo trì." },
          { t: "MAU: cái hộp ở giữa", h: "Các máy cắm vào hộp trung tâm tên <b>MAU</b>. Bên trong hộp mới nối thành vòng. Máy nào hỏng thì hộp nối tắt qua chỗ đó, vòng vẫn kín.<br><br>Ý tưởng chuyển thẻ còn được dùng ở chuẩn <b>FDDI</b> chạy cáp quang." }
        ],
        hook: { big: "Ngoài Sao, trong Vòng", h: "Token Ring: dây hình <b>Star</b>, tín hiệu hình <b>Ring</b>. Số chuẩn 802.<b>5</b>: năm ngón tay cầm một cái thẻ." },
        recall: [
          { q: "Vì sao Token Passing không bao giờ có đụng độ?", a: "Chỉ có một thẻ bài, trạm nào cầm thẻ mới được phát, nên không thể có hai trạm phát cùng lúc.",
            ck: [{ n: "Có bao nhiêu thẻ", k: ["một thẻ|1 thẻ|duy nhất|một token|1 token|chỉ có một|chỉ có 1|một cái thẻ|1 cái thẻ"], need: 1 }, { n: "Ai được phát", k: ["cầm thẻ|có thẻ|giữ thẻ|nhận thẻ|nhận được|cầm token|có token|giữ token|cầm mới|được thẻ"], need: 1 }] },
          { q: "Token Ring có lược đồ vật lý và logic là gì?", a: "Vật lý là Star, logic là vòng chuyển thẻ bài (Token Passing).", sub: [["vật lý", "vật lí"], ["logic"]],
            ck: [{ n: "Lược đồ vật lý", k: ["star|sao"], need: 1, s: 0 }, { n: "Lược đồ logic", k: ["vòng|ring|token|thẻ"], need: 1, s: 1 }] },
          { q: "Chuẩn IEEE của Token Ring là số mấy? MAU là gì?", a: "802.5. MAU là hộp đấu nối trung tâm, bên trong nối các máy thành vòng.",
            ck: [{ n: "Số chuẩn", k: ["802.5"], need: 1 }, { n: "MAU là gì", k: ["trung tâm|đấu nối|hộp|ở giữa|nối tắt"], need: 1 }] }
        ],
        quiz: ["D97", "E8", "K68", "D95"]
      },
      {
        id: "1.8", title: "Nhà hàng và bữa cơm góp",
        guess: {
          q: "Đi nhà hàng khác bữa cơm góp ở chỗ nào?",
          o: ["Nhà hàng có người chuyên phục vụ", "Nhà hàng ngon hơn", "Cơm góp thì không có đồ ăn"], a: 0,
          e: "Có người chuyên phục vụ = Client-Server. Ai cũng góp, ai cũng ăn = Peer to Peer."
        },
        ideas: [
          { t: "Client-Server: đi nhà hàng", fig: F.clientServer(), h: "<b>Máy chủ (server)</b> mở cửa <b>24/7</b>, nhận và xử lý yêu cầu. <b>Máy khách (client)</b> gọi món.<br><br>Ví dụ: web thương mại điện tử, server luôn trực để xử lý xem hàng, đặt hàng." },
          { t: "Peer to Peer: bữa cơm góp", fig: F.peer(), h: "<b>Không có server</b>. Hai máy nói chuyện <b>trực tiếp</b>, ngang hàng, máy nào cũng vừa cho vừa nhận. Không thuộc sở hữu nhà cung cấp nào.<br><br>Ví dụ: chia sẻ tệp <b>BitTorrent</b>." },
          { t: "Chia theo đường truyền", h: "<b>Có dây</b>: cáp mạng.<br><b>Không dây</b>: sóng điện từ, gồm 3 loại:<br>• <b>Wi-Fi</b>: chuẩn IEEE <b>802.11</b><br>• <b>Di động</b>: 3G, 4G, 5G, 6G<br>• <b>Vệ tinh</b>: Starlink, OneWeb…" },
          { t: "Vì sao đi xe mà cuộc gọi không rớt?", h: "Đất được chia thành nhiều <b>ô (cell)</b>, mỗi ô có ít nhất một <b>trạm BTS</b>. Bạn đi sang ô khác thì trạm này <b>chuyền tay</b> bạn cho trạm kia, giống chạy tiếp sức." }
        ],
        hook: { big: "Có người phục vụ hay không?", h: "Có → Client-Server. Không, tự góp với nhau → Peer to Peer (peer = ngang hàng)." },
        recall: [
          { q: "Client-Server và Peer to Peer khác nhau ở điểm cốt lõi nào?", a: "Client-Server có máy chủ thường trực xử lý yêu cầu. Peer to Peer không có server, các máy giao tiếp trực tiếp.", sub: [["client server", "khách chủ", "client", "khách"], ["peer to peer", "p2p", "peer", "ngang hàng"]],
            ck: [{ n: "Client-Server có gì", k: ["có máy chủ|có server|máy chủ|server|phục vụ"], need: 1, s: 0 }, { n: "Peer to Peer thì sao", k: ["không có server|không server|không có máy chủ|không máy chủ|không cần server|không cần máy chủ|không qua server|không thông qua|trực tiếp|ko có server|k có server|ko server"], need: 1, s: 1 }] },
          { q: "Kể 3 loại mạng không dây.", a: "Wi-Fi (802.11), mạng di động (3G–6G), mạng vệ tinh (Starlink…).",
            ck: [{ n: "Đủ 3 loại", k: ["wifi|wi-fi|802.11", "di động|3g|4g|5g|6g", "vệ tinh|starlink"], need: 3 }] },
          { q: "BTS là gì, làm gì khi người dùng di chuyển?", a: "Trạm thu phát sóng. Tín hiệu được chuyển tiếp giữa các BTS để cuộc gọi không bị ngắt.",
            ck: [{ n: "BTS là gì", k: ["trạm thu phát|thu phát sóng|trạm phát sóng|cột sóng|ăng ten|trạm phát|cột phát|trạm"], need: 1 }, { n: "Khi bạn đi sang ô khác", k: ["chuyển tiếp|chuyển vùng|chuyền|chuyển sang|chuyển giao|không ngắt|không rớt|không bị ngắt|không bị rớt|không mất|liên tục|tiếp sức"], need: 1 }] }
        ],
        quiz: [
          { q: "Ứng dụng nào là ví dụ của mô hình Ngang hàng (Peer to Peer)?", o: ["BitTorrent", "Trang web bán hàng", "Gmail", "Cổng thông tin của trường"], m: [0], s: 1, e: "BitTorrent cho các máy chia sẻ tệp trực tiếp với nhau, không cần server giữ tệp." },
          { q: "Phát biểu nào đúng về máy chủ trong mô hình Client-Server?", o: ["Luôn thường trực để nhận và xử lý yêu cầu", "Chỉ bật khi có người dùng", "Không cần có trong mô hình này", "Là máy gửi yêu cầu dịch vụ"], m: [0], s: 1, e: "Máy gửi yêu cầu là client. Server hoạt động 24/7." },
          { q: "Mạng nào dùng sóng điện từ để truyền?", o: ["Wi-Fi", "Mạng 5G", "Starlink", "Mạng dùng cáp UTP"], m: [0, 1, 2] }
        ]
      },
      {
        id: "1.9", title: "Vì sao phải chia tầng?",
        guess: {
          q: "Bạn gửi quà về quê: gói quà, đưa bưu cục, xe chở đi. Bạn có cần biết xe chạy đường nào không?",
          o: ["Có, phải biết hết", "Không, việc của ai người nấy lo"], a: 1,
          e: "Mỗi người lo một khâu, khâu dưới phục vụ khâu trên. Mạng cũng chia tầng y như vậy."
        },
        ideas: [
          { t: "Mỗi tầng một việc", fig: F.layers(), h: "Làm cả mạng một lúc thì quá phức tạp, nên người ta <b>chia thành nhiều tầng (layer)</b>. <b>Tầng dưới phục vụ tầng trên</b>. Tầng nào làm được phần nào thì làm, phần còn lại chuyển xuống dưới." },
          { t: "Trong suốt", h: "Bạn gửi quà cho bà, trong đầu bạn chỉ có “tôi gửi, bà nhận”. Bưu cục, xe tải trở nên <b>trong suốt</b>.<br><br>Các tầng cũng thế: mỗi tầng <b>tưởng như</b> đang nói thẳng với tầng cùng mức ở máy bên kia." },
          { t: "Đường đi ảo và đường đi thật", h: "<b>Ảo</b>: hai tầng <b>đồng mức</b> nói chuyện với nhau, theo <b>giao thức</b> của tầng đó.<br><b>Thật</b>: dữ liệu <b>đi xuống tầng ngay dưới</b>, qua đường truyền, rồi đi ngược lên ở máy bên kia." },
          { t: "Vì sao cần một mô hình chung?", h: "Thời đầu, đồ mạng mỗi hãng một kiểu, thiếu cạnh tranh nên công nghệ bị kìm hãm. Những năm 80, tổ chức <b>ISO</b> đưa ra <b>mô hình OSI</b>. Hãng nào theo chuẩn thì sản phẩm <b>tương thích</b> với hãng khác." }
        ],
        hook: { big: "Nói ngang, đi dọc", h: "Các tầng <b>tưởng như</b> nói ngang với nhau, còn dữ liệu <b>thật sự</b> đi dọc: xuống bên gửi, lên bên nhận." },
        recall: [
          { q: "Chia tầng để làm gì? Tầng dưới có vai trò gì với tầng trên?", a: "Để giảm độ phức tạp khi thiết kế mạng. Tầng dưới cung cấp dịch vụ cho tầng trên.",
            ck: [{ n: "Mục đích chia tầng", k: ["giảm độ phức tạp|bớt phức tạp|đỡ phức tạp|giảm phức tạp|đơn giản|dễ thiết kế|dễ hơn|phức tạp"], need: 1 }, { n: "Tầng dưới với tầng trên", k: ["phục vụ|cung cấp dịch vụ|dịch vụ|hỗ trợ"], need: 1 }] },
          { q: "“Nói ngang, đi dọc” nghĩa là gì?", a: "Tầng đồng mức giao tiếp logic với nhau theo giao thức, còn dữ liệu thật đi xuống tầng ngay dưới rồi qua đường truyền.",
            ck: [{ n: "“Nói ngang”: ai nói với ai", k: ["đồng mức|cùng mức|cùng tầng|ngang hàng|cùng cấp|ngang nhau|tầng tương ứng"], need: 1 }, { n: "“Đi dọc”: dữ liệu thật đi đâu", k: ["xuống|đi dọc xuống|tầng dưới|bên dưới|ngay dưới"], need: 1 }] },
          { q: "Mô hình OSI do ai ban hành, lợi ích lớn nhất là gì?", a: "Tổ chức ISO, những năm 80. Giúp sản phẩm của các hãng khác nhau tương thích với nhau.",
            ck: [{ n: "Tổ chức nào", k: ["iso"], need: 1 }, { n: "Lợi ích cho sản phẩm các hãng", k: ["tương thích|kết nối được|dùng chung được|khớp|làm việc với nhau|hoạt động cùng|dùng được với nhau|chuẩn chung"], need: 1 }] }
        ],
        quiz: ["D73", "D41", "D67", "E9"]
      },
      {
        id: "1.10", title: "7 tầng OSI và 4 tầng TCP/IP",
        guess: {
          q: "Trong 7 tầng OSI, tầng nào nằm dưới cùng?",
          o: ["Ứng dụng, thứ bạn nhìn thấy", "Vật lý, dây cáp và tín hiệu", "Mạng, chỗ tìm đường"], a: 1,
          e: "Dưới cùng là thứ sờ được: dây, sóng, tín hiệu. Càng lên cao càng gần người dùng."
        },
        ideas: [
          { t: "Bảy tầng, từ dưới lên", fig: F.osi(), h: "<b>1 Vật lý</b> → <b>2 Liên kết dữ liệu</b> → <b>3 Mạng</b> → <b>4 Giao vận</b> → <b>5 Phiên</b> → <b>6 Trình diễn</b> → <b>7 Ứng dụng</b>.<br><br>Tầng 1 sờ được, tầng 7 nhìn thấy trên màn hình." },
          { t: "Nhớ việc từng tầng qua món hàng", h: "<b>7 Ứng dụng</b>: bạn viết đơn hàng.<br><b>6 Trình diễn</b>: dịch, nén, mã hóa nội dung.<br><b>5 Phiên</b>: mở và đóng cuộc nói chuyện.<br><b>4 Giao vận</b>: chia kiện, đánh số, giao đúng người (cổng).<br><b>3 Mạng</b>: tìm đường theo địa chỉ IP.<br><b>2 Liên kết dữ liệu</b>: đóng khung, giao chặng gần theo địa chỉ MAC.<br><b>1 Vật lý</b>: con đường, chở tín hiệu.<br><br><small>Phần việc của từng tầng được thêm vào cho dễ nhớ, slide chương 1 mới chỉ nêu tên. Các chương sau sẽ học kỹ.</small>" },
          { t: "TCP/IP: gộp còn 4 tầng", fig: F.osiTcp(), h: "Ra mắt năm <b>1974</b>, do <b>Kahn và Cerf</b>. Gộp như sau:<br>• 7 + 6 + 5 → <b>Ứng dụng</b><br>• 4 → <b>Giao vận</b><br>• 3 → <b>Internet</b><br>• 2 + 1 → <b>Liên kết mạng (Link)</b>" },
          { t: "Môn mình học 5 tầng", h: "Giáo trình lấy cách ở giữa: gộp 3 tầng trên cùng thành <b>Ứng dụng</b>, 4 tầng dưới để nguyên.<br><br><b>Ứng dụng → Giao vận → Mạng → Liên kết dữ liệu → Vật lý</b>. Đây cũng là chương 2, 4, 5, 6, 7 của bạn." }
        ],
        hook: { big: "Vật – Liên – Mạng – Giao – Phiên – Trình – Ứng", h: "Đọc thành câu từ dưới lên: “<b>V</b>ừa <b>L</b>ên <b>M</b>ạng, <b>G</b>ặp <b>P</b>hải <b>T</b>in <b>Ư</b>ng”." },
        recall: [
          { q: "Đọc tên 7 tầng OSI từ dưới lên.", a: "Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình diễn, Ứng dụng.<br><i>Vừa Lên Mạng, Gặp Phải Tin Ưng.</i>", order: 1,
            ck: [{ n: "Đủ 7 tầng, đúng thứ tự từ dưới lên", k: ["vật lý|vật lí|physical", "liên kết dữ liệu|liên kết|data link|datalink", "mạng|network", "giao vận|vận chuyển|transport", "phiên|session", "trình diễn|trình bày|presentation", "ứng dụng|application"], need: 7 }] },
          { q: "TCP/IP có mấy tầng, gộp từ OSI thế nào?", a: "4 tầng: Ứng dụng (7+6+5), Giao vận (4), Internet (3), Liên kết mạng (2+1).",
            ck: [{ n: "Có mấy tầng", k: ["4|bốn"], need: 1 }, { n: "Tên 4 tầng", k: ["ứng dụng|application", "giao vận|transport", "internet", "liên kết|link|network access"], need: 4 }] },
          { q: "Địa chỉ IP thuộc tầng nào? Nén dữ liệu thuộc tầng nào?", a: "Địa chỉ IP: tầng Mạng. Nén dữ liệu: tầng Trình diễn.", sub: [["ip"], ["nén"]],
            ck: [{ n: "Địa chỉ IP ở tầng nào", k: ["mạng|network|tầng 3"], need: 1, s: 0 }, { n: "Nén dữ liệu ở tầng nào", k: ["trình diễn|trình bày|presentation|tầng 6"], need: 1, s: 1 }] }
        ],
        quiz: ["D40", "D74", "D38", "D39", "D43"]
      }
    ]
  });
})();
