(window.LESSONS = window.LESSONS || []).push({
  id: 5, title: "Phương pháp dạy học và đánh giá",
  story: "Vấn đáp hay hỏi: em dùng phương pháp gì, thể hiện ở bước nào? Gọi đúng tên mới được một nửa, nửa còn lại là chỉ ra nó nằm ở đâu trong bài.",
  lessons: [
    {
      id: "5.1", title: "Chọn phương pháp theo năng lực",
      guess: { q: "Muốn phát triển NLc (giải quyết vấn đề), phương pháp nào hợp nhất?", o: ["Thuyết trình một chiều", "Dạy học phát hiện và giải quyết vấn đề", "Cho chép lại cú pháp"], a: 1, e: "Muốn học sinh biết giải quyết vấn đề thì phải cho các em giải quyết vấn đề." },
      ideas: [
        { t: "Bảng ghép nhanh", h: "<b>NLa</b>: thực hành, nhận dạng và thể hiện.<br><b>NLb</b>: dạy học qua tình huống.<br><b>NLc</b>: phát hiện và giải quyết vấn đề, đàm thoại phát hiện.<br><b>NLd</b>: dự án, định hướng sản phẩm, tự học.<br><b>NLe</b>: dự án, hợp tác trên công cụ số." },
        { t: "Theo mạch kiến thức", h: "Bài thiên về <b>ICT</b> hợp với thực hành, dự án. Bài thiên về <b>CS</b> hợp với nêu và giải quyết vấn đề. Bài thiên về <b>DL</b> hợp với xử lí tình huống." },
        { t: "Phương pháp khác kĩ thuật", h: "<b>Phương pháp</b> là cách thức chung để đạt mục tiêu, ví dụ dạy học dự án. <b>Kĩ thuật</b> là thao tác nhỏ trong một tình huống, ví dụ khăn trải bàn, mảnh ghép, think-pair-share. Ghi tên mà làm sai quy trình thì mất điểm nhiều hơn là không ghi." }
      ],
      hook: { big: "Muốn năng lực nào, cho học sinh làm đúng việc đó.", h: "Khi trả lời: nêu <b>tên</b>, chỉ ra <b>bước</b> trong bài, nói <b>vì sao</b> chọn." },
      recall: [
        { q: "Phương pháp phù hợp cho NLb và NLc?", a: "NLb: dạy học qua tình huống. NLc: phát hiện và giải quyết vấn đề, đàm thoại phát hiện.", ck: [{ n: "NLb: tình huống", k: ["tinh huong"], need: 1 }, { n: "NLc: giải quyết vấn đề", k: ["giai quyet van de|gqvd|dam thoai"], need: 1 }] },
        { q: "Phương pháp và kĩ thuật dạy học khác nhau thế nào?", a: "Phương pháp là cách thức chung, bao trùm. Kĩ thuật là thao tác nhỏ dùng trong một tình huống cụ thể, như khăn trải bàn, mảnh ghép.", ck: [{ n: "Phương pháp rộng hơn", k: ["chung|bao trum|rong|cach thuc|lon"], need: 1 }, { n: "Kĩ thuật là thao tác nhỏ", k: ["nho|thao tac|cu the|khan trai ban|manh ghep"], need: 1 }] }
      ],
      quiz: ["5.1", "5.6", "5.12"]
    },
    {
      id: "5.2", title: "Đánh giá năng lực tin học",
      guess: { q: "Đánh giá một bài thuộc mạch ICT nên dựa chủ yếu vào đâu?", o: ["Học sinh thuộc định nghĩa", "Sản phẩm số học sinh làm ra"], a: 1, e: "ICT là làm ra sản phẩm, nên đánh giá bằng sản phẩm kèm tiêu chí rõ ràng." },
      ideas: [
        { t: "Mỗi mạch một trọng tâm", h: "<b>DL</b>: cho xử lí tình huống, quan sát thái độ và hành vi. <b>ICT</b>: khả năng làm ra sản phẩm. <b>CS</b>: tư duy giải quyết vấn đề, tính hệ thống và sáng tạo.<br>Câu hỏi chung: học sinh <b>làm được gì</b>, không phải thuộc được gì." },
        { t: "Đánh giá thường xuyên và định kì", h: "<b>Thường xuyên</b>: trong quá trình học, bằng hỏi đáp, sản phẩm, quan sát. <b>Định kì</b>: giữa kì và cuối kì. NLd, NLe khó ra thành câu hỏi thi nên chủ yếu đánh giá trong quá trình." },
        { t: "Ai đánh giá", h: "Kết hợp <b>giáo viên đánh giá</b>, <b>tự đánh giá</b> và <b>đánh giá đồng đẳng</b>. Công cụ: phiếu quan sát, bảng kiểm, thang đo, <b>rubric</b>. Tiêu chí phải đưa cho học sinh <b>trước</b> khi các em làm." }
      ],
      hook: { big: "Đánh giá việc học sinh làm được, không phải điều học sinh thuộc.", h: "DL xem cách cư xử, ICT xem sản phẩm, CS xem cách nghĩ." },
      recall: [
        { q: "Trọng tâm đánh giá của ba mạch DL, ICT, CS?", a: "DL: xử lí tình huống, thái độ, hành vi. ICT: sản phẩm làm ra. CS: tư duy giải quyết vấn đề, sáng tạo, hệ thống.", ck: [{ n: "DL: tình huống, thái độ", k: ["tinh huong|thai do|hanh vi"], need: 1 }, { n: "ICT: sản phẩm", k: ["san pham"], need: 1 }, { n: "CS: tư duy, sáng tạo", k: ["tu duy|sang tao|giai quyet|he thong"], need: 1 }] },
        { q: "Vì sao NLd, NLe thường được đánh giá trong quá trình học?", a: "Vì hai năng lực này thể hiện qua cách tự học và hợp tác, khó đo bằng câu hỏi trong đề thi viết.", ck: [{ n: "Khó đo bằng đề thi", k: ["kho|de thi|bai thi|thi viet|kiem tra viet"], need: 1 }, { n: "Thể hiện qua quá trình", k: ["qua trinh|tu hoc|hop tac|quan sat|hoat dong"], need: 1 }] }
      ],
      quiz: ["5.3", "5.7", "5.13"]
    },
    {
      id: "5.3", title: "Quy định đánh giá đang áp dụng",
      guess: { q: "Thông tư 89/2026 thay thế hẳn Thông tư 22/2021 phải không?", o: ["Đúng, thay thế hoàn toàn", "Không, chỉ sửa đổi, bổ sung một số điều"], a: 1, e: "Thông tư 22/2021 vẫn là nền, Thông tư 89/2026 sửa một số điều." },
      ideas: [
        { t: "Văn bản nền", h: "<b>Thông tư 22/2021/TT-BGDĐT ngày 20/7/2021</b>: đánh giá học sinh THCS, THPT. Kết quả học tập có bốn mức <b>Tốt, Khá, Đạt, Chưa đạt</b>. Khi tính điểm trung bình môn: điểm thường xuyên hệ số 1, giữa kì hệ số 2, cuối kì hệ số 3." },
        { t: "Phần mới sửa", h: "<b>Thông tư 89/2026/TT-BGDĐT ngày 16/10/2026</b>, hiệu lực <b>01/12/2026</b>: học bạ số; được <b>kiểm tra định kì trên máy tính</b> khi đủ điều kiện; Sở cung cấp <b>đề kiểm tra định kì chung</b> cho lớp 9, lớp 12 ở một số môn; học sinh khuyết tật được đánh giá theo sự tiến bộ của chính mình." },
        { t: "Ma trận và đặc tả", h: "<b>Công văn 7991/BGDĐT-GDTrH ngày 17/12/2024</b> hướng dẫn làm đề kiểm tra có <b>ma trận</b> và <b>bản đặc tả</b>. Ma trận cho biết bao nhiêu câu ở mỗi mức, đặc tả nói rõ mỗi câu kiểm tra yêu cầu cần đạt nào." }
      ],
      hook: { big: "22/2021 là nền, 89/2026 là phần sửa, 7991 là cách ra đề.", h: "Ba số hiệu này đủ trả lời hầu hết câu hỏi về đánh giá." },
      recall: [
        { q: "Thông tư 89/2026 có hiệu lực từ ngày nào và có điểm mới gì?", a: "Từ 01/12/2026. Điểm mới: học bạ số, kiểm tra định kì trên máy tính khi đủ điều kiện, đề kiểm tra chung của Sở cho lớp cuối cấp ở một số môn.", ck: [{ n: "Hiệu lực 01/12/2026", k: ["1 12|01 12"], need: 1 }, { n: "Ít nhất một điểm mới", k: ["hoc ba so|may tinh|de chung|de kiem tra chung|so giao duc|khuyet tat"], need: 1 }] },
        { q: "Ma trận và bản đặc tả khác nhau thế nào?", a: "Ma trận phân bố số câu, số điểm theo nội dung và mức độ. Bản đặc tả mô tả cụ thể mỗi câu kiểm tra yêu cầu cần đạt nào.", ck: [{ n: "Ma trận: phân bố số câu, mức độ", k: ["so cau|phan bo|muc do|so diem|ti le"], need: 1 }, { n: "Đặc tả: yêu cầu cần đạt", k: ["yeu cau can dat|yccd|mo ta|cu the"], need: 1 }] }
      ],
      quiz: ["5.4", "5.9", "5.15"]
    },
    {
      id: "5.4", title: "Phương pháp theo chủ đề và dạy học phân hoá",
      guess: { q: "Bài nào hợp với phòng học lí thuyết hơn phòng máy?", o: ["Ý tưởng thuật toán sắp xếp", "Chỉnh sửa ảnh", "Tạo bảng tính"], a: 0, e: "Bài nặng về tư duy có thể học ở phòng thường. Bài cần thao tác thì cần phòng máy." },
      ideas: [
        { t: "Bốn định hướng chung", h: "<b>1.</b> Dùng phương pháp tích cực, coi trọng trực quan và thực hành, khuyến khích dự án.<br><b>2.</b> Chọn hình thức tổ chức theo nội dung từng hoạt động.<br><b>3.</b> Gắn với vấn đề thật, học sinh <b>kiểm chứng giải pháp bằng sản phẩm số</b>.<br><b>4.</b> Dạy học phân hoá." },
        { t: "Gợi ý theo chủ đề", h: "<b>A, B</b>: kĩ thuật dạy học tích cực, nhận dạng và thể hiện khái niệm; phần thao tác thì thực hành.<br><b>C</b>: dự án nhỏ, vấn đáp tìm tòi, thực hành.<br><b>D</b>: tình huống, dự án nhỏ.<br><b>E</b>: định hướng sản phẩm, dự án, thực hành ở phòng máy.<br><b>F</b>: phát hiện và giải quyết vấn đề, đàm thoại phát hiện, dạy học truy vấn.<br><b>G</b>: nêu vấn đề, tình huống." },
        { t: "Phân hoá ở ba cấp", h: "<b>Tiểu học</b>: hoạt động đa dạng theo khả năng, sở thích.<br><b>THCS</b>: giúp chọn chủ đề tuỳ chọn, khơi hứng thú.<br><b>THPT</b>: dạy theo định hướng, <b>ICT hợp thực hành và dự án</b>, <b>CS hợp nêu và giải quyết vấn đề</b>." }
      ],
      hook: { big: "D tình huống, E sản phẩm, F giải quyết vấn đề.", h: "Ba chủ đề hay gặp nhất khi soạn bài. Tuy vậy, nội dung bài mới quyết định, bảng gợi ý chỉ để khởi đầu." },
      recall: [
        { q: "Phương pháp gợi ý cho chủ đề D, E, F?", a: "D: tình huống, dự án nhỏ. E: định hướng sản phẩm, dự án, thực hành. F: phát hiện và giải quyết vấn đề, đàm thoại phát hiện, truy vấn.", ck: [{ n: "D: tình huống", k: ["tinh huong"], need: 1 }, { n: "E: sản phẩm, dự án, thực hành", k: ["san pham|du an|thuc hanh"], need: 1 }, { n: "F: giải quyết vấn đề", k: ["giai quyet van de|gqvd|truy van|dam thoai"], need: 1 }] },
        { q: "Ở THPT, ICT và CS nghiêng về phương pháp nào?", a: "ICT nghiêng về thực hành và dự án. CS nghiêng về nêu và giải quyết vấn đề.", ck: [{ n: "ICT: thực hành, dự án", k: ["thuc hanh|du an"], need: 1 }, { n: "CS: giải quyết vấn đề", k: ["giai quyet van de|gqvd|neu van de"], need: 1 }] }
      ],
      quiz: ["5.17", "5.18", "5.19", "5.20"]
    },
    {
      id: "5.5", title: "Đánh giá vì sự tiến bộ và ba loại đánh giá",
      guess: { q: "Câu hỏi trung tâm khi đánh giá theo năng lực là gì?", o: ["Học sinh thuộc được bao nhiêu?", "Học sinh làm được gì?"], a: 1, e: "Đánh giá năng lực nhìn vào việc học sinh vận dụng kiến thức để giải quyết nhiệm vụ." },
      ideas: [
        { t: "Bốn nguyên tắc", h: "<b>1.</b> Thấy được sự <b>tăng trưởng của từng thành phần năng lực</b> qua các cấp.<br><b>2.</b> Theo yêu cầu cần đạt nâng dần từ lớp 3 đến lớp 12.<br><b>3.</b> Bám chủ đề của lớp, hỏi học sinh <b>làm được gì</b>, xem sản phẩm số.<br><b>4.</b> So học sinh với <b>chính em ở giai đoạn trước</b> để động viên hoặc điều chỉnh." },
        { t: "Ba loại đánh giá", h: "<b>Thường xuyên</b>: gắn với hoạt động học, coi trọng định tính, không gây áp lực, nên có hồ sơ học tập.<br><b>Định kì</b>: do trường tổ chức, đo tổng hợp năng lực. Không nhất thiết là bài trên giấy hay phòng máy, dự án cũng được nếu đo đúng.<br><b>Diện rộng</b>: cấp tỉnh hoặc quốc gia, căn cứ vào <b>chủ đề bắt buộc</b>." },
        { t: "Theo mạch, tư duy máy tính, sáng tạo", h: "<b>DL</b>: xử lí tình huống và quan sát hành vi. <b>ICT</b>: làm ra sản phẩm. <b>CS</b>: sáng tạo và tư duy hệ thống.<br><b>Tư duy máy tính</b> gồm tư duy thuật toán, chia nhỏ bài toán, mô hình hoá, dùng mẫu và đánh giá giải pháp.<br><b>Sáng tạo</b> là có ý mới so với mẫu đã có, ví dụ em tiểu học tự vẽ thiệp tặng mẹ." }
      ],
      hook: { big: "So với chính em hôm qua, không chỉ so với bạn bên cạnh.", h: "Kết quả đánh giá phục vụ bốn bên: học sinh tự điều chỉnh, giáo viên sửa cách dạy, nhà trường quản lí, gia đình theo dõi." },
      recall: [
        { q: "Phân biệt đánh giá thường xuyên, định kì và diện rộng.", a: "Thường xuyên gắn với quá trình học, coi trọng định tính. Định kì do nhà trường tổ chức, đo tổng hợp năng lực. Diện rộng ở cấp tỉnh hoặc quốc gia, căn cứ chủ đề bắt buộc.", ck: [{ n: "Thường xuyên: trong quá trình học", k: ["qua trinh|dinh tinh|hang ngay"], need: 1 }, { n: "Định kì: trường tổ chức", k: ["nha truong|truong to chuc|co so giao duc|tong hop"], need: 1 }, { n: "Diện rộng: tỉnh, quốc gia", k: ["tinh hoac|cap tinh|quoc gia|dia phuong"], need: 1 }] },
        { q: "Tư duy máy tính gồm những khả năng nào? Kể ít nhất ba.", a: "Tư duy thuật toán, chia bài toán thành phần nhỏ, mô hình hoá, dùng mẫu, đánh giá giải pháp.", ck: [{ n: "Ít nhất ba khả năng", k: ["thuat toan", "chia|phan ra|phan chia", "mo hinh", "mau", "danh gia"], need: 3 }] }
      ],
      quiz: ["5.21", "5.22", "5.23", "5.24"]
    }
  ]
});
