// Bài học lý thuyết chương 3, bám theo slide "Những xu hướng công nghệ tiên tiến".
window.LESSONS = window.LESSONS || [];
(function () {
  const F = window.FIG, { R, Q } = window.LK;
  window.LESSONS.push({
    id: 3, title: "Xu hướng công nghệ mới",
    story: "Thay vì ai cũng tự nuôi máy chủ, người ta thuê chung. Rồi đồ vật cũng lên mạng, dữ liệu nhiều quá nên phải xử lý bớt ngay tại chỗ.",
    lessons: [
      { id: "3.1", title: "Cloud: tự trồng lúa hay mua gạo",
        guess: { q: "Muốn ăn cơm, cách nào rẻ và nhanh nhất?", o: ["Tự trồng lúa", "Mua gạo ở chợ"], a: 1, e: "Cơ quan tự dựng máy chủ là tự trồng lúa. Thuê Cloud là mua gạo." },
        ideas: [
          { t: "Ngày trước: nhà nào cũng tự trồng", h: "Mô hình <b>LAN tự cấp tự túc</b>: cơ quan tự lo email, lưu trữ, web, phần mềm nghiệp vụ. Phải có <b>máy chủ mạnh</b> và <b>phần mềm chuyên môn</b>.<br><br>Nhược điểm: mỗi nơi một kiểu nên <b>không tương thích</b>, <b>chi phí cao</b>, <b>lãng phí</b>, <b>chất lượng thấp</b>." },
          { t: "Bây giờ: thuê", fig: F.cols("So sánh tự cấp và Cloud", [["Tự cấp", ["mua máy, nuôi người", "mỗi nơi một kiểu", "dùng không hết"]], ["Cloud", ["dùng tới đâu trả tới đó", "tương thích, đồng bộ", "chuyên nghiệp, rẻ hơn"]]]), h: "Nhà cung cấp gom tài nguyên khổng lồ vào các <b>Data Center</b> rồi <b>cho thuê tài nguyên ảo</b>. Tập trung một chỗ nên dễ bảo trì và đồng bộ." },
          { t: "Ông tổ của Cloud", h: "Cloud <b>thừa kế từ Điện toán lưới (Grid Computing)</b>. Ví dụ <b>SETI@home</b>: hàng loạt người tự nguyện cho mượn PC, gộp lại thành một máy tính ảo khổng lồ." },
          { t: "Bạn đang dùng Cloud mỗi ngày", h: "Lưu trữ: Google Drive, OneDrive, Dropbox. Email: Gmail, iCloud. Họp và làm việc: Zoom, Google Meet, Microsoft 365. Nghiệp vụ: MISA. Máy chủ, web hosting: Viettel IDC, CMC, FPT." }
        ],
        hook: { big: "Cloud = thuê thay vì tự nuôi", h: "Tự nuôi máy chủ giống tự mua máy phát điện: được, nhưng tốn." },
        recall: [
          R("Kể 3 nhược điểm của mạng LAN tự cấp tự túc.", "Không tương thích giữa các cơ quan, chi phí cao, lãng phí tài nguyên, chất lượng dịch vụ thấp.", [["Ít nhất 3 nhược điểm", ["tương thích|mỗi nơi một kiểu|không đồng bộ", "chi phí|tốn|đắt", "lãng phí", "chất lượng"], 3]]),
          R("Cloud Computing cung cấp cái gì, đặt ở đâu?", "Cho thuê tài nguyên tính toán ảo dưới dạng dịch vụ, đặt tập trung ở các Data Center.", [["Cung cấp cái gì", ["tài nguyên|dịch vụ|cho thuê|máy chủ|phần mềm|lưu trữ"]], ["Đặt ở đâu", ["data center|trung tâm dữ liệu|datacenter|tập trung"]]]),
          R("Cloud thừa kế từ mô hình nào? Ví dụ?", "Điện toán lưới (Grid Computing), ví dụ SETI@home.", [["Mô hình cũ", ["lưới|grid"]]])
        ],
        quiz: ["E35", "E36", "M33", "E39"] },

      { id: "3.2", title: "5 đặc điểm của Cloud: tiệm buffet",
        guess: { q: "Vào tiệm buffet, điều gì KHÔNG xảy ra?", o: ["Tự lấy món mình thích", "Phải biết bếp nằm ở đâu", "Ăn nhiều ăn ít tùy bụng"], a: 1, e: "Khách Cloud cũng vậy: không biết và không cần biết máy chủ nằm đâu." },
        ideas: [
          { t: "Hai điểm đầu: tự lấy, ở đâu cũng lấy", h: "Viện <b>NIST</b> (Mỹ) đưa ra <b>5 đặc điểm</b>.<br><br>1. <b>Tự phục vụ theo nhu cầu</b>: tự chọn, không cần gọi nhân viên.<br>2. <b>Truy cập mọi nơi</b> (Broad network access): chỉ cần Internet và trình duyệt, máy yếu cũng được." },
          { t: "Điểm 3: một cái bếp chung", h: "<b>Gộp tài nguyên</b> (Resource pooling): gom hết vào một kho bằng <b>Ảo hóa</b> rồi chia động cho khách. Khách <b>không biết tài nguyên nằm ở đâu</b>, nhưng có thể yêu cầu <b>vùng địa lý</b>." },
          { t: "Hai điểm cuối: co giãn, đồng hồ đo", h: "4. <b>Co giãn nhanh</b> (Rapid elasticity): tăng giảm ngay theo ý khách, đỡ phí tiền thuê.<br>5. <b>Đo đếm, điều tiết</b> (Measured service): tự theo dõi, tối ưu và ghi lại để báo cáo, như đồng hồ điện." }
        ],
        hook: { big: "Tự lấy – Mọi nơi – Gộp – Co giãn – Đo", h: "Buffet: tự lấy món, quán ở đâu cũng có, một bếp chung, ăn nhiều ít tùy bụng, cuối bữa tính tiền." },
        recall: [
          R("Kể 5 đặc điểm của Cloud theo NIST.", "Tự phục vụ theo nhu cầu, truy cập mọi nơi, gộp tài nguyên, co giãn nhanh, đo đếm và điều tiết dịch vụ.", [["Ít nhất 4 trong 5", ["tự phục vụ|tự chọn|tự lấy|theo nhu cầu|self", "mọi nơi|bất kỳ đâu|ở đâu|broad|truy cập", "gộp|tổng hợp|pooling|gom", "co giãn|elasticity|đàn hồi", "đo|điều tiết|measured"], 4]]),
          R("Khách có biết tài nguyên của mình nằm ở máy nào không? Được yêu cầu gì?", "Không biết và không cần quan tâm vị trí vật lý, nhưng có thể yêu cầu nằm ở vùng địa lý nào.", [["Có biết không", ["không"]], ["Được yêu cầu gì", ["vùng|địa lý|khu vực"]]])
        ],
        quiz: ["E38", Q("Khả năng tăng giảm tài nguyên ngay lập tức theo ý khách là đặc điểm nào?", ["Rapid elasticity (co giãn)", "Resource pooling (gộp tài nguyên)", "Broad network access (truy cập mọi nơi)", "Measured service (đo đếm)"], "Elastic là chun, co giãn được."), Q("Khách hàng Cloud có thể làm gì về vị trí của tài nguyên?", ["Yêu cầu nằm ở một vùng địa lý nhất định", "Chọn đúng máy chủ vật lý", "Bắt buộc phải tới tận nơi", "Biết chính xác số tủ rack"], "Vị trí vật lý cụ thể thì khách không biết và cũng không quan tâm.")] },

      { id: "3.3", title: "SaaS, PaaS, IaaS: ba cách ăn pizza",
        guess: { q: "Dùng Google Docs thì bạn phải tự lo gì về máy chủ?", o: ["Cài hệ điều hành", "Không gì cả, mở ra là dùng", "Mua ổ cứng"], a: 1, e: "Đó là SaaS: thuê phần mềm dọn sẵn." },
        ideas: [
          { t: "Ba mức dọn sẵn", fig: F.cols("Ba mô hình dịch vụ", [["SaaS", ["ra tiệm ăn", "sẵn phần mềm", "Google Docs"]], ["PaaS", ["thuê bếp đủ đồ", "có nền lập trình", "App Engine"]], ["IaaS", ["thuê mặt bằng", "có máy chủ ảo", "Viettel, FPT"]]]), h: "Càng về phải càng phải tự làm nhiều, và càng được tự quyết nhiều." },
          { t: "SaaS: phần mềm", h: "<b>Software as a Service</b>: dùng qua trình duyệt, <b>không cài, không nâng cấp</b>, thiết bị nào cũng được. Người dùng không phải quản lý hạ tầng. Dành cho <b>người dùng cuối</b>.<br><br>Ví dụ: MISA, Google Docs, VNPT-Elearning." },
          { t: "PaaS: nền tảng", h: "<b>Platform as a Service</b>: chỗ để <b>phát triển, kiểm thử, chạy ứng dụng</b>, khỏi cài IDE hay máy ảo. Dành cho <b>lập trình viên</b>.<br><br>Ví dụ: Google App Engine, Salesforce, Microsoft Azure." },
          { t: "IaaS: hạ tầng", h: "<b>Infrastructure as a Service</b>: thuê <b>máy chủ ảo, thiết bị mạng, lưu trữ, đường truyền</b>. Bạn toàn quyền với hệ điều hành và phần mềm trên máy ảo, nhưng <b>không đụng được hạ tầng vật lý bên dưới</b>. Dành cho <b>quản trị mạng</b>." }
        ],
        hook: { big: "S – P – I: dùng – xây – quản", h: "<b>S</b>aaS để dùng, <b>P</b>aaS để lập trình, <b>I</b>aaS để quản máy chủ ảo." },
        recall: [
          R("SaaS, PaaS, IaaS cho thuê cái gì?", "SaaS: phần mềm. PaaS: nền tảng phát triển ứng dụng. IaaS: hạ tầng như máy chủ ảo, lưu trữ, mạng.", [["SaaS", ["phần mềm|ứng dụng|software"], 1, 0], ["PaaS", ["nền tảng|platform|lập trình|phát triển"], 1, 1], ["IaaS", ["hạ tầng|máy chủ|máy ảo|infrastructure|lưu trữ"], 1, 2]], { sub: [["saas"], ["paas"], ["iaas"]] }),
          R("Google Docs, Google App Engine, máy chủ ảo của Viettel thuộc loại nào?", "Google Docs: SaaS. App Engine: PaaS. Máy chủ ảo: IaaS.", [["Đủ 3 loại, theo thứ tự", ["saas", "paas", "iaas"], 3]], { order: 1 }),
          R("Thuê IaaS thì được toàn quyền phần nào, không đụng được phần nào?", "Toàn quyền hệ điều hành, phần mềm trên máy ảo. Không kiểm soát được hạ tầng cloud vật lý bên dưới.", [["Được quyền", ["hệ điều hành|phần mềm|máy ảo|tài nguyên được cấp"]], ["Không được", ["hạ tầng|vật lý|phần cứng|bên dưới"]]])
        ],
        quiz: ["M23", Q("Lập trình viên cần môi trường viết và chạy thử ứng dụng mà không cài gì thì thuê gì?", ["PaaS", "SaaS", "IaaS", "VPN"], "P là Platform, nền tảng để xây ứng dụng."), Q("Phần mềm kế toán MISA dùng qua trình duyệt thuộc loại nào?", ["SaaS", "PaaS", "IaaS", "Private cloud"], "Mở ra là dùng, không phải cài.")] },

      { id: "3.4", title: "Bốn kiểu đám mây: xe riêng, xe chung",
        guess: { q: "Ngân hàng cần bảo mật cao nên chọn cloud nào?", o: ["Public", "Private"], a: 1, e: "Private cloud chỉ phục vụ riêng một cơ quan, như xe riêng." },
        ideas: [
          { t: "Chia theo ai được lên xe", fig: F.cols("Bốn loại cloud", [["Private", ["xe riêng", "1 cơ quan"]], ["Community", ["xe đưa đón", "1 cộng đồng"]], ["Public", ["xe buýt", "ai cũng lên"]]], "Hybrid = ghép 2 hoặc 3 loại trên"), h: "NIST phân loại cloud theo <b>đối tượng sử dụng</b>." },
          { t: "Private và Public", h: "<b>Private</b>: độc quyền một cơ quan. Mạnh về <b>bảo mật, chủ động</b>. Bẫy: hạ tầng <b>không nhất thiết đặt trong cơ quan</b>, có thể thuê của nhà cung cấp.<br><br><b>Public</b>: phục vụ bất kỳ ai, hạ tầng của <b>nhà cung cấp dịch vụ</b>." },
          { t: "Community và Hybrid", h: "<b>Community</b>: một nhóm người dùng xác định, ví dụ các trường cùng ngành.<br><br><b>Hybrid</b>: ghép từ <b>hai hay ba loại</b> trên. Ví dụ: dữ liệu mật để Private, trang web để Public." }
        ],
        hook: { big: "Riêng – Nhóm – Chung – Lai", h: "Xe riêng, xe đưa đón, xe buýt, và người đi cả hai." },
        recall: [
          R("Kể 4 loại cloud theo đối tượng sử dụng.", "Private (riêng), Community (cộng đồng), Public (công cộng), Hybrid (lai).", [["Đủ 4 loại", ["private|riêng", "community|cộng đồng", "public|công cộng", "hybrid|lai"], 4]]),
          R("Private cloud có bắt buộc đặt trong cơ quan không? Ưu điểm chính?", "Không, có thể thuộc nhà cung cấp cloud. Ưu điểm: bảo mật, chủ động.", [["Có bắt buộc không", ["không"]], ["Ưu điểm", ["bảo mật|an toàn|chủ động"]]])
        ],
        quiz: [Q("Cloud chỉ phục vụ một cơ quan theo hình thức độc quyền là loại nào?", ["Private cloud", "Public cloud", "Community cloud", "Hybrid cloud"], "Private = riêng."), Q("Một công ty để dữ liệu mật ở cloud riêng, còn website ở cloud công cộng. Đó là mô hình nào?", ["Hybrid cloud", "Community cloud", "Private cloud", "Grid Computing"], "Ghép từ hai loại trở lên là cloud lai."), Q("Các bệnh viện công cùng dùng chung một cloud dựng riêng cho họ. Đó là?", ["Community cloud", "Public cloud", "Private cloud", "Hybrid cloud"], "Phục vụ một cộng đồng xác định.")] },

      { id: "3.5", title: "Ảo hóa: một căn nhà ngăn thành nhiều phòng",
        guess: { q: "Máy ảo thực chất là gì?", o: ["Một máy tính nhỏ xíu", "Một tập file", "Một loại cáp"], a: 1, e: "Vì chỉ là file nên chép, chuyển, sao lưu rất dễ." },
        ideas: [
          { t: "Chủ nhà trọ", h: "<b>Ảo hóa (Virtualization)</b> tạo một lớp trừu tượng trên phần cứng: <b>chia</b> một máy thật thành nhiều máy ảo, hoặc <b>gộp</b> nhiều máy thật rồi chia lại. Khách ở phòng nào biết phòng đó, có hệ điều hành và tài nguyên riêng.<br><br>Đây là công nghệ then chốt của <b>4/5 đặc điểm Cloud</b>." },
          { t: "Lợi vì chỉ là file", h: "Triển khai, sao chép, di chuyển nhanh. Máy thật hỏng thì <b>chuyển máy ảo sang máy khác</b>. Backup và restore cả hệ thống dễ. Tiết kiệm điện, làm mát. Gần như không bị ngừng hoạt động." },
          { t: "Bác quản lý nhà trọ", fig: F.hyper(), h: "<b>Hypervisor</b> là phần mềm chia tài nguyên cho các máy ảo: Hyper-V, VMware ESXi, Oracle VM Server.<br><br><b>Type 1 (Bare-metal)</b>: chạy <b>thẳng trên phần cứng</b>.<br><b>Type 2 (Hosted)</b>: chạy <b>trên hệ điều hành</b> (Host OS)." }
        ],
        hook: { big: "Type 1: một lớp. Type 2: hai lớp.", h: "Dưới Hypervisor: Type <b>1</b> chỉ có <b>1</b> lớp là phần cứng, Type <b>2</b> có <b>2</b> lớp là Host OS rồi phần cứng." },
        recall: [
          R("Hypervisor làm gì?", "Phần mềm phân chia tài nguyên vật lý cho các máy ảo và cho phép chúng truy cập phần được chia.", [["Hành động", ["chia|phân chia|phân phối|cấp|quản lý"]], ["Cho ai", ["máy ảo|vm|virtual machine"]]]),
          R("Phân biệt Type 1 và Type 2.", "Type 1 chạy trực tiếp trên phần cứng. Type 2 chạy trên hệ điều hành của máy vật lý.", [["Type 1 nằm trên gì", ["phần cứng|hardware|trực tiếp"], 1, 0], ["Type 2 nằm trên gì", ["hệ điều hành|host os|os|windows"], 1, 1]], { sub: [["type 1", "loại 1", "bare metal"], ["type 2", "loại 2", "hosted"]] }),
          R("Vì sao máy ảo dễ sao lưu và di chuyển?", "Vì mỗi máy ảo chỉ là một tập file.", [["Lý do", ["file|tập tin|tệp"]]])
        ],
        quiz: ["E47", "E41", "E42", Q("Hypervisor chạy trực tiếp trên phần cứng, không qua hệ điều hành là kiến trúc nào?", ["Type 1 (Bare-metal)", "Type 2 (Hosted)", "PaaS", "Grid Computing"], "Bare metal = kim loại trần, tức phần cứng không có hệ điều hành ở giữa.")] },

      { id: "3.6", title: "IoT: khi đồ vật biết cảm nhận",
        guess: { q: "Quạt mini sạc pin, bật tắt bằng nút, ghi “quạt thông minh”. Có phải thiết bị IoT không?", o: ["Có, vì quảng cáo ghi vậy", "Không, vì không cảm biến và không nối mạng"], a: 1, e: "Đây là ví dụ trong slide. Phải có cảm biến, nối mạng, tự hoạt động." },
        ideas: [
          { t: "Giác quan, miệng và não", h: "<b>IoT</b> (Internet vạn vật) = thiết bị thông minh tự động có gắn <b>cảm biến</b> và <b>kết nối Internet</b>.<br><br>4 đặc trưng: <b>đa dạng, không đồng nhất</b>; <b>định danh và kết nối</b>; <b>cộng tác và tự hoạt động</b>; <b>bảo mật</b>." },
          { t: "IoT ở khắp nơi", h: "<b>Giao thông</b>: camera AI, đèn tín hiệu tự chỉnh theo lưu lượng, thu phí không dừng.<br><b>Nhà ở</b>: đèn, rèm, điều hòa tự chỉnh.<br><b>Nông nghiệp</b>: phao đo độ mặn ở miền Tây, đèn giám sát côn trùng.<br><b>Y tế</b>: vòng đeo báo nhịp tim bất thường.<br><b>Rừng</b>: cảm biến “ngửi” mùi khói." },
          { t: "Xe tự hành: 5 nấc buông tay", fig: F.stack("Năm cấp độ xe tự hành", ["5: tự hành hoàn toàn", "4: tự lái trong khu vực nhất định", "3: tự lái, bí thì gọi người", "2: tự hành một phần", "1: chỉ cảnh báo"], [0]), h: "Theo SAE có <b>5 cấp độ</b>. Mốc cần nhớ: từ <b>cấp 3</b> người lái không phải giám sát liên tục. <b>Cấp 4</b> bị giới hạn khu vực, gặp lỗi thì tự dừng." },
          { t: "Định tuyến cho máy yếu pin: RPL", h: "Nút cảm biến có CPU, RAM, pin đều ít, đường truyền chập chờn (mạng <b>LLN</b>). Giao thức <b>RPL</b> của IETF (2008) sinh ra cho loại mạng này: <b>gọn nhẹ, ít tốn bộ nhớ và năng lượng</b>, xếp mạng thành đồ thị <b>DODAG</b> hướng về nút gốc." }
        ],
        hook: { big: "IoT = cảm biến + Internet + tự làm", h: "Thiếu một trong ba thì chỉ là đồ điện thường." },
        recall: [
          R("Một thiết bị cần những gì để được coi là IoT?", "Có cảm biến, kết nối Internet và tự hoạt động.", [["Cả 3 điều", ["cảm biến|sensor|cảm nhận", "internet|mạng|kết nối", "tự động|tự hoạt động|thông minh|tự làm"], 3]]),
          R("Xe tự hành cấp 3 và cấp 4 khác nhau thế nào?", "Cấp 3: không xử lý được thì báo người lái cầm lái lại. Cấp 4: tự hành cấp cao trong khu vực giới hạn, lỗi thì tự dừng.", [["Cấp 3", ["người lái|báo|gọi người|người điều khiển|tài xế"], 1, 0], ["Cấp 4", ["khu vực|giới hạn|tự dừng|vô lăng"], 1, 1]], { sub: [["cấp 3", "cấp độ 3"], ["cấp 4", "cấp độ 4"]] }),
          R("RPL là giao thức gì, dành cho mạng nào?", "Giao thức định tuyến cho mạng tổn hao năng lượng thấp (LLN), ví dụ mạng cảm biến IoT.", [["Loại giao thức", ["định tuyến|routing|tìm đường"]], ["Dành cho mạng nào", ["năng lượng thấp|cảm biến|iot|lln|yếu|ít năng lượng"]]])
        ],
        quiz: ["E43", "E44", "M3"] },

      { id: "3.7", title: "SDN và Edge: gom bộ não lại, đẩy tay chân ra",
        guess: { q: "Camera quay cả ngày. Gửi hết lên đám mây thì chuyện gì xảy ra?", o: ["Không sao", "Nghẽn đường truyền và dễ lộ dữ liệu"], a: 1, e: "Nên xử lý bớt ngay tại chỗ, chỉ gửi phần cần thiết. Đó là Edge." },
        ideas: [
          { t: "SDN: một nhạc trưởng", fig: F.sdn(), h: "Trước đây mỗi router, switch <b>tự quyết</b> đường đi. <b>SDN</b> tách phần quản lý ra khỏi thiết bị, <b>gom về một bộ điều khiển (controller)</b>. Thiết bị chỉ còn việc chuyển dữ liệu.<br><br>Admin chỉnh ở <b>một chỗ</b>, khỏi đi từng máy. Controller là <b>phần mềm cài trên server</b>." },
          { t: "Edge: xử lý ngay đầu ngõ", fig: F.edge(), h: "<b>Edge Computing</b> đưa tài nguyên tính toán ra <b>gần nơi phát sinh dữ liệu</b>. Xử lý tại chỗ một phần, phần còn lại mới gửi lên mây. Nhờ đó <b>đỡ nghẽn đường truyền, an toàn hơn</b>." },
          { t: "Không ai thay ai", h: "Edge <b>không thay thế</b> Cloud. Hai bên phối hợp tạo thành <b>Fog Computing</b> (điện toán sương mù). Sương mù thì nằm thấp, gần mặt đất hơn mây." }
        ],
        hook: { big: "Mây trên cao, sương là là, biên sát đất", h: "Edge + Cloud = Fog. Câu nào nói Edge xóa bỏ Data Center là sai." },
        recall: [
          R("SDN thay đổi cách quản lý mạng thế nào?", "Tách phần quản lý khỏi thiết bị mạng, tập trung vào một bộ điều khiển (controller). Thiết bị chỉ lo chuyển tiếp dữ liệu.", [["Gom về đâu", ["controller|bộ điều khiển|tập trung|một chỗ|trung tâm"]], ["Thiết bị còn việc gì", ["chuyển tiếp|chuyển dữ liệu|truyền|tách"]]]),
          R("Edge Computing giải quyết 2 vấn đề nào của Cloud?", "Nghẽn đường truyền do quá nhiều dữ liệu gửi về Data Center, và mất an toàn dữ liệu trên đường truyền.", [["Vấn đề đường truyền", ["nghẽn|ách tắc|tắc|băng thông|quá tải|đường truyền"]], ["Vấn đề còn lại", ["an toàn|bảo mật|lộ|an ninh"]]]),
          R("Fog Computing là gì?", "Sự phối hợp giữa Điện toán biên và Điện toán đám mây.", [["Gồm 2 thứ", ["edge|biên", "cloud|đám mây|mây"], 2]])
        ],
        quiz: ["E45", "E46", "E48", "E49"] }
    ]
  });
})();
