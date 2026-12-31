(window.LESSONS = window.LESSONS || []).push({
  id: 1, title: "Chương trình môn Tin học",
  story: "Muốn soạn được bài thì phải biết bài đó nằm ở đâu trong chương trình. Chương này trả lời ba câu: môn Tin học dạy gì, để học sinh làm được gì, và người ta hay hiểu sai điều gì.",
  lessons: [
    {
      id: "1.1", title: "Ba mạch và bảy chủ đề",
      guess: { q: "Theo bạn, môn Tin học phổ thông chủ yếu là dạy học sinh dùng Word, Excel, PowerPoint?", o: ["Đúng, đó là phần chính", "Không, đó chỉ là một phần của một trong ba mạch"], a: 1, e: "Dùng phần mềm thuộc mạch ICT. Còn hai mạch nữa là Khoa học máy tính và Học vấn số hoá phổ thông." },
      ideas: [
        { t: "Ba mạch kiến thức", h: "Môn Tin học có ba mạch hoà vào nhau. <b>DL</b> (Học vấn số hoá phổ thông): sống an toàn, có văn hoá trong thế giới số. <b>ICT</b> (Công nghệ thông tin và truyền thông): dùng công cụ để làm ra sản phẩm. <b>CS</b> (Khoa học máy tính): hiểu nguyên lí, thuật toán, lập trình." },
        { t: "Bảy chủ đề từ A đến G", h: "<b>A</b> Máy tính và xã hội tri thức. <b>B</b> Mạng máy tính và Internet. <b>C</b> Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin. <b>D</b> Đạo đức, pháp luật và văn hoá trong môi trường số. <b>E</b> Ứng dụng tin học. <b>F</b> Giải quyết vấn đề với sự trợ giúp của máy tính. <b>G</b> Hướng nghiệp với tin học.<br><small>Tên chủ đề A đổi theo cấp: tiểu học là “Máy tính và em”, THCS là “Máy tính và cộng đồng”.</small>" },
        { t: "Lớp 10 nặng nhất là lập trình", h: "Ở lớp 10, chủ đề <b>F chiếm hơn một nửa</b> thời lượng vì có lập trình Python. Các chủ đề A, B, E mỗi chủ đề khoảng một phần mười. Nhìn tỉ lệ này là biết bài mình soạn nằm ở phần nặng hay nhẹ." }
      ],
      hook: { big: "Ba mạch DL, ICT, CS. Bảy chủ đề từ A đến G.", h: "Mẹo nhớ: DL là <b>sống</b> trong thế giới số, ICT là <b>làm</b> ra sản phẩm, CS là <b>hiểu</b> vì sao máy chạy được." },
      recall: [
        { q: "Kể tên ba mạch kiến thức của môn Tin học.", a: "DL (Học vấn số hoá phổ thông), ICT (Công nghệ thông tin và truyền thông), CS (Khoa học máy tính).", ck: [{ n: "Học vấn số hoá", k: ["dl|hoc van so"], need: 1 }, { n: "Công nghệ thông tin và truyền thông", k: ["ict|cong nghe thong tin|cntt"], need: 1 }, { n: "Khoa học máy tính", k: ["cs|khoa hoc may tinh"], need: 1 }] },
        { q: "Chủ đề F tên là gì, và vì sao đáng chú ý ở lớp 10?", a: "Giải quyết vấn đề với sự trợ giúp của máy tính. Nó chiếm hơn một nửa thời lượng lớp 10, chủ yếu là lập trình.", ck: [{ n: "Tên chủ đề F", k: ["giai quyet van de|gqvd"], need: 1 }, { n: "Chiếm hơn một nửa hoặc có lập trình", k: ["mot nua|hon nua|50|53|lap trinh|python|nhieu nhat"], need: 1 }] }
      ],
      quiz: ["1.1", "1.2", "1.7"]
    },
    {
      id: "1.2", title: "Năm phẩm chất, ba năng lực chung, năm năng lực tin học",
      guess: { q: "Năng lực tin học được kí hiệu từ NLa đến chữ nào?", o: ["NLc", "NLe", "NLg"], a: 1, e: "Có đúng năm thành phần: NLa, NLb, NLc, NLd, NLe. Đừng nhầm với bảy chủ đề A đến G." },
      ideas: [
        { t: "Phần chung cho mọi môn", h: "<b>Năm phẩm chất:</b> yêu nước, nhân ái, chăm chỉ, trung thực, trách nhiệm.<br><b>Ba năng lực chung:</b> tự chủ và tự học; giao tiếp và hợp tác; giải quyết vấn đề và sáng tạo." },
        { t: "Phần riêng của Tin học", h: "<b>NLa</b> Sử dụng và quản lí các phương tiện CNTT và truyền thông.<br><b>NLb</b> Ứng xử phù hợp trong môi trường số.<br><b>NLc</b> Giải quyết vấn đề với sự hỗ trợ của CNTT và truyền thông.<br><b>NLd</b> Ứng dụng CNTT và truyền thông trong học và tự học.<br><b>NLe</b> Hợp tác trong môi trường số." },
        { t: "Hai nhóm lấy từ hai nơi", h: "NLa, NLb, NLc lấy từ <b>nội dung bài</b>: bài nào cũng có ít nhất một. NLd, NLe lấy từ <b>cách tổ chức dạy học</b>: chỉ có khi giáo viên cho học sinh tự học hoặc hợp tác bằng công cụ số." }
      ],
      hook: { big: "a dùng, b cư xử, c giải quyết, d tự học, e hợp tác.", h: "a, b, c nhìn vào <b>bài</b>. d, e nhìn vào <b>cách dạy</b>." },
      recall: [
        { q: "Năm phẩm chất chủ yếu là gì?", a: "Yêu nước, nhân ái, chăm chỉ, trung thực, trách nhiệm.", ck: [{ n: "Đủ năm phẩm chất", k: ["yeu nuoc", "nhan ai", "cham chi", "trung thuc", "trach nhiem"], need: 5 }] },
        { q: "Ba năng lực chung là gì?", a: "Tự chủ và tự học; giao tiếp và hợp tác; giải quyết vấn đề và sáng tạo.", ck: [{ n: "Tự chủ và tự học", k: ["tu chu|tu hoc"], need: 1 }, { n: "Giao tiếp và hợp tác", k: ["giao tiep|hop tac"], need: 1 }, { n: "Giải quyết vấn đề và sáng tạo", k: ["giai quyet van de|gqvd|sang tao"], need: 1 }] },
        { q: "NLd và NLe khác NLa, NLb, NLc ở điểm nào?", a: "NLa, NLb, NLc xuất phát từ nội dung bài. NLd, NLe xuất phát từ cách tổ chức dạy học.", ck: [{ n: "a, b, c từ nội dung bài", k: ["noi dung|bai hoc|kien thuc"], need: 1 }, { n: "d, e từ cách tổ chức", k: ["to chuc|cach day|hoat dong|phuong phap"], need: 1 }] }
      ],
      quiz: ["1.3", "1.4", "1.9"]
    },
    {
      id: "1.3", title: "Thời lượng, định hướng và ba hiểu sai",
      guess: { q: "Theo chương trình đang có hiệu lực, Tin học ở lớp 10 là môn gì?", o: ["Môn bắt buộc", "Môn lựa chọn", "Hoạt động giáo dục"], a: 1, e: "Ở THPT, Tin học là môn lựa chọn, 70 tiết/năm. Phương án bắt buộc cả ba cấp mới chỉ có trong dự thảo tháng 12/2026." },
      ideas: [
        { t: "Thời lượng đang áp dụng", h: "Tiểu học (từ lớp 3) và THCS: <b>bắt buộc, 35 tiết/năm</b>. THPT: <b>môn lựa chọn, 70 tiết/năm</b>, có hai định hướng <b>Tin học ứng dụng (ICT)</b> và <b>Khoa học máy tính (CS)</b>; cụm chuyên đề học tập 35 tiết/năm cho mỗi định hướng." },
        { t: "Ba hiểu sai thường gặp", h: "Một: coi học Tin học chỉ là <b>học dùng phần mềm</b>. Hai: <b>coi nhẹ khoa học máy tính</b>. Ba: coi Tin học là <b>môn công nghệ thuần tuý</b>.<br>Ở tiểu học, “Tin học và Công nghệ” là hai phần đặt cạnh nhau trong một môn, không phải một môn tích hợp." },
        { t: "Dự thảo đang bàn", h: "Dự thảo công bố tháng 12/2026 đề xuất Tin học <b>bắt buộc ở cả ba cấp, 52 tiết/lớp/năm</b> và bỏ chia ICT, CS ở THPT, dự kiến áp dụng từ 2028-2029. Đây <b>chưa phải văn bản có hiệu lực</b>. Khi trả lời vấn đáp nhớ nói rõ hai chữ “dự thảo”." }
      ],
      hook: { big: "Đang áp dụng: 35 và 70 tiết. Con số 52 tiết mới là dự thảo.", h: "Nói 52 tiết như quy định đang có hiệu lực là sai. Luôn kèm trạng thái của văn bản." },
      recall: [
        { q: "Thời lượng môn Tin học hiện hành ở THCS và THPT?", a: "THCS 35 tiết/năm, bắt buộc. THPT 70 tiết/năm, môn lựa chọn.", ck: [{ n: "THCS 35 tiết", k: ["35"], need: 1 }, { n: "THPT 70 tiết", k: ["70"], need: 1 }, { n: "Bắt buộc ở THCS, lựa chọn ở THPT", k: ["lua chon|tu chon|bat buoc"], need: 1 }] },
        { q: "Nêu ba cách hiểu sai về môn Tin học.", a: "Coi Tin học chỉ là học dùng phần mềm; coi nhẹ khoa học máy tính; coi Tin học là môn công nghệ thuần tuý.", ck: [{ n: "Chỉ là dùng phần mềm", k: ["phan mem|word|cong cu"], need: 1 }, { n: "Coi nhẹ khoa học máy tính", k: ["khoa hoc may tinh|cs|thuat toan|lap trinh"], need: 1 }, { n: "Môn công nghệ thuần tuý", k: ["cong nghe|ki thuat|ky thuat"], need: 1 }] }
      ],
      quiz: ["1.5", "1.11", "1.14"]
    },
    {
      id: "1.4", title: "Bốn quan điểm xây dựng chương trình môn Tin học",
      guess: { q: "Chương trình không ghi tên một phần mềm bắt buộc nào. Đó là biểu hiện của quan điểm nào?", o: ["Tính mở", "Tính kế thừa", "Tính sư phạm"], a: 0, e: "Chủ đề không phụ thuộc phần cứng, phần mềm cụ thể, nên trường nào cũng chọn được thứ phù hợp với mình." },
      ideas: [
        { t: "Bốn quan điểm", h: "<b>1. Kế thừa và phát triển</b>: giữ tính hệ thống, khoa học của chương trình cũ, bớt lí thuyết nặng và phần trùng lặp, chọn lọc kinh nghiệm nước ngoài.<br><b>2. Khoa học, hiện đại, sư phạm</b>: chọn nội dung cơ bản của DL, ICT, CS; vừa sức; vừa dạy chữ vừa dạy người.<br><b>3. Thiết thực</b>: phục vụ hướng nghiệp và giáo dục STEM.<br><b>4. Mở</b>: nội dung mở và hình thức giáo dục đa dạng." },
        { t: "Đường thẳng và đồng tâm", h: "Mạch kiến thức đi <b>theo đường thẳng</b>, nghĩa là lớp sau học cái mới, và <b>đồng tâm</b>, nghĩa là gặp lại chủ đề cũ ở mức cao hơn. Ví dụ chủ đề F: lớp 6 học khái niệm thuật toán, lớp 8 lập trình trực quan, lớp 10 lập trình cơ bản." },
        { t: "Tin học và các môn khác", h: "Tin học hội tụ đủ khoa học, công nghệ, kĩ thuật và toán học, nên là chỗ nối các môn khi dạy STEM. <b>Toán</b> góp phần cho thuật toán và thống kê, <b>Ngữ văn, Ngoại ngữ</b> giúp diễn đạt và đọc tài liệu. Chiều ngược lại, Tin học cho các môn khác công cụ. Đừng chỉ nói chiều này, vì như vậy là coi môn học thuần tuý như công cụ." }
      ],
      hook: { big: "Kế thừa, khoa học, thiết thực, mở.", h: "Giữ cái tốt, chọn cái đúng, dạy cái dùng được, để ngỏ cho từng nơi." },
      recall: [
        { q: "Kể bốn quan điểm xây dựng chương trình môn Tin học.", a: "Kế thừa và phát triển; khoa học, hiện đại và sư phạm; thiết thực; mở.", ck: [{ n: "Kế thừa và phát triển", k: ["ke thua"], need: 1 }, { n: "Khoa học, hiện đại, sư phạm", k: ["khoa hoc|hien dai|su pham"], need: 1 }, { n: "Thiết thực", k: ["thiet thuc"], need: 1 }, { n: "Mở", k: ["mo"], need: 1 }] },
        { q: "Tính thiết thực thể hiện ở hai việc nào?", a: "Phục vụ định hướng nghề nghiệp và thực hiện giáo dục STEM.", ck: [{ n: "Hướng nghiệp", k: ["nghe|huong nghiep"], need: 1 }, { n: "Giáo dục STEM", k: ["stem|steam"], need: 1 }] }
      ],
      quiz: ["1.17", "1.18", "1.19"]
    },
    {
      id: "1.5", title: "Mục tiêu môn Tin học ở từng cấp",
      guess: { q: "Cấp nào đặt nặng yêu cầu làm ra sản phẩm phục vụ cộng đồng và chọn nghề?", o: ["Tiểu học", "THCS", "THPT"], a: 2, e: "THPT củng cố, nâng cao năng lực và định hướng nghề nghiệp." },
      ideas: [
        { t: "Mục tiêu chung", h: "Môn học góp phần hình thành <b>5 phẩm chất</b>, <b>3 năng lực chung</b> và trực tiếp phát triển <b>năng lực tin học</b>, thông qua ba mạch DL, ICT, CS." },
        { t: "Tiểu học, THCS, THPT", h: "<b>Tiểu học, làm quen</b>: bước đầu có tư duy giải quyết vấn đề, tạo sản phẩm số đơn giản, biết giữ sức khoẻ khi dùng máy.<br><b>THCS, hoàn thiện ở mức cơ bản</b>: học thuật toán, lập trình trực quan, chia nhỏ vấn đề, hiểu quy định và đạo đức khi dùng mạng, nhận biết ngành nghề.<br><b>THPT, củng cố và nâng cao</b>: thiết kế thuật toán, tuân thủ pháp luật, làm sản phẩm có ích cho cộng đồng, chọn hướng nghề." },
        { t: "Dùng khi soạn bài", h: "So mục tiêu bài với cấp học để không đặt quá sức. Cùng là chương trình máy tính, học sinh tiểu học <b>chạy thử</b> được là đạt, còn học sinh THPT phải <b>viết và kiểm tra</b> được." }
      ],
      hook: { big: "Tiểu học làm quen, THCS cơ bản, THPT nâng cao và chọn nghề.", h: "Mỗi cấp một chữ khoá. Từ chữ khoá suy ra sản phẩm học sinh cần làm được." },
      recall: [
        { q: "Mỗi cấp học, môn Tin học đặt mục tiêu gì? Nói một ý cho mỗi cấp.", a: "Tiểu học làm quen, tạo sản phẩm số đơn giản. THCS phát triển và hoàn thiện ở mức cơ bản. THPT củng cố, nâng cao và định hướng nghề nghiệp.", ck: [{ n: "Tiểu học: làm quen, đơn giản", k: ["lam quen|don gian|ban dau"], need: 1 }, { n: "THCS: mức cơ bản", k: ["co ban|lap trinh truc quan"], need: 1 }, { n: "THPT: nâng cao, nghề nghiệp", k: ["nang cao|nghe"], need: 1 }] },
        { q: "Mục tiêu chung của môn gồm những gì?", a: "Góp phần hình thành 5 phẩm chất, 3 năng lực chung và trực tiếp phát triển năng lực tin học qua ba mạch DL, ICT, CS.", ck: [{ n: "5 phẩm chất", k: ["pham chat"], need: 1 }, { n: "3 năng lực chung", k: ["nang luc chung"], need: 1 }, { n: "Năng lực tin học", k: ["nang luc tin hoc|nang luc dac thu"], need: 1 }] }
      ],
      quiz: ["1.20", "1.21", "1.22"]
    },
    {
      id: "1.6", title: "Biểu hiện năng lực chung và yêu cầu từng cấp",
      guess: { q: "Năng lực tin học nào gắn trực tiếp với năng lực chung “tự chủ và tự học”?", o: ["NLa", "NLc", "NLd"], a: 2, e: "NLd là ứng dụng CNTT và truyền thông trong học và tự học." },
      ideas: [
        { t: "Ba cặp đi với nhau", h: "<b>NLd</b> với tự chủ và tự học.<br><b>NLe</b> với giao tiếp và hợp tác.<br><b>NLc</b> với giải quyết vấn đề và sáng tạo.<br>Nhờ ba cặp này, khi viết mục tiêu năng lực chung bạn chỉ ra được nó nằm ở việc nào trong bài." },
        { t: "Biểu hiện để viết cho cụ thể", h: "<b>Tự chủ và tự học</b> có 6 biểu hiện: tự lực; tự khẳng định, bảo vệ quyền và nhu cầu chính đáng; tự điều chỉnh tình cảm, thái độ, hành vi; thích ứng; định hướng nghề nghiệp; tự học, tự hoàn thiện.<br><b>Giao tiếp và hợp tác</b> có 8 biểu hiện, hay dùng nhất là xác định trách nhiệm của mình, tổ chức và thuyết phục người khác, đánh giá hoạt động nhóm.<br><b>Giải quyết vấn đề và sáng tạo</b> có 6 biểu hiện: nhận ra ý tưởng mới; phát hiện, làm rõ vấn đề; hình thành, triển khai ý tưởng; đề xuất, lựa chọn giải pháp; thiết kế, tổ chức hoạt động; tư duy độc lập." },
        { t: "Yêu cầu cần đạt theo cấp", h: "<b>Tiểu học</b>: dùng máy tính để vui chơi, học tập, có nền nếp ban đầu.<br><b>THCS</b>: đủ kiến thức cơ bản để hoà nhập xã hội số, làm được sản phẩm số.<br><b>THPT</b>: có <b>yêu cầu chung</b> cho mọi học sinh học môn này, cộng <b>yêu cầu bổ sung</b> riêng cho định hướng ICT hoặc CS, ví dụ ICT dùng thành thạo phần mềm thiết kế, CS chọn cấu trúc dữ liệu và xây dựng thuật toán." }
      ],
      hook: { big: "d tự học, e hợp tác, c giải quyết vấn đề.", h: "Các thành phần chỉ tách nhau tương đối. Đừng cho rằng một hoạt động chỉ rèn đúng một thành phần." },
      recall: [
        { q: "Nối NLc, NLd, NLe với ba năng lực chung.", a: "NLc với giải quyết vấn đề và sáng tạo, NLd với tự chủ và tự học, NLe với giao tiếp và hợp tác.", ck: [{ n: "NLc: giải quyết vấn đề", k: ["giai quyet van de|gqvd"], need: 1 }, { n: "NLd: tự học", k: ["tu hoc|tu chu"], need: 1 }, { n: "NLe: hợp tác", k: ["hop tac"], need: 1 }] },
        { q: "Yêu cầu cần đạt về năng lực tin học ở THPT gồm mấy phần?", a: "Hai phần: yêu cầu chung cho mọi học sinh và yêu cầu bổ sung theo định hướng ICT hoặc CS.", ck: [{ n: "Yêu cầu chung", k: ["chung"], need: 1 }, { n: "Bổ sung theo ICT, CS", k: ["bo sung|rieng|dinh huong|ict|cs"], need: 1 }] }
      ],
      quiz: ["1.23", "1.24", "1.25"]
    },
    {
      id: "1.7", title: "Cách đọc phần nội dung giáo dục",
      guess: { q: "Muốn biết lớp 8 phải đạt gì ở chủ đề E, mở bảng nào?", o: ["Bảng nội dung toàn cấp", "Bảng yêu cầu cần đạt của lớp 8"], a: 1, e: "Bảng toàn cấp chỉ cho biết tên nội dung. Mức độ phải đạt nằm ở bảng của từng lớp." },
      ideas: [
        { t: "Hai kiểu bảng", h: "<b>Bảng toàn cấp</b>: hàng là chủ đề, cột là lớp, dùng để nhìn mạch đi từ lớp dưới lên lớp trên.<br><b>Bảng từng lớp</b>: một bên là <b>yêu cầu cần đạt</b>, một bên là <b>nội dung</b>, dùng để soạn bài.<br>Ví dụ chủ đề B ở THCS chỉ có ở lớp 6, chủ đề G ở THCS chỉ có ở lớp 8 và 9." },
        { t: "Yêu cầu cần đạt là tâm", h: "Chủ đề nội dung, phương pháp, cách đánh giá, sách giáo khoa và chuyên đề đều phải <b>đối chiếu về yêu cầu cần đạt</b>. Sách có thể đổi, ví dụ có thể đổi, yêu cầu cần đạt thì phải đủ." },
        { t: "Chủ đề kéo theo năng lực nào", h: "<b>A</b>: trực tiếp NLa, NLe.<br><b>B</b>: trực tiếp NLa, NLb, NLe.<br><b>C</b>: trực tiếp NLc, NLe.<br>Các năng lực còn lại được góp phần. Sơ đồ trong bài giảng xếp <b>D</b> cạnh NLb và <b>F</b> cạnh NLc. Đây là gợi ý, năng lực ghi trong bài vẫn phải dựa vào việc học sinh làm." }
      ],
      hook: { big: "Bảng cấp để nhìn mạch, bảng lớp để soạn bài.", h: "Năm năng lực, ba mạch, bảy chủ đề hoà vào nhau, yêu cầu cần đạt ở giữa." },
      recall: [
        { q: "Hai bảng nội dung trong chương trình khác nhau thế nào?", a: "Bảng toàn cấp xếp chủ đề theo lớp để thấy mạch nội dung. Bảng từng lớp ghi yêu cầu cần đạt và nội dung để soạn bài.", ck: [{ n: "Bảng toàn cấp: chủ đề theo lớp", k: ["toan cap|ca cap|mach"], need: 1 }, { n: "Bảng từng lớp: yêu cầu cần đạt", k: ["yeu cau can dat|yccd"], need: 1 }] },
        { q: "Những gì phải đối chiếu về yêu cầu cần đạt? Kể ít nhất ba.", a: "Nội dung, phương pháp dạy học, đánh giá, sách giáo khoa và học liệu, chuyên đề học tập.", ck: [{ n: "Ít nhất ba thứ", k: ["noi dung|chu de", "phuong phap", "danh gia", "sach|sgk|hoc lieu", "chuyen de"], need: 3 }] }
      ],
      quiz: ["1.26", "1.27", "1.28"]
    },
    {
      id: "1.8", title: "Chuyên đề, thiết bị và phòng thực hành",
      guess: { q: "Ở THPT, trong giờ thực hành cần tối thiểu mấy học sinh một máy?", o: ["1 học sinh", "2 học sinh", "3 học sinh"], a: 0, e: "THPT 1 học sinh/máy, THCS 2 học sinh/máy, tiểu học 3 học sinh/máy." },
      ideas: [
        { t: "Cụm chuyên đề 35 tiết", h: "Mỗi lớp THPT có <b>3 chuyên đề: 10 + 10 + 15 tiết</b>, làm riêng cho ICT và CS.<br><b>ICT</b>: lớp 10 văn bản, trình chiếu, bảng tính; lớp 11 vẽ trang trí, phim hoạt hình, chỉnh ảnh; lớp 12 quản lí dự án, bảo vệ dữ liệu, phân tích dữ liệu.<br><b>CS</b>: lớp 10 robot giáo dục; lớp 11 đệ quy, chia để trị, duyệt; lớp 12 kiểu dữ liệu tuyến tính, cây tìm kiếm nhị phân, đồ thị." },
        { t: "Thời lượng chỉ là tham khảo", h: "Tỉ lệ phần trăm cho từng chủ đề là <b>phương án gợi ý</b>, giáo viên được sắp xếp miễn là hợp lí và đủ yêu cầu cần đạt. Phần thực hành khoảng <b>35%</b> ở tiểu học, <b>40%</b> ở THCS, <b>50%</b> với định hướng ICT và <b>35%</b> với CS." },
        { t: "Thiết bị và phần mềm", h: "Số máy tối thiểu: tiểu học <b>1 máy/3 học sinh</b>, THCS <b>1 máy/2</b>, THPT <b>1 máy/1</b>. Máy có mạng LAN và Internet. Chuyên đề robot cần ít nhất 1 robot cho nhóm tối đa 8 học sinh. Phần mềm phải <b>có bản quyền, mã nguồn mở hoặc miễn phí</b>. Phòng máy cần nội quy." }
      ],
      hook: { big: "Chuyên đề 10 + 10 + 15. Máy 3, 2, 1.", h: "Tiểu học ba em một máy, THCS hai em, THPT mỗi em một máy." },
      recall: [
        { q: "Cụm chuyên đề Tin học mỗi lớp THPT có bao nhiêu tiết, chia thế nào?", a: "35 tiết, chia thành ba chuyên đề 10, 10 và 15 tiết.", ck: [{ n: "35 tiết", k: ["35"], need: 1 }, { n: "10, 10, 15", k: ["10", "15"], need: 2 }] },
        { q: "Số học sinh trên một máy ở ba cấp?", a: "Tiểu học 3 học sinh, THCS 2 học sinh, THPT 1 học sinh một máy.", ck: [{ n: "Tiểu học 3", k: ["3|ba"], need: 1 }, { n: "THCS 2", k: ["2|hai"], need: 1 }, { n: "THPT 1", k: ["1|mot|moi em"], need: 1 }] }
      ],
      quiz: ["1.29", "1.30", "1.31"]
    },
    {
      id: "1.9", title: "Chương trình tổng thể: năm quan điểm, hai giai đoạn",
      guess: { q: "Giai đoạn giáo dục cơ bản kéo dài tới hết lớp mấy?", o: ["Lớp 5", "Lớp 9", "Lớp 12"], a: 1, e: "Lớp 1 đến lớp 9 là giáo dục cơ bản, lớp 10 đến lớp 12 là định hướng nghề nghiệp." },
      ideas: [
        { t: "Năm quan điểm, nói gọn", h: "<b>1.</b> Chương trình là căn cứ quản lí chất lượng và là cam kết của Nhà nước.<br><b>2.</b> Dựa trên chủ trương đổi mới, kế thừa chương trình cũ và tiếp thu nước ngoài.<br><b>3.</b> Phát triển phẩm chất, năng lực; <b>tích hợp cao ở lớp dưới, phân hoá dần ở lớp trên</b>.<br><b>4.</b> Kết nối giữa các lớp, các cấp và liên thông với mầm non, nghề, đại học.<br><b>5.</b> Theo hướng mở: có phần cốt lõi bắt buộc, phần còn lại trao quyền cho địa phương và nhà trường." },
        { t: "Hai giai đoạn", h: "<b>Giáo dục cơ bản</b>, lớp 1 đến 9.<br><b>Định hướng nghề nghiệp</b>, lớp 10 đến 12: học sinh chọn <b>4 môn lựa chọn</b> và <b>3 cụm chuyên đề của 3 môn</b>.<br>Mỗi năm có 35 tuần thực học. Tiết tiểu học 35 phút, tiết trung học 45 phút." },
        { t: "Phương pháp và đánh giá", h: "Học sinh hoạt động theo ba dạng: <b>khám phá</b>, <b>luyện tập</b>, <b>thực hành</b>. Giáo viên tổ chức và hướng dẫn. Căn cứ đánh giá là <b>yêu cầu cần đạt</b>, đối tượng đánh giá là <b>cả sản phẩm lẫn quá trình</b>, kết hợp định tính và định lượng." }
      ],
      hook: { big: "Lớp dưới tích hợp, lớp trên phân hoá. Mốc chuyển là lớp 10.", h: "Cơ bản tới lớp 9, hướng nghiệp từ lớp 10." },
      recall: [
        { q: "Chương trình GDPT chia làm hai giai đoạn nào?", a: "Giáo dục cơ bản từ lớp 1 đến lớp 9 và giáo dục định hướng nghề nghiệp từ lớp 10 đến lớp 12.", ck: [{ n: "Cơ bản, tới lớp 9", k: ["co ban"], need: 1 }, { n: "Định hướng nghề nghiệp, từ lớp 10", k: ["nghe"], need: 1 }] },
        { q: "Chương trình có tính mở, vậy phần nào thống nhất, phần nào trao quyền?", a: "Thống nhất nội dung cốt lõi, bắt buộc trong cả nước. Trao quyền cho địa phương và nhà trường chọn, bổ sung nội dung và triển khai kế hoạch.", ck: [{ n: "Cốt lõi, bắt buộc thống nhất", k: ["cot loi|bat buoc|thong nhat"], need: 1 }, { n: "Trao quyền địa phương, nhà trường", k: ["dia phuong|nha truong|giao vien"], need: 1 }] }
      ],
      quiz: ["1.32", "1.33", "1.34"]
    }
  ]
});
