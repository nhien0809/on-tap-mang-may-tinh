// Ôn tập cuối chương 1. Chương nào có `review` thì trang chủ của môn tự hiện khối "Ôn tập chương".
// sheet: bảng tóm tắt, mỗi khối là một bài, mỗi dòng là [hỏi, đáp].
// recall: câu tự gõ nối nhiều bài (định dạng như ch1.js), from = các bài cần xem lại nếu quên.
// pools: mỗi dòng [mã bài, các mã câu], mỗi lượt bốc ngẫu nhiên 1 câu ở mỗi dòng. extra: câu viết thêm, dùng mã riêng.
window.LESSONS.find((c) => c.id === 1).review = {
  id: "on1", review: true, title: "Ôn tập chương 1",
  sheet: [
    { from: "1.1", rows: [
      ["Lợi ích gốc của mạng", "Chia sẻ tài nguyên."],
      ["Tài nguyên phần cứng, phần mềm", "Cứng: máy in, scanner, camera, CPU, RAM, ổ đĩa. Mềm: dữ liệu, thông điệp, ứng dụng mạng."],
      ["Word có phải ứng dụng mạng không?", "Không. Rút mạng ra nó vẫn làm được việc chính."]
    ] },
    { from: "1.2", rows: [
      ["Broadcast", "Dùng chung kênh, một trạm gửi thì tất cả nhận. Ví dụ: Bus, Ring, vệ tinh. Tăng đụng độ."],
      ["Point-to-Point", "Chỉ hai máy phát và thu. Ví dụ: qua Switch. Giảm đụng độ."],
      ["Đụng độ (Collision)", "Từ 2 tín hiệu cùng lúc trên một đường truyền, tín hiệu bị hỏng."]
    ] },
    { from: "1.3", rows: [
      ["PAN và LAN", "PAN: một người, trong tầm tay. LAN: văn phòng, toà nhà."],
      ["MAN và WAN", "MAN: đô thị, dưới 100 km. WAN: diện rộng, ghép từ nhiều LAN và MAN."],
      ["Hai loại WAN", "WAN xí nghiệp và WAN công cộng (Internet)."]
    ] },
    { from: "1.4", rows: [
      ["Modem", "Chuyển đổi tín hiệu: quang ↔ điện, analog ↔ digital."],
      ["4 việc của Router", "Định tuyến, cấp địa chỉ IP, tường lửa, đổi địa chỉ (NAT)."],
      ["Access Point và Switch", "Access Point nối bằng sóng Wi-Fi. Switch nối bằng cáp."],
      ["Có dây hay không dây?", "Có dây: nhanh, ổn định, ít nhiễu, khó nghe trộm. Không dây: tiện, gọn."]
    ] },
    { from: "1.5", rows: [
      ["VPN", "Mạng riêng ảo, đi trên Internet công cộng, dữ liệu được mã hóa (ví dụ IPSec)."],
      ["Client to site và site to site", "Client to site: một máy vào mạng LAN. Site to site: LAN nối với LAN."],
      ["Giao thức", "Bộ quy tắc chung để hai bên trao đổi được với nhau."]
    ] },
    { from: "1.6", rows: [
      ["Bus", "Một đường cáp duy nhất. Đứt một chỗ là cả mạng mất kết nối."],
      ["Star", "Nối vào thiết bị trung tâm. Đứt một nhánh chỉ mất một máy, trung tâm hỏng thì cả mạng dừng."],
      ["Hub và Switch", "Hub phát ra tất cả các cổng. Switch nhớ địa chỉ MAC, chỉ phát ra đúng cổng."]
    ] },
    { from: "1.7", rows: [
      ["Token Passing", "Chỉ có một thẻ bài, ai cầm thẻ mới được phát, nên không có đụng độ."],
      ["Lược đồ của Token Ring", "Vật lý: Star. Logic: vòng, chuyển thẻ bài."],
      ["802.5 và MAU", "802.5 là chuẩn Token Ring. MAU là hộp đấu nối ở giữa, bên trong nối thành vòng."]
    ] },
    { from: "1.8", rows: [
      ["Client-Server", "Có máy chủ trực 24/7 để xử lý yêu cầu. Ví dụ: trang web bán hàng."],
      ["Peer to Peer", "Không có server, các máy ngang hàng nói chuyện trực tiếp. Ví dụ: BitTorrent."],
      ["3 loại mạng không dây", "Wi-Fi (802.11), di động (3G tới 6G), vệ tinh (Starlink)."],
      ["BTS", "Trạm thu phát sóng ở mỗi ô. Sang ô khác thì các trạm chuyền tay nên cuộc gọi không rớt."]
    ] },
    { from: "1.9", rows: [
      ["Vì sao chia tầng?", "Để giảm độ phức tạp. Tầng dưới phục vụ tầng trên."],
      ["Đường đi ảo và đường đi thật", "Ảo: hai tầng đồng mức nói với nhau theo giao thức. Thật: xuống từng tầng ở bên gửi, lên từng tầng ở bên nhận."],
      ["Mô hình OSI", "Do ISO đưa ra những năm 80, giúp sản phẩm các hãng tương thích với nhau."]
    ] },
    { from: "1.10", rows: [
      ["7 tầng OSI, từ dưới lên", "Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình diễn, Ứng dụng."],
      ["4 tầng TCP/IP", "Ứng dụng (7+6+5), Giao vận (4), Internet (3), Liên kết mạng (2+1)."],
      ["5 tầng môn mình học", "Ứng dụng, Giao vận, Mạng, Liên kết dữ liệu, Vật lý."]
    ] }
  ],
  recall: [
    { from: ["1.4"], q: "Tín hiệu đi từ cáp quang ngoài đường vào tới điện thoại dùng Wi-Fi. Kể 3 thiết bị nó đi qua, theo đúng thứ tự.", a: "Modem (đổi tín hiệu quang sang điện) → Router (định tuyến) → Access Point (phát sóng Wi-Fi). Ở nhà, các thiết bị này thường gộp trong một cục.", order: 1,
      ck: [{ n: "Đủ 3 thiết bị, đúng thứ tự từ ngoài vào", k: ["modem", "router|bộ định tuyến", "access point|ap|điểm truy cập"], need: 3 }] },
    { from: ["1.3", "1.5"], q: "Công ty có văn phòng ở Hà Nội và Sài Gòn. Mạng bên trong mỗi văn phòng là loại gì? Nối hai văn phòng qua Internet mà vẫn kín thì dùng gì, loại nào?", a: "Mỗi văn phòng là một mạng LAN. Nối bằng VPN, loại site to site.",
      ck: [{ n: "Loại mạng trong mỗi văn phòng", k: ["lan|cục bộ"], need: 1 }, { n: "Cách nối kín qua Internet", k: ["vpn|mạng riêng ảo"], need: 1 }, { n: "Loại nào", k: ["site to site|site 2 site"], need: 1 }] },
    { from: ["1.2", "1.6"], q: "Vì sao thay Hub bằng Switch thì mạng bớt đụng độ? Nói rõ mỗi thiết bị phát gói tin đi đâu.", a: "Hub phát ra tất cả các cổng (kiểu Broadcast). Switch chỉ phát ra đúng cổng có máy nhận (kiểu Point-to-Point).", sub: [["hub"], ["switch"]],
      ck: [{ n: "Hub phát đi đâu", k: ["tất cả|mọi cổng|các cổng|hết|cả nhà|toàn bộ|mọi máy|broadcast"], need: 1, s: 0 }, { n: "Switch phát đi đâu", k: ["đúng cổng|một cổng|1 cổng|cổng có|đúng máy|cần nhận|máy nhận|cổng nhận|đúng người|đúng địa chỉ|cổng cần|point to point|p2p"], need: 1, s: 1 }] },
    { from: ["1.6", "1.7"], q: "Bus và Token Ring đều dùng chung đường truyền. Vì sao Bus hay đụng độ còn Token Ring thì không?", a: "Bus: nhiều máy có thể phát cùng lúc. Token Ring: chỉ có một thẻ bài, máy nào cầm thẻ mới được phát.", sub: [["bus"], ["token ring", "ring"]],
      ck: [{ n: "Bus: các máy phát thế nào", k: ["cùng lúc|đồng thời|cùng phát|cùng gửi|cùng truyền|nhiều máy|tranh|cướp|lúc nào cũng"], need: 1, s: 0 }, { n: "Token Ring: ai được phát", k: ["thẻ|token|lần lượt|từng máy"], need: 1, s: 1 }] },
    { from: ["1.7", "1.8"], q: "802.11 và 802.5 là chuẩn của mạng nào?", a: "802.11 là Wi-Fi. 802.5 là Token Ring.", sub: [["802.11"], ["802.5"]],
      ck: [{ n: "802.11", k: ["wifi|wi-fi|không dây"], need: 1, s: 0 }, { n: "802.5", k: ["token|ring|vòng"], need: 1, s: 1 }] },
    { from: ["1.8"], q: "Mua hàng trên một trang web và tải phim bằng BitTorrent: mỗi việc theo mô hình nào?", a: "Mua hàng trên web: Client-Server. BitTorrent: Peer to Peer.", sub: [["web", "mua hàng", "bán hàng"], ["bittorrent", "torrent", "tải phim"]],
      ck: [{ n: "Trang web bán hàng", k: ["client|server|khách chủ|máy chủ"], need: 1, s: 0 }, { n: "BitTorrent", k: ["peer|p2p|ngang hàng"], need: 1, s: 1 }] },
    { from: ["1.9"], q: "Bạn gửi một tin nhắn. Dữ liệu thật đi qua các tầng theo chiều nào ở bên gửi và ở bên nhận?", a: "Bên gửi: đi từ tầng trên xuống tầng dưới. Bên nhận: đi từ tầng dưới lên tầng trên.", sub: [["bên gửi", "máy gửi", "người gửi", "gửi"], ["bên nhận", "máy nhận", "người nhận", "nhận"]],
      ck: [{ n: "Bên gửi", k: ["xuống"], need: 1, s: 0 }, { n: "Bên nhận", k: ["lên"], need: 1, s: 1 }] },
    { from: ["1.10"], q: "Lần này đọc ngược: 7 tầng OSI từ trên xuống.", a: "Ứng dụng, Trình diễn, Phiên, Giao vận, Mạng, Liên kết dữ liệu, Vật lý.", order: 1,
      ck: [{ n: "Đủ 7 tầng, đúng thứ tự từ trên xuống", k: ["ứng dụng|application", "trình diễn|trình bày|presentation", "phiên|session", "giao vận|vận chuyển|transport", "mạng|network", "liên kết dữ liệu|liên kết|data link|datalink", "vật lý|vật lí|physical"], need: 7 }] }
  ],
  pools: [
    ["1.1", ["D36", "D19", "D2", "E14", "E37", "M12"]],
    ["1.2", ["E2", "D106", "E50", "E1", "E5"]],
    ["1.3", ["D14", "D13", "D11", "D12", "D9", "M22"]],
    ["1.4", ["O41", "O42", "O43", "O44"]],
    ["1.5", ["D24", "E3", "M35", "M20", "D75"]],
    ["1.6", ["D96", "D130", "D179", "E6"]],
    ["1.6", ["E7", "K61", "M39"]],
    ["1.7", ["D122", "D97", "E8", "K68", "D95"]],
    ["1.8", ["O81", "O82", "O83", "O84"]],
    ["1.9", ["D70", "D71", "D73", "D41", "D67", "E9"]],
    ["1.10", ["D53", "D48", "D85", "D44"]],
    ["1.10", ["D40", "D74", "D38", "D39", "D43"]]
  ],
  extra: [
    { id: "O41", q: "Laptop trong nhà nhận được địa chỉ IP là nhờ thiết bị nào cấp?", o: ["Router", "Modem", "Access Point", "Switch"], m: [0], s: 1, e: "Cấp địa chỉ IP là một trong 4 việc của Router." },
    { id: "O42", q: "Muốn có thêm cổng để cắm dây mạng cho 5 máy tính để bàn thì cần thiết bị nào?", o: ["Switch", "Modem", "Access Point", "Tường lửa"], m: [0], s: 1, e: "Switch chia cổng LAN, nối các máy bằng cáp." },
    { id: "O43", q: "Nhiều máy trong nhà cùng ra Internet nhờ Router chuyển đổi địa chỉ. Chức năng này tên là gì?", o: ["NAT", "IPSec", "MAU", "BTS"], m: [0], s: 1, e: "NAT là chuyển đổi địa chỉ mạng. IPSec dùng cho VPN, MAU của Token Ring, BTS của mạng di động." },
    { id: "O44", q: "Phòng cần đường truyền ổn định, ít nhiễu và khó bị nghe trộm. Nên chọn cách nối nào?", o: ["Cắm cáp mạng", "Wi-Fi", "Bluetooth", "Mạng di động"], m: [0], s: 1, e: "Mạng có dây nhanh, ổn định và kín hơn. Mạng không dây được cái tiện." },
    { id: "O81", q: "Đặc điểm nào là của mô hình Peer to Peer?", o: ["Các máy giao tiếp trực tiếp, không cần server", "Có máy chủ hoạt động 24/7", "Mọi yêu cầu đều gửi về một máy chủ", "Máy khách không bao giờ gửi dữ liệu"], m: [0], s: 1, e: "Peer là ngang hàng: máy nào cũng vừa cho vừa nhận." },
    { id: "O82", q: "Đang đi xe mà cuộc gọi không bị ngắt là nhờ đâu?", o: ["Tín hiệu được chuyển tiếp giữa các trạm BTS", "Điện thoại tự chuyển sang Wi-Fi", "Điện thoại nối thẳng với máy người nghe", "Một trạm BTS phủ sóng cả nước"], m: [0], s: 1, e: "Mỗi ô có trạm BTS riêng. Sang ô khác thì trạm này chuyền cho trạm kia." },
    { id: "O83", q: "Chuẩn IEEE 802.11 là của loại mạng nào?", o: ["Wi-Fi", "Token Ring", "Mạng di động 5G", "Mạng vệ tinh"], m: [0], s: 1, e: "802.11 là Wi-Fi. Token Ring là 802.5." },
    { id: "O84", q: "Trong mô hình Client-Server, máy khách (client) làm gì?", o: ["Gửi yêu cầu tới máy chủ", "Trực 24/7 để xử lý yêu cầu", "Chuyển thẻ bài cho máy kế tiếp", "Cấp địa chỉ MAC cho máy khác"], m: [0], s: 1, e: "Client gọi món, server phục vụ." }
  ]
};
