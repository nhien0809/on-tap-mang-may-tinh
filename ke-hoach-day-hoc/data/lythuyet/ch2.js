(window.LESSONS = window.LESSONS || []).push({
  id: 2, title: "Các loại kế hoạch giáo dục",
  story: "Từ chương trình của Bộ đến một tiết dạy là cả một chuỗi kế hoạch: trường, tổ, giáo viên rồi mới tới bài dạy. Chương này xếp chúng vào đúng tầng và chỉ ra chỗ quy định vừa thay đổi.",
  lessons: [
    {
      id: "2.1", title: "Chuỗi kế hoạch từ trường tới bài dạy",
      guess: { q: "Ai xây dựng kế hoạch dạy học môn Tin học cho cả năm của một trường?", o: ["Từng giáo viên tự làm", "Tổ chuyên môn", "Sở Giáo dục và Đào tạo"], a: 1, e: "Tổ chuyên môn xây dựng, theo khung Phụ lục 1 của Công văn 5512." },
      ideas: [
        { t: "Bốn tầng", h: "<b>1. Kế hoạch giáo dục nhà trường</b>: cả trường, một năm học.<br><b>2. Kế hoạch giáo dục của tổ chuyên môn</b>: một môn hoặc nhóm môn.<br><b>3. Kế hoạch giáo dục của giáo viên</b>: các lớp mình được phân công.<br><b>4. Kế hoạch bài dạy</b>: một bài hoặc một chủ đề." },
        { t: "Ba bước làm kế hoạch nhà trường", h: "Bước 1: hiệu trưởng xác định <b>khung thời gian</b> và phân công. Bước 2: các <b>tổ chuyên môn xây dựng kế hoạch</b> của tổ. Bước 3: tổng hợp, <b>hoàn thiện, ban hành</b> và tổ chức thực hiện." },
        { t: "Kế hoạch tốt phải ra sao", h: "Bốn yêu cầu với kế hoạch của tổ: <b>pháp lí</b> (đúng văn bản), <b>khả thi</b> (hợp người, thiết bị, thời gian), <b>logic</b> (mạch kiến thức hợp lí), <b>linh hoạt</b> (điều chỉnh được)." }
      ],
      hook: { big: "Trường → Tổ → Giáo viên → Bài dạy.", h: "Tầng dưới căn cứ vào tầng trên. Bài dạy không được lệch khỏi yêu cầu cần đạt của chương trình." },
      recall: [
        { q: "Kể bốn loại kế hoạch theo thứ tự từ rộng tới hẹp.", a: "Kế hoạch giáo dục nhà trường, kế hoạch của tổ chuyên môn, kế hoạch giáo dục của giáo viên, kế hoạch bài dạy.", ck: [{ n: "Đủ bốn tầng, đúng thứ tự", k: ["truong", "to|to chuyen mon", "giao vien|gv", "bai day|giao an|khbd"], need: 4 }], order: true },
        { q: "Bốn yêu cầu đối với kế hoạch của tổ chuyên môn?", a: "Pháp lí, khả thi, logic, linh hoạt.", ck: [{ n: "Pháp lí", k: ["phap li|phap ly|dung van ban"], need: 1 }, { n: "Khả thi", k: ["kha thi"], need: 1 }, { n: "Logic", k: ["logic|logich|hop li|hop ly"], need: 1 }, { n: "Linh hoạt", k: ["linh hoat|dieu chinh"], need: 1 }] }
      ],
      quiz: ["2.1", "2.6", "2.8"]
    },
    {
      id: "2.2", title: "Công văn 5512 và bốn phụ lục",
      guess: { q: "Khung kế hoạch bài dạy nằm ở phụ lục mấy của Công văn 5512?", o: ["Phụ lục 1", "Phụ lục 3", "Phụ lục 4"], a: 2, e: "Phụ lục 4 là khung kế hoạch bài dạy, tức giáo án." },
      ideas: [
        { t: "Bốn phụ lục", h: "<b>Phụ lục 1</b>: kế hoạch dạy học môn học (tổ).<br><b>Phụ lục 2</b>: kế hoạch tổ chức các hoạt động giáo dục (tổ).<br><b>Phụ lục 3</b>: kế hoạch giáo dục của giáo viên.<br><b>Phụ lục 4</b>: kế hoạch bài dạy." },
        { t: "Số hiệu cần nhớ", h: "<b>Công văn 5512/BGDĐT-GDTrH ngày 18/12/2020</b> hướng dẫn xây dựng và thực hiện kế hoạch giáo dục của nhà trường. <b>Công văn 5555/BGDĐT-GDTrH ngày 08/10/2014</b> nói về sinh hoạt chuyên môn theo nghiên cứu bài học và có tiêu chí phân tích bài dạy." },
        { t: "Công văn khác Thông tư", h: "<b>Thông tư</b> là văn bản quy phạm pháp luật, bắt buộc. <b>Công văn</b> là văn bản hành chính, để hướng dẫn. Vì vậy các trường có thể trình bày kế hoạch bài dạy hơi khác nhau." }
      ],
      hook: { big: "Tổ làm 1 và 2, giáo viên làm 3 và 4.", h: "5512 ngày 18/12/2020: bốn phụ lục, số 4 là giáo án." },
      recall: [
        { q: "Bốn phụ lục của Công văn 5512 là gì?", a: "1: kế hoạch dạy học môn học của tổ. 2: kế hoạch tổ chức các hoạt động giáo dục của tổ. 3: kế hoạch giáo dục của giáo viên. 4: kế hoạch bài dạy.", ck: [{ n: "Kế hoạch dạy học môn học", k: ["mon hoc|day hoc"], need: 1 }, { n: "Kế hoạch hoạt động giáo dục", k: ["hoat dong giao duc|hoat dong"], need: 1 }, { n: "Kế hoạch của giáo viên", k: ["giao vien|gv"], need: 1 }, { n: "Kế hoạch bài dạy", k: ["bai day|giao an|khbd"], need: 1 }] },
        { q: "Thông tư và công văn khác nhau thế nào về hiệu lực?", a: "Thông tư là văn bản quy phạm pháp luật, bắt buộc thực hiện. Công văn là văn bản hành chính, mang tính hướng dẫn.", ck: [{ n: "Thông tư bắt buộc", k: ["bat buoc|quy pham"], need: 1 }, { n: "Công văn hướng dẫn", k: ["huong dan|hanh chinh"], need: 1 }] }
      ],
      quiz: ["2.2", "2.3", "2.9"]
    },
    {
      id: "2.3", title: "Hồ sơ giáo viên thay đổi từ năm 2026",
      guess: { q: "Theo Điều lệ trường mới, giáo viên bộ môn không chủ nhiệm phải có mấy loại hồ sơ?", o: ["Một", "Ba", "Bốn"], a: 0, e: "Chỉ còn kế hoạch bài dạy, theo Thông tư 15/2026/TT-BGDĐT." },
      ideas: [
        { t: "Thông tư 15/2026/TT-BGDĐT", h: "Ban hành ngày <b>24/3/2026</b>, hiệu lực từ <b>10/5/2026</b>, là Điều lệ trường mới, thay Thông tư 28/2020 và 32/2020. Hồ sơ giáo viên gồm <b>kế hoạch bài dạy</b>; giáo viên chủ nhiệm có thêm <b>sổ chủ nhiệm</b>; Tổng phụ trách có thêm <b>sổ công tác Đội</b>." },
        { t: "Chỗ còn vênh", h: "“Kế hoạch giáo dục của giáo viên” (Phụ lục 3 Công văn 5512) <b>không còn trong danh mục hồ sơ bắt buộc</b>, nhưng Công văn 5512 chưa bị bãi bỏ. Báo chí ngành ghi nhận hai văn bản chưa đồng bộ, có nơi vẫn yêu cầu làm Phụ lục 3." },
        { t: "Cách trả lời an toàn", h: "Nói cả hai ý: về <b>mô hình lập kế hoạch</b> thì 5512 vẫn có bốn phụ lục; về <b>hồ sơ bắt buộc</b> thì theo Thông tư 15/2026, và thông tư có giá trị pháp lí cao hơn công văn. Thêm nữa, <b>Công văn 5922/BGDĐT-GDPT ngày 03/9/2026</b> yêu cầu không đặt thêm hồ sơ, sổ sách không có căn cứ." }
      ],
      hook: { big: "Từ 10/5/2026, hồ sơ bắt buộc của giáo viên bộ môn: kế hoạch bài dạy.", h: "Thông tư 15/2026 nói về <b>hồ sơ</b>, Công văn 5512 nói về <b>cách lập kế hoạch</b>." },
      recall: [
        { q: "Văn bản nào quy định hồ sơ giáo viên hiện nay, hiệu lực từ ngày nào?", a: "Thông tư 15/2026/TT-BGDĐT, ban hành 24/3/2026, hiệu lực từ 10/5/2026.", ck: [{ n: "Thông tư 15/2026", k: ["15 2026|thong tu 15|tt 15|tt15"], need: 1 }, { n: "Hiệu lực 10/5/2026", k: ["10 5|10 05"], need: 1 }] },
        { q: "Vì sao nói Thông tư 15/2026 và Công văn 5512 chưa đồng bộ?", a: "Thông tư 15 bỏ kế hoạch giáo dục của giáo viên khỏi hồ sơ bắt buộc, còn Công văn 5512 vẫn có Phụ lục 3 về kế hoạch này và chưa bị bãi bỏ.", ck: [{ n: "Kế hoạch giáo dục của giáo viên, Phụ lục 3", k: ["phu luc 3|pl3|ke hoach giao duc cua giao vien|ke hoach giao vien"], need: 1 }, { n: "5512 vẫn còn hiệu lực", k: ["chua bi bai bo|chua bai bo|van con|con hieu luc|van co"], need: 1 }] }
      ],
      quiz: ["2.5", "2.12", "2.14"]
    },
    {
      id: "2.4", title: "Kế hoạch giáo dục của nhà trường",
      guess: { q: "Ai chủ trì họp để lập khung thời gian thực hiện chương trình của trường?", o: ["Hiệu trưởng", "Tổ trưởng chuyên môn", "Sở GDĐT"], a: 0, e: "Hiệu trưởng tổ chức họp các bên liên quan, dựa trên khung thời gian năm học của tỉnh, thành phố." },
      ideas: [
        { t: "Để làm gì", h: "Đưa chương trình chung vào điều kiện riêng của trường. Nhờ có kế hoạch, trường dùng tốt cơ sở vật chất, giáo viên và tổ chuyên môn có <b>quyền chủ động</b>, gia đình và cộng đồng cùng tham gia, quản lí đi theo vòng: lập, thực hiện, kiểm tra, điều chỉnh." },
        { t: "Năm yêu cầu", h: "<b>1.</b> Đúng pháp lí.<br><b>2.</b> Thực hiện được mục tiêu của chương trình.<br><b>3.</b> Khoa học và sư phạm: đổi thứ tự được nhưng giữ mạch kiến thức và đủ tổng số tiết.<br><b>4.</b> Hợp với cơ sở vật chất, học sinh, đội ngũ.<br><b>5.</b> Huy động được nguồn lực trong và ngoài trường." },
        { t: "Lập khung thời gian", h: "Bốn việc theo thứ tự: <b>nghiên cứu chương trình</b>, <b>phân tích điều kiện</b> của địa phương và trường, <b>xác định mục tiêu</b> kèm chỉ tiêu, rồi <b>xây khung thời gian</b> cho mọi môn và hoạt động. Không bắt buộc tuần nào cũng dạy một môn, không phải chia đều số tiết. Trường thiếu phòng máy có thể dồn tiết Tin học theo nửa học kì.<br><small>Tài liệu học phần dẫn Điều lệ theo Thông tư 32/2020 và định mức 17 tiết. Nay Điều lệ theo Thông tư 15/2026, định mức THPT là 18 tiết theo Thông tư 99/2026.</small>" }
      ],
      hook: { big: "Đọc chương trình, soi điều kiện, đặt mục tiêu, xếp thời gian.", h: "Khung kế hoạch cũng đi theo mạch này: căn cứ, đặc điểm, mục tiêu, khung thời gian và kế hoạch dạy học, giải pháp, tổ chức thực hiện." },
      recall: [
        { q: "Năm yêu cầu của kế hoạch giáo dục nhà trường?", a: "Đúng pháp lí; thực hiện mục tiêu chương trình; khoa học, sư phạm; phù hợp cơ sở vật chất, học sinh, đội ngũ; huy động nguồn lực.", ck: [{ n: "Pháp lí", k: ["phap li|phap ly|van ban"], need: 1 }, { n: "Mục tiêu chương trình", k: ["muc tieu"], need: 1 }, { n: "Khoa học, sư phạm", k: ["khoa hoc|su pham"], need: 1 }, { n: "Phù hợp điều kiện", k: ["co so vat chat|dieu kien|phu hop"], need: 1 }, { n: "Nguồn lực", k: ["nguon luc"], need: 1 }] },
        { q: "Bốn việc để lập khung thời gian, theo thứ tự?", a: "Nghiên cứu chương trình, phân tích điều kiện, xác định mục tiêu, xây khung thời gian.", order: true, ck: [{ n: "Đúng thứ tự bốn việc", k: ["chuong trinh", "dieu kien", "muc tieu", "thoi gian"], need: 4 }] }
      ],
      quiz: ["2.17", "2.18", "2.19", "2.20"]
    },
    {
      id: "2.5", title: "Kế hoạch của tổ chuyên môn: cấu trúc và bốn bước",
      guess: { q: "Kế hoạch của tổ Tin học do ai phê duyệt?", o: ["Tổ trưởng", "Hiệu trưởng", "Sở GDĐT"], a: 1, e: "Tổ thống nhất, tổ trưởng trình, Hiệu trưởng phê duyệt và đưa vào kế hoạch của trường." },
      ideas: [
        { t: "Phụ lục 1 có gì", h: "<b>I. Đặc điểm tình hình</b>: số lớp, số học sinh, đội ngũ, thiết bị, phòng bộ môn.<br><b>II. Kế hoạch dạy học</b>: phân phối chương trình, chuyên đề lựa chọn, kiểm tra định kì.<br><b>III. Nội dung khác</b>, nếu có.<br>Phụ lục 2 là hoạt động giáo dục: chủ đề, yêu cầu cần đạt, số tiết, thời điểm, địa điểm, chủ trì, phối hợp, điều kiện." },
        { t: "Bốn bước", h: "<b>1.</b> Phân tích đặc điểm tình hình.<br><b>2.</b> Xây dựng kế hoạch dạy học.<br><b>3.</b> Xây dựng kế hoạch tổ chức hoạt động giáo dục.<br><b>4.</b> Rà soát, thông qua tổ, trình Hiệu trưởng.<br>Các bước <b>không chạy một chiều</b>, làm bước sau có thể phải quay lại sửa bước trước. Duyệt xong, tổ trưởng phân công, từng giáo viên lập kế hoạch cá nhân." },
        { t: "Chia số tiết cho bài", h: "Lấy tỉ lệ chủ đề trong chương trình đổi ra số tiết, rồi chia cho từng bài theo <b>số lượng và mức độ yêu cầu cần đạt</b>. Bài có động từ mức cao như “viết được”, “thiết kế được” cần nhiều tiết hơn bài chỉ “nêu được”. Cuối cùng cộng lại cho khớp tổng số tiết." }
      ],
      hook: { big: "Soi tình hình, xếp dạy học, thêm hoạt động, rà và trình.", h: "Phần nào cũng trả lời một câu: học sinh của trường mình đạt yêu cầu bằng cách nào." },
      recall: [
        { q: "Bốn bước xây dựng kế hoạch giáo dục của tổ chuyên môn?", a: "Phân tích đặc điểm tình hình; xây dựng kế hoạch dạy học; xây dựng kế hoạch tổ chức hoạt động giáo dục; rà soát, thông qua tổ và trình duyệt.", ck: [{ n: "Phân tích tình hình", k: ["tinh hinh|dac diem"], need: 1 }, { n: "Kế hoạch dạy học", k: ["day hoc"], need: 1 }, { n: "Hoạt động giáo dục", k: ["hoat dong"], need: 1 }, { n: "Rà soát, thông qua", k: ["ra soat|thong qua|trinh|duyet"], need: 1 }] },
        { q: "Căn cứ chính để chia số tiết cho một bài là gì?", a: "Số lượng yêu cầu cần đạt và mức độ của từng yêu cầu, thể hiện qua động từ.", ck: [{ n: "Yêu cầu cần đạt", k: ["yeu cau can dat|yccd"], need: 1 }, { n: "Mức độ, động từ", k: ["muc do|dong tu|muc cao"], need: 1 }] }
      ],
      quiz: ["2.21", "2.22", "2.23", "2.24"]
    }
  ]
});
