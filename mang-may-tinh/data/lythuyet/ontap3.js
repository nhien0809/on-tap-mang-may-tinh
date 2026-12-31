// Ôn tập cuối chương 3. Định dạng xem ontap1.js và ontap2.js.
(function () {
  const { R, Q } = window.LK, S = (from, ...rows) => ({ from, rows });
  window.LESSONS.find((c) => c.id === 3).review = {
    id: "on3", review: true, title: "Ôn tập chương 3",
    sheet: [
      S("3.1", ["LAN tự cấp tự túc dở ở đâu?", "Không tương thích, chi phí cao, lãng phí, chất lượng thấp."], ["Cloud Computing", "Cho thuê tài nguyên ảo dưới dạng dịch vụ, đặt ở các Data Center."], ["Tiền thân của Cloud", "Điện toán lưới (Grid Computing), ví dụ SETI@home."]),
      S("3.2", ["5 đặc điểm theo NIST", "Tự phục vụ, truy cập mọi nơi, gộp tài nguyên, co giãn nhanh, đo đếm."], ["Khách có biết máy chủ nằm đâu không?", "Không, nhưng có thể yêu cầu vùng địa lý."]),
      S("3.3", ["SaaS", "Thuê phần mềm, mở ra là dùng. Google Docs, MISA."], ["PaaS", "Thuê nền tảng để lập trình. Google App Engine, Azure."], ["IaaS", "Thuê hạ tầng: máy chủ ảo, lưu trữ, mạng. Không đụng được phần vật lý."]),
      S("3.4", ["Private và Public", "Private: một cơ quan dùng riêng, bảo mật, có thể thuê ngoài. Public: ai cũng dùng được."], ["Community và Hybrid", "Community: một nhóm xác định. Hybrid: ghép hai hay ba loại."]),
      S("3.5", ["Ảo hóa", "Chia một máy thật thành nhiều máy ảo, hoặc gộp nhiều máy rồi chia lại."], ["Hypervisor", "Phần mềm chia tài nguyên cho các máy ảo."], ["Type 1 và Type 2", "Type 1 chạy thẳng trên phần cứng. Type 2 chạy trên hệ điều hành."]),
      S("3.6", ["IoT cần gì?", "Cảm biến, kết nối Internet, tự hoạt động."], ["Xe tự hành cấp 3 và cấp 4", "Cấp 3: bí thì gọi người lái. Cấp 4: tự lái trong khu vực giới hạn, lỗi thì tự dừng."], ["RPL", "Giao thức định tuyến gọn nhẹ cho mạng cảm biến ít pin (LLN)."]),
      S("3.7", ["SDN", "Tách phần điều khiển khỏi thiết bị, gom về một controller."], ["Edge Computing", "Xử lý gần nơi sinh ra dữ liệu: đỡ nghẽn, an toàn hơn."], ["Fog Computing", "Edge phối hợp với Cloud. Edge không thay thế Cloud."])
    ],
    recall: [
      R("Trường bạn đang tự nuôi máy chủ. Nêu 2 lý do để chuyển sang Cloud.", "Đỡ chi phí mua và nuôi máy, không lãng phí vì dùng tới đâu trả tới đó, tương thích và chất lượng tốt hơn.", [["Ít nhất 2 lý do", ["chi phí|rẻ|tiền|tốn|tiết kiệm", "lãng phí|dùng bao nhiêu|dùng tới đâu|trả bấy nhiêu", "tương thích|đồng bộ", "chất lượng|chuyên nghiệp|ổn định", "bảo trì|nâng cấp", "mọi nơi|ở đâu cũng|co giãn"], 2]], { from: ["3.1"] }),
      R("Mùa thi web trường cần gấp 5 lần máy chủ, hết mùa thi thì trả bớt. Đó là đặc điểm nào của Cloud?", "Co giãn nhanh (Rapid elasticity).", [["Tên đặc điểm", ["co giãn|elasticity|đàn hồi"]]], { from: ["3.2"] }),
      R("Người dùng cuối, lập trình viên, quản trị mạng: mỗi người hợp với SaaS, PaaS hay IaaS?", "Người dùng cuối: SaaS. Lập trình viên: PaaS. Quản trị mạng: IaaS.", [["Người dùng cuối", ["saas"], 1, 0], ["Lập trình viên", ["paas"], 1, 1], ["Quản trị mạng", ["iaas"], 1, 2]], { from: ["3.3"], sub: [["người dùng cuối", "người dùng"], ["lập trình viên", "lập trình"], ["quản trị mạng", "quản trị"]] }),
      R("Bệnh viện để hồ sơ bệnh nhân ở cloud riêng, trang web giới thiệu ở cloud công cộng. Mỗi phần là loại cloud nào, cả hệ thống gọi là gì?", "Hồ sơ: Private. Trang web: Public. Cả hệ thống: Hybrid.", [["Cloud riêng", ["private"]], ["Cloud công cộng", ["public"]], ["Cả hệ thống", ["hybrid|lai"]]], { from: ["3.4"] }),
      R("Ảo hóa giúp gì cho Cloud, và phần mềm nào đứng ra chia tài nguyên?", "Gộp tài nguyên vật lý rồi chia thành các máy ảo cho khách thuê. Phần mềm chia là Hypervisor.", [["Việc của ảo hóa", ["chia|gộp|gom|máy ảo"]], ["Phần mềm", ["hypervisor|vmware|hyper v"]]], { from: ["3.2", "3.5"] }),
      R("Camera nhận diện khuôn mặt xử lý hình ngay tại chỗ, chỉ gửi kết quả lên mây. Cách này tên gì, được lợi gì?", "Edge Computing (điện toán biên). Đỡ nghẽn đường truyền và an toàn dữ liệu hơn.", [["Tên", ["edge|biên"]], ["Lợi ích (ít nhất 1)", ["nghẽn|băng thông|đường truyền|tắc|nhanh", "an toàn|bảo mật|lộ"], 1]], { from: ["3.7"] }),
      R("SDN và RPL đều liên quan tới định tuyến. Mỗi cái dành cho việc gì?", "SDN: gom việc điều khiển mạng về một controller. RPL: định tuyến cho mạng cảm biến ít năng lượng.", [["SDN", ["controller|bộ điều khiển|tập trung|gom|một chỗ|trung tâm"], 1, 0], ["RPL", ["cảm biến|iot|lln|năng lượng|pin"], 1, 1]], { from: ["3.6", "3.7"], sub: [["sdn"], ["rpl"]] })
    ],
    twice: ["3.2", "3.3", "3.5", "3.6", "3.7"],
    more: { "3.5": ["E25", "M38"] },
    extra: [
      { from: "3.2", ...Q("Hóa đơn Cloud ghi rõ bạn đã dùng bao nhiêu, như đồng hồ điện. Đó là đặc điểm nào?", ["Measured service (đo đếm)", "Rapid elasticity (co giãn)", "Resource pooling (gộp tài nguyên)", "Broad network access (truy cập mọi nơi)"], "Measure = đo."), id: "O321" },
      { from: "3.3", ...Q("Với dịch vụ nào thì khách tự cài hệ điều hành trên máy chủ ảo?", ["IaaS", "SaaS", "PaaS", "Cả ba loại"], "IaaS cho thuê hạ tầng, phần từ hệ điều hành trở lên do khách lo."), id: "O331" },
      { from: "3.4", ...Q("Mệnh đề nào đúng về Private cloud?", ["Phục vụ riêng một cơ quan nhưng hạ tầng có thể thuê của nhà cung cấp", "Bắt buộc phải đặt trong trụ sở cơ quan", "Ai đăng ký cũng dùng được", "Luôn ghép từ hai loại cloud"], "Private nói về ai được dùng, không nói về chỗ đặt máy."), id: "O341" },
      { from: "3.6", ...Q("Vì sao mạng cảm biến IoT cần giao thức riêng như RPL?", ["Thiết bị ít pin, bộ nhớ nhỏ, đường truyền chập chờn", "Thiết bị quá mạnh nên cần giao thức nặng", "Vì cảm biến không cần định tuyến", "Vì cảm biến chỉ nối bằng cáp quang"], "RPL gọn nhẹ, ít tốn bộ nhớ và năng lượng."), id: "O361" },
      { from: "3.7", ...Q("Fog Computing là gì?", ["Sự phối hợp giữa Edge Computing và Cloud Computing", "Tên cũ của Cloud Computing", "Một loại Hypervisor", "Mạng không cần Data Center"], "Sương mù nằm giữa mặt đất và mây."), id: "O371" }
    ]
  };
})();
