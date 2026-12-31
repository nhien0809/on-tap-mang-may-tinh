// Ôn tập cuối chương 5. Định dạng xem ontap1.js và ontap2.js.
(function () {
  const { R } = window.LK, S = (from, ...rows) => ({ from, rows });
  window.LESSONS.find((c) => c.id === 5).review = {
    id: "on5", review: true, title: "Ôn tập chương 5",
    sheet: [
      S("5.1", ["Store and Forward", "Router cất tạm, kiểm checksum, tìm đường, chuyển tới router kế."], ["IP hướng kết nối hay không?", "Phi kết nối, mỗi gói tự đi. Độ tin cậy do tầng Giao vận lo."]),
      S("5.2", ["Tiêu chí chọn đường", "Cước phí, thời gian, độ an toàn, số hop."], ["tracert", "Gửi gói với TTL tăng dần 1, 2, 3... để lộ từng router."], ["ICMP", "Tầng Mạng. Báo lỗi, kiểm tra kết nối. ping và tracert dùng nó."]),
      S("5.3", ["Link State", "Biết cả bản đồ, đổi là báo ngay. Dijkstra, OSPF."], ["Distance Vector", "Chỉ hỏi hàng xóm, báo theo định kỳ, hội tụ chậm. RIP tối đa 15 hop."], ["Dijkstra", "Mỗi lượt chốt đỉnh gần nhất. Trọng số không âm."]),
      S("5.4", ["Loop", "Bệnh của Distance Vector, vì tin sự cố tới muộn."], ["Split Horizon", "Không gửi tin ngược lại cổng vừa nhận tin đó."], ["BGP", "Định tuyến giữa các AS, chọn đường theo chính sách, chạy trên TCP."]),
      S("5.5", ["Leaky Bucket", "Vào thất thường, ra đều một tốc độ."], ["Token Bucket", "Có token mới được gửi. Rảnh thì token tích lại nên gửi dồn được."], ["Bottleneck", "Một chỗ yếu kéo cả hệ thống chậm theo."]),
      S("5.6", ["TTL", "Mỗi router trừ 1, về 0 thì hủy gói để khỏi chạy vòng mãi."], ["Trường Protocol", "Giao thức tầng trên: ICMP 1, TCP 6, UDP 17."], ["Header IPv4", "Từ 20 tới 60 byte. Checksum chỉ kiểm phần header."]),
      S("5.7", ["Ráp các mảnh nhờ", "Identification (cùng số), Offset (vị trí), cờ MF (1 còn, 0 hết)."], ["4000 byte qua đường 1500", "3 mảnh: 1500, 1500, 1040. Mỗi mảnh chở tối đa 1480 byte dữ liệu."]),
      S("5.8", ["Octet đầu của các lớp", "A 0–127, B 128–191, C 192–223, D 224–239 (multicast), E 240–255."], ["Số máy mỗi mạng", "A: 2²⁴ − 2. B: 65534. C: 254."], ["Ai cấp địa chỉ?", "IANA, APNIC, VNNIC, ISP, rồi tới người dùng."]),
      S("5.9", ["Địa chỉ mạng và quảng bá", "Host ID toàn bit 0 là địa chỉ mạng, toàn bit 1 là quảng bá."], ["127.0.0.1", "Loopback, gói không ra khỏi máy."], ["Unicast, Broadcast, Multicast", "Một máy, cả mạng con, một nhóm."]),
      S("5.10", ["Mask mặc định", "A /8, B /16, C /24."], ["Tìm địa chỉ mạng", "IP AND mask: chỗ 255 giữ nguyên, chỗ 0 thành 0."], ["Cùng mạng, khác mạng", "Cùng: ARP tìm MAC rồi gửi thẳng. Khác: gửi default gateway (router)."]),
      S("5.11", ["NAT", "Đổi địa chỉ riêng và public, vì thiếu IPv4. Lợi thêm: giấu mạng nội bộ."], ["Tĩnh, động, overload", "Tĩnh: một-một cố định. Động: mượn rồi trả. Overload: cả mạng chung một vài địa chỉ."]),
      S("5.12", ["IPv6 dài bao nhiêu?", "128 bit: 64 bit Network Prefix, 64 bit Interface ID."], ["Viết tắt", "Bỏ số 0 đứng đầu cụm, một dãy cụm 0 thay bằng :: và chỉ một lần."], ["Kiểu gửi", "Unicast, Multicast, Anycast (gần nhất). Không còn Broadcast."]),
      S("5.13", ["Header IPv6", "Cố định 40 byte, bỏ checksum và phân mảnh ở router."], ["Trường mới và trường đổi tên", "Mới: Flow Label. TTL thành Hop Limit, Protocol thành Next Header."]),
      S("5.14", ["Bộ nhớ của router", "ROM khởi động, RAM bảng định tuyến, NVRAM cấu hình, FLASH hệ điều hành."], ["Core và Edge router", "Core: xương sống bên trong. Edge: cửa ra Internet."], ["Thiết bị theo tầng", "Router: Mạng. Switch, Bridge: Liên kết dữ liệu. Hub, Repeater: Vật lý."])
    ],
    recall: [
      R("Một gói tin tới router. Router làm gì với TTL, và khi nào thì hủy gói?", "Giảm TTL đi 1. TTL bằng 0 thì hủy gói.", [["Làm gì với TTL", ["giảm|trừ|bớt"]], ["Khi nào hủy", ["0|không"]]], { from: ["5.1", "5.6"] }),
      R("tracert và ping: mỗi lệnh cho biết điều gì? Cả hai nhờ giao thức nào?", "ping cho biết có kết nối không và độ trễ. tracert cho biết các router dọc đường. Cả hai dùng ICMP.", [["ping", ["kết nối|độ trễ|có đó không|mất gói|tới được|thông"]], ["tracert", ["router|dọc đường|hop|đường đi|đi qua"]], ["Giao thức", ["icmp"]]], { from: ["5.2", "5.9"] }),
      R("Vì sao OSPF ít bị Loop hơn RIP?", "OSPF là Link State, có thay đổi là báo ngay. RIP là Distance Vector, báo theo định kỳ nên tin tới muộn.", [["OSPF", ["link state|ngay|bản đồ|toàn mạng|lập tức"], 1, 0], ["RIP", ["distance vector|định kỳ|chu kỳ|muộn|chậm|hàng xóm"], 1, 1]], { from: ["5.3", "5.4"], sub: [["ospf"], ["rip"]] }),
      R("Địa chỉ 150.10.20.30 thuộc lớp nào? Mask mặc định và địa chỉ mạng là gì?", "Lớp B, mask 255.255.0.0, địa chỉ mạng 150.10.0.0.", [["Lớp", ["lớp b|b"]], ["Mask", ["255.255.0.0|16"]], ["Địa chỉ mạng", ["150.10.0.0"]]], { from: ["5.8", "5.10"] }),
      R("Mạng 192.168.5.0/24: địa chỉ quảng bá là gì, cấp được cho bao nhiêu máy?", "Quảng bá 192.168.5.255, cấp được 254 máy.", [["Địa chỉ quảng bá", ["192.168.5.255|255"]], ["Số máy", ["254"]]], { from: ["5.8", "5.9"] }),
      R("Máy 192.168.1.5 gửi cho 192.168.1.9 và cho 8.8.8.8 (mask 255.255.255.0). Mỗi trường hợp gửi qua đâu?", "192.168.1.9 cùng mạng: dùng ARP tìm MAC rồi gửi thẳng. 8.8.8.8 khác mạng: gửi tới default gateway (router).", [["Tới 192.168.1.9", ["arp|thẳng|trực tiếp|switch|mac|cùng mạng"], 1, 0], ["Tới 8.8.8.8", ["gateway|router|khác mạng"], 1, 1]], { from: ["5.10"], sub: [["192.168.1.9", "cùng mạng"], ["8.8.8.8", "khác mạng"]] }),
      R("Thiếu địa chỉ IPv4 thì có hai cách chữa, một cách chữa tạm và một cách lâu dài. Đó là gì?", "Chữa tạm: NAT, nhiều máy chung một địa chỉ public. Lâu dài: IPv6 dài 128 bit.", [["Cách tạm", ["nat"]], ["Cách lâu dài", ["ipv6|ip v6|ip6"]]], { from: ["5.11", "5.12"] }),
      R("Nêu 2 lý do router xử lý IPv6 nhanh hơn IPv4.", "Header dài cố định 40 byte, bỏ checksum, router không phải phân mảnh.", [["Ít nhất 2 lý do", ["cố định|40", "checksum", "phân mảnh|chia mảnh", "ít trường|bỏ bớt|gọn"], 2]], { from: ["5.13"] })
    ],
    more: { "5.8": ["D305", "D304", "D307", "B35", "K32", "D302"], "5.10": ["D347", "D348", "D349", "D283", "D317"], "5.2": ["D297"], "5.14": ["D158", "A66"] }
  };
})();
