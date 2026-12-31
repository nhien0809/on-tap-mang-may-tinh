(window.LESSONS = window.LESSONS || []).push({
  id: 6, title: "Năng lực số và giáo dục AI",
  story: "Hai nội dung mới nhất của trường phổ thông. Cả hai đều có khung riêng, đều được lồng vào bài dạy, và đều dễ bị ghi cho có. Chương này giúp bạn ghi vào bài mà giải thích được.",
  lessons: [
    {
      id: "6.1", title: "Khung năng lực số: 6 miền, 8 bậc",
      guess: { q: "Học sinh lớp 10 ứng với bậc mấy của Khung năng lực số?", o: ["Bậc 3", "Bậc 5", "Bậc 8"], a: 1, e: "Bậc 5, tức Nâng cao 1 (NC1), ứng với lớp 10 đến 12." },
      ideas: [
        { t: "Hai văn bản", h: "<b>Thông tư 02/2025/TT-BGDĐT ngày 24/01/2025</b> quy định Khung năng lực số cho người học ở mọi trình độ. <b>Công văn 3456/BGDĐT-GDPT ngày 27/6/2025</b> hướng dẫn trường phổ thông thực hiện khung đó." },
        { t: "Sáu miền", h: "1. Khai thác dữ liệu và thông tin. 2. Giao tiếp và hợp tác trong môi trường số. 3. Sáng tạo nội dung số. 4. An toàn. 5. Giải quyết vấn đề. 6. Ứng dụng trí tuệ nhân tạo.<br>Tổng cộng <b>24 năng lực thành phần</b>." },
        { t: "Tám bậc", h: "Bậc 1 lớp 1–3, bậc 2 lớp 4–5, bậc 3 lớp 6–7, bậc 4 lớp 8–9, <b>bậc 5 lớp 10–12</b>, bậc 6 đến 8 cho cao đẳng, đại học và sau đại học." }
      ],
      hook: { big: "6 miền, 24 năng lực thành phần, 8 bậc. THPT ở bậc 5.", h: "Thông tư 02 là khung, Công văn 3456 là cách làm ở trường phổ thông." },
      recall: [
        { q: "Kể sáu miền của Khung năng lực số.", a: "Khai thác dữ liệu và thông tin; giao tiếp và hợp tác; sáng tạo nội dung số; an toàn; giải quyết vấn đề; ứng dụng trí tuệ nhân tạo.", ck: [{ n: "Đủ sáu miền", k: ["du lieu|thong tin", "giao tiep|hop tac", "sang tao|noi dung so", "an toan", "giai quyet van de|gqvd", "tri tue nhan tao|ai"], need: 6 }] },
        { q: "Thông tư 02/2025 và Công văn 3456 khác nhau thế nào?", a: "Thông tư 02 quy định khung năng lực số cho người học ở mọi trình độ, có tính bắt buộc. Công văn 3456 hướng dẫn trường phổ thông thực hiện khung.", ck: [{ n: "Thông tư 02: khung", k: ["khung|quy dinh|bat buoc"], need: 1 }, { n: "Công văn 3456: hướng dẫn", k: ["huong dan"], need: 1 }] }
      ],
      quiz: ["6.1", "6.2", "6.6"]
    },
    {
      id: "6.2", title: "Đọc mã và đưa năng lực số vào bài",
      guess: { q: "Trong mã 3.1.NC1a, số 3 cho biết điều gì?", o: ["Lớp 3", "Miền năng lực thứ 3", "Bậc 3"], a: 1, e: "Miền 3 là Sáng tạo nội dung số." },
      ideas: [
        { t: "Giải mã 3.1.NC1a", h: "<b>3</b>: miền Sáng tạo nội dung số. <b>3.1</b>: năng lực thành phần Phát triển nội dung số. <b>NC1</b>: mức Nâng cao 1, lớp 10–12. <b>a</b>: chỉ báo thứ nhất." },
        { t: "Ba hình thức triển khai", h: "Theo Công văn 3456: qua <b>dạy môn Tin học</b> (giữ vai trò chủ đạo); <b>tích hợp</b> trong các môn học và hoạt động giáo dục khác; dạy <b>tăng cường, câu lạc bộ</b>. Yêu cầu chung là không gây quá tải." },
        { t: "Nhiệm vụ phải tường minh", h: "Giao “làm bài thuyết trình về an toàn mạng” thì chưa phát triển năng lực số nào rõ ràng. Phải ghi: tự <b>chọn từ khoá</b> để tìm, <b>so sánh ít nhất hai nguồn</b>, <b>cùng soạn</b> trên một file chung và ghi rõ ai làm phần nào." }
      ],
      hook: { big: "Miền, thành phần, mức, chỉ báo. Ghi mã nào thì có việc đó.", h: "Có mã trong mục tiêu mà hoạt động không có việc tương ứng thì bị trừ điểm." },
      recall: [
        { q: "Giải thích mã 3.1.NC1a.", a: "Miền 3 Sáng tạo nội dung số; năng lực thành phần 3.1 Phát triển nội dung số; mức Nâng cao 1 ứng với lớp 10–12; chỉ báo a.", ck: [{ n: "Miền sáng tạo nội dung số", k: ["sang tao|noi dung so|mien"], need: 1 }, { n: "NC1 là nâng cao 1, lớp 10–12", k: ["nang cao|lop 10|thpt|bac 5"], need: 1 }, { n: "a là chỉ báo", k: ["chi bao"], need: 1 }] },
        { q: "Ba hình thức triển khai năng lực số theo Công văn 3456?", a: "Dạy môn Tin học; tích hợp trong các môn học, hoạt động giáo dục; dạy tăng cường, câu lạc bộ.", ck: [{ n: "Môn Tin học", k: ["tin hoc|mon tin"], need: 1 }, { n: "Tích hợp", k: ["tich hop|long ghep"], need: 1 }, { n: "Tăng cường, câu lạc bộ", k: ["tang cuong|cau lac bo|clb"], need: 1 }] }
      ],
      quiz: ["6.3", "6.8", "6.13"]
    },
    {
      id: "6.3", title: "Khung giáo dục AI chính thức",
      guess: { q: "Nội dung cốt lõi về AI cho mỗi lớp là bao nhiêu tiết một năm?", o: ["12 tiết", "35 tiết", "52 tiết"], a: 0, e: "12 tiết/lớp/năm học theo Quyết định 2422/QĐ-BGDĐT. Phần mở rộng do trường tự bố trí." },
      ideas: [
        { t: "Từ thí điểm tới chính thức", h: "Năm học 2025-2026 làm <b>thí điểm</b> theo Quyết định 3439/QĐ-BGDĐT ngày 15/12/2025. Nay có <b>Quyết định 2422/QĐ-BGDĐT ngày 18/8/2026</b> ban hành khung, và <b>Công văn 5588/BGDĐT-GDPT ngày 19/8/2026</b> hướng dẫn <b>triển khai đại trà từ năm học 2026-2027</b>." },
        { t: "Bốn mạch", h: "<b>Tư duy lấy con người làm trung tâm</b>; <b>Đạo đức AI</b>; <b>Các kĩ thuật và ứng dụng AI</b>; <b>Thiết kế hệ thống AI</b>.<br>Ở THPT, học sinh được khuyến khích khám phá, thiết kế, cải tiến công cụ AI đơn giản qua dự án." },
        { t: "Ba hình thức và điều cần tránh", h: "<b>Chuyên đề</b> để đủ phần cốt lõi; <b>lồng ghép</b> vào môn học để củng cố, không làm tăng yêu cầu cần đạt; <b>hoạt động theo nhu cầu</b> cho phần mở rộng, tự nguyện.<br>Trường phải <b>rà soát công cụ AI</b>; không yêu cầu học sinh dùng tài khoản cá nhân hay công cụ chưa được rà soát." }
      ],
      hook: { big: "2422 là khung, 5588 là hướng dẫn: 12 tiết cốt lõi, đại trà từ 2026-2027.", h: "3439 là bản thí điểm của năm trước. Đừng trích nó như khung đang dùng." },
      recall: [
        { q: "Hai văn bản chính về giáo dục AI từ năm học 2026-2027?", a: "Quyết định 2422/QĐ-BGDĐT ngày 18/8/2026 ban hành khung nội dung; Công văn 5588/BGDĐT-GDPT ngày 19/8/2026 hướng dẫn thực hiện.", ck: [{ n: "Quyết định 2422", k: ["2422"], need: 1 }, { n: "Công văn 5588", k: ["5588"], need: 1 }] },
        { q: "Bốn mạch của Khung giáo dục AI?", a: "Tư duy lấy con người làm trung tâm; đạo đức AI; các kĩ thuật và ứng dụng AI; thiết kế hệ thống AI.", ck: [{ n: "Con người làm trung tâm", k: ["con nguoi"], need: 1 }, { n: "Đạo đức AI", k: ["dao duc"], need: 1 }, { n: "Kĩ thuật và ứng dụng", k: ["ki thuat|ky thuat|ung dung"], need: 1 }, { n: "Thiết kế hệ thống", k: ["thiet ke"], need: 1 }] }
      ],
      quiz: ["6.4", "6.10", "6.15"]
    },
    {
      id: "6.4", title: "Năng lực số là gì, vì sao cần và chịu ảnh hưởng của ai",
      guess: { q: "Học sinh gõ phím rất nhanh nhưng tin ngay mọi bài đăng trên mạng. Em đã có năng lực số tốt chưa?", o: ["Rồi, vì thao tác thành thạo", "Chưa, vì còn thiếu đánh giá thông tin"], a: 1, e: "Năng lực số gồm cả kiến thức, kĩ năng và thái độ, không chỉ thao tác." },
      ideas: [
        { t: "Khái niệm", h: "Thông tư 02/2025 hiểu năng lực số là khả năng dùng công nghệ số để <b>hoàn thành nhiệm vụ</b> hoặc <b>giải quyết vấn đề thực tiễn</b>. Khung châu Âu <b>DigComp</b> nhấn vào sự tự tin và tư duy phản biện. <b>UNESCO</b> nhấn vào việc truy cập, quản lí, đánh giá, tạo thông tin một cách an toàn." },
        { t: "Ba vai trò với học sinh", h: "<b>1.</b> Học tốt hơn và tiếp cận kiến thức rộng hơn.<br><b>2.</b> Chuẩn bị cho nghề nghiệp tương lai.<br><b>3.</b> Tham gia xã hội số có trách nhiệm, tránh tin giả và lừa đảo." },
        { t: "Bốn nhóm ảnh hưởng", h: "<b>Nhà trường</b>: cách dạy của giáo viên, chương trình, thiết bị. Đây là nhóm tác động trực tiếp nhất.<br><b>Gia đình</b>: sự đồng hành của cha mẹ, máy và mạng ở nhà.<br><b>Bản thân học sinh</b>: động lực, kiến thức và kinh nghiệm.<br><b>Bối cảnh xã hội, công nghệ</b>: hạ tầng mạng, nội dung số tiếng Việt.<br>Khác biệt điều kiện ở nhà tạo ra <b>khoảng cách số</b>, nhà trường cần góp phần thu hẹp." }
      ],
      hook: { big: "Không phải biết bấm, mà là dùng công nghệ để xong việc.", h: "Trường, nhà, em, xã hội là bốn nhóm ảnh hưởng." },
      recall: [
        { q: "Năng lực số là gì theo Thông tư 02/2025? Nói bằng lời của bạn.", a: "Khả năng dùng công nghệ số để hoàn thành nhiệm vụ hoặc giải quyết vấn đề trong thực tiễn.", ck: [{ n: "Dùng công nghệ số", k: ["cong nghe"], need: 1 }, { n: "Hoàn thành nhiệm vụ, giải quyết vấn đề", k: ["nhiem vu|van de|xong viec"], need: 1 }] },
        { q: "Bốn nhóm yếu tố ảnh hưởng tới năng lực số của học sinh?", a: "Nhà trường, gia đình, bản thân học sinh, bối cảnh kinh tế xã hội và công nghệ.", ck: [{ n: "Nhà trường", k: ["nha truong|giao vien|truong"], need: 1 }, { n: "Gia đình", k: ["gia dinh|cha me|phu huynh|nha"], need: 1 }, { n: "Bản thân học sinh", k: ["ca nhan|ban than|hoc sinh|dong luc"], need: 1 }, { n: "Xã hội, công nghệ", k: ["xa hoi|ha tang|cong nghe"], need: 1 }] }
      ],
      quiz: ["6.17", "6.18", "6.19", "6.20"]
    },
    {
      id: "6.5", title: "Đưa năng lực số vào kế hoạch, từ trường tới bài dạy",
      guess: { q: "Mã năng lực số được ghi bắt đầu từ kế hoạch nào?", o: ["Kế hoạch của trường và của tổ", "Chỉ trong kế hoạch bài dạy"], a: 0, e: "Trường chọn mức, tổ ghi mã vào kế hoạch dạy học, giáo viên cụ thể hoá trong bài." },
      ideas: [
        { t: "Mức theo khối lớp", h: "Lớp 1 đến 3: <b>Cơ bản 1</b>, làm việc đơn giản, có hướng dẫn.<br>Lớp 4, 5: <b>Cơ bản 2</b>.<br>Lớp 6, 7: <b>Trung cấp 1</b>.<br>Lớp 8, 9: <b>Trung cấp 2</b>.<br>Lớp 10 đến 12: <b>Nâng cao 1</b>, gặp vấn đề mới, tự chủ và hướng dẫn được người khác." },
        { t: "Bốn bước trong nhà trường", h: "<b>1.</b> Đánh giá thực trạng, đặt mục tiêu, chọn mức phù hợp.<br><b>2.</b> Đưa vào kế hoạch: trường định hướng, tổ ghi mã vào <b>Phụ lục 1 và 2</b>, giáo viên cụ thể ở <b>Phụ lục 3</b>.<br><b>3.</b> Đưa vào <b>kế hoạch bài dạy</b>, thấy rõ ở mục tiêu và tiến trình.<br><b>4.</b> Tổ chức dạy học.<br>Sau đó đánh giá, điều chỉnh hằng năm." },
        { t: "Bốn yêu cầu khi triển khai", h: "Không lồng ghép hình thức. Phân biệt vai trò môn Tin học và môn khác. <b>Thống kê chỉ báo</b> để không bỏ sót. Không gây quá tải.<br>Giáo viên Tin học tư vấn cho các tổ khác." },
        { t: "Bốn trụ cột và cách mở câu lạc bộ", h: "Bài giảng gom thành bốn trụ cột: <b>trực tiếp</b> qua môn Tin học, <b>tích hợp</b> vào các môn khác, <b>tăng cường</b> bằng buổi 2, câu lạc bộ, trải nghiệm, <b>mở rộng</b> qua cuộc thi và tự học trên nền tảng Bình dân học vụ số.<br>Mở câu lạc bộ theo ba bước: <b>xác định năng lực còn thiếu</b> dựa vào kế hoạch đã có, <b>chọn mục tiêu và chủ đề</b>, rồi <b>xây chương trình</b> với tên bài, số tiết, nội dung, yêu cầu cần đạt." }
      ],
      hook: { big: "Trường chọn mức, tổ ghi mã, giáo viên làm rõ trong bài.", h: "Mã đi từ trên xuống, còn bằng chứng đi từ dưới lên: sản phẩm của học sinh." },
      recall: [
        { q: "Mức năng lực số cho lớp 6, 7 và cho THPT là gì?", a: "Lớp 6, 7 là Trung cấp 1. THPT là Nâng cao 1.", ck: [{ n: "Lớp 6, 7: Trung cấp 1", k: ["trung cap 1|tc1"], need: 1 }, { n: "THPT: Nâng cao 1", k: ["nang cao 1|nc1"], need: 1 }] },
        { q: "Bốn bước đưa năng lực số vào kế hoạch của trường?", a: "Đánh giá thực trạng và đặt mục tiêu; đưa vào kế hoạch của trường, tổ, giáo viên; đưa vào kế hoạch bài dạy; tổ chức dạy học.", ck: [{ n: "Đánh giá thực trạng", k: ["thuc trang|khao sat|muc tieu"], need: 1 }, { n: "Kế hoạch trường, tổ, giáo viên", k: ["ke hoach cua truong|nha truong|to|phu luc"], need: 1 }, { n: "Kế hoạch bài dạy", k: ["bai day|giao an|khbd"], need: 1 }, { n: "Tổ chức dạy học", k: ["to chuc day|day hoc"], need: 1 }] }
      ],
      quiz: ["6.21", "6.22", "6.23", "6.24", "6.25"]
    }
  ]
});
