(window.LESSONS = window.LESSONS || []).push({
  id: 4, title: "Tiến trình dạy học",
  story: "Một tiết học hay giống một bộ phim: mở đầu gây tò mò, giữa phim có nút thắt, cuối phim người xem tự rút ra điều gì đó. Bốn hoạt động và bốn bước giúp bạn viết ra kịch bản ấy.",
  lessons: [
    {
      id: "4.1", title: "Bốn hoạt động",
      guess: { q: "Hoạt động nào chiếm phần chính để học sinh có được kiến thức mới?", o: ["Khởi động", "Hình thành kiến thức mới", "Vận dụng"], a: 1, e: "Khởi động chỉ mở vấn đề, vận dụng thì gắn với thực tiễn sau khi đã học." },
      ideas: [
        { t: "Bốn hoạt động", h: "<b>1. Khởi động</b> (xác định vấn đề, nhiệm vụ học tập).<br><b>2. Hình thành kiến thức mới</b>.<br><b>3. Luyện tập</b>.<br><b>4. Vận dụng</b>." },
        { t: "Khởi động phải đủ hai ý", h: "Ý một: học sinh <b>hứng thú, có tâm thế</b>. Ý hai, quan trọng hơn: học sinh <b>xác định được nội dung bài học</b>, và phải gọi tên cụ thể.<br>Viết “Học sinh hứng thú…”, đừng viết “Tạo hứng thú cho học sinh” vì đó là mục tiêu của giáo viên." },
        { t: "Cộng lại phải đủ", h: "Gộp mục tiêu các hoạt động phải <b>lớn hơn hoặc bằng</b> mục tiêu của bài. Lớn hơn vì có thêm hứng thú, củng cố, mở rộng. Thiếu một mục tiêu nào là bài bị hở." }
      ],
      hook: { big: "Khởi động, Hình thành, Luyện tập, Vận dụng.", h: "Mục tiêu và nội dung đều lấy <b>học sinh</b> làm chủ thể." },
      recall: [
        { q: "Kể bốn hoạt động theo thứ tự.", a: "Khởi động, hình thành kiến thức mới, luyện tập, vận dụng.", ck: [{ n: "Đủ bốn hoạt động, đúng thứ tự", k: ["khoi dong|mo dau|xac dinh van de", "hinh thanh|kien thuc", "luyen tap", "van dung"], need: 4 }], order: true },
        { q: "Mục tiêu của hoạt động khởi động gồm hai ý nào?", a: "Học sinh hứng thú, có tâm thế vào bài; học sinh xác định được nội dung bài học.", ck: [{ n: "Hứng thú, tâm thế", k: ["hung thu|tam the"], need: 1 }, { n: "Xác định nội dung bài học", k: ["xac dinh|noi dung bai|van de"], need: 1 }] }
      ],
      quiz: ["4.1", "4.4", "4.9"]
    },
    {
      id: "4.2", title: "Mục tiêu, Nội dung, Sản phẩm phải khớp",
      guess: { q: "Nội dung yêu cầu học sinh vẽ sơ đồ tư duy. Sản phẩm là gì?", o: ["Câu trả lời miệng của học sinh", "Sơ đồ tư duy của học sinh", "Học sinh hiểu bài"], a: 1, e: "Sản phẩm là kết quả của đúng việc đã giao." },
      ideas: [
        { t: "Bốn mục của mỗi hoạt động", h: "<b>a) Mục tiêu</b>, <b>b) Nội dung</b>, <b>c) Sản phẩm</b>, <b>d) Tổ chức thực hiện</b>. Đọc từ trên xuống phải thấy một mạch." },
        { t: "Công thức viết Nội dung", h: "<b>Học sinh + hình thức + hành động + để làm gì.</b> Ví dụ: “Học sinh làm việc cặp đôi, đọc SGK trang 88, trả lời câu hỏi: khi nào dùng else?”. Ghi hẳn câu hỏi ra, đừng viết “trả lời câu hỏi trong SGK”." },
        { t: "Sản phẩm có dự kiến", h: "Ghi đáp án và một bảng hai cột: <b>dự kiến câu trả lời của học sinh</b> và <b>cách xử lí của giáo viên</b>, gồm cả trường hợp đúng, sai và “em không biết”. Với câu sai thì gợi ý, không đọc ngay đáp án." }
      ],
      hook: { big: "Giao việc gì thì nhận lại sản phẩm đó.", h: "Hỏi thì nhận câu trả lời, giao phiếu thì nhận phiếu đã hoàn thành." },
      recall: [
        { q: "Công thức viết mục Nội dung của một hoạt động?", a: "Học sinh + hình thức (cá nhân, cặp, nhóm) + hành động + để làm gì.", ck: [{ n: "Học sinh là chủ thể", k: ["hoc sinh|hs"], need: 1 }, { n: "Hình thức", k: ["hinh thuc|ca nhan|cap|nhom"], need: 1 }, { n: "Hành động", k: ["hanh dong|doc|xem|lam|quan sat"], need: 1 }, { n: "Mục đích", k: ["lam gi|muc dich|tra loi|de"], need: 1 }] },
        { q: "Bốn mục a, b, c, d của mỗi hoạt động?", a: "Mục tiêu, Nội dung, Sản phẩm, Tổ chức thực hiện.", ck: [{ n: "Đủ bốn mục, đúng thứ tự", k: ["muc tieu", "noi dung", "san pham", "to chuc"], need: 4 }], order: true }
      ],
      quiz: ["4.2", "4.6", "4.12"]
    },
    {
      id: "4.3", title: "Bốn bước tổ chức thực hiện",
      guess: { q: "Ở bước Báo cáo, thảo luận, câu nào viết tốt hơn?", o: ["Giáo viên mời đại diện một số nhóm trình bày", "Mời một nhóm làm tốt và một nhóm còn sai để cả lớp so sánh"], a: 1, e: "Câu sau có ý đồ sư phạm: mời ai và vì sao." },
      ideas: [
        { t: "Bốn bước", h: "<b>1. Chuyển giao nhiệm vụ</b> (giáo viên).<br><b>2. Thực hiện nhiệm vụ</b> (học sinh).<br><b>3. Báo cáo, thảo luận</b> (học sinh).<br><b>4. Kết luận, nhận định</b> (giáo viên)." },
        { t: "Viết cho gọn", h: "Bước 1 ghi cách chia nhóm và giao nhiệm vụ “như phần Nội dung”. Bước 2 ghi việc học sinh làm và <b>gợi ý cụ thể</b> khi các em vướng. Không cần những câu như “học sinh lắng nghe”." },
        { t: "Hai chỗ hay mất điểm", h: "Bước 3 phải nêu <b>mấy nhóm, nhóm nào, vì sao</b>. Bước 4 chỉ ghi <b>ý chốt kiến thức</b>, không chép nguyên lời giảng trong ngoặc kép. Cũng nhớ tính giờ: 5 phút không thể có bốn nhiệm vụ." }
      ],
      hook: { big: "Giao, Làm, Báo cáo, Chốt.", h: "Thầy giao, trò làm, trò báo cáo, thầy chốt." },
      recall: [
        { q: "Bốn bước tổ chức thực hiện một hoạt động?", a: "Chuyển giao nhiệm vụ, thực hiện nhiệm vụ, báo cáo thảo luận, kết luận nhận định.", ck: [{ n: "Đủ bốn bước, đúng thứ tự", k: ["chuyen giao|giao nhiem vu|giao", "thuc hien|lam", "bao cao|thao luan", "ket luan|nhan dinh|chot"], need: 4 }], order: true },
        { q: "Ở bước báo cáo, ý đồ sư phạm là gì?", a: "Nêu rõ mời mấy nhóm, nhóm nào và vì sao chọn, ví dụ một nhóm tốt và một nhóm chưa hoàn thành.", ck: [{ n: "Mời ai", k: ["nhom nao|may nhom|moi ai|nhom tot|mot nhom|chon"], need: 1 }, { n: "Vì sao", k: ["vi sao|li do|ly do|so sanh|tai sao|chua hoan thanh|khac biet"], need: 1 }] }
      ],
      quiz: ["4.3", "4.7", "4.14"]
    },
    {
      id: "4.4", title: "Kế hoạch bài dạy là gì, sáu yêu cầu",
      guess: { q: "Lên lớp thấy học sinh chưa hiểu, giáo viên đổi hoạt động khác với kế hoạch. Như vậy có sai không?", o: ["Sai, phải làm đúng kế hoạch", "Không, kế hoạch cần cẩn thận nhưng linh hoạt"], a: 1, e: "Kế hoạch là bản hướng dẫn, không phải công thức cố định." },
      ideas: [
        { t: "Bản kịch bản của riêng bạn", h: "Kế hoạch bài dạy là <b>kịch bản lên lớp</b> của giáo viên cho một bài hoặc chủ đề. Nó mang dấu ấn cá nhân, không có một khuôn duy nhất cho mọi người. Dù vậy vẫn cần thống nhất vài điểm cốt lõi: cách viết mục tiêu, bốn mục của hoạt động, bốn bước tổ chức." },
        { t: "Nó giúp gì", h: "Tạo môi trường học tốt hơn, cho giáo viên <b>tự tin</b>, <b>giới hạn nội dung</b> để không lan man, dùng được kiến thức học sinh đã có, rèn kĩ năng dạy và <b>dùng thời gian hiệu quả</b>." },
        { t: "Sáu yêu cầu", h: "<b>1.</b> Chuẩn bị cẩn thận mà linh hoạt.<br><b>2.</b> Đáp ứng yêu cầu cần đạt của chương trình.<br><b>3.</b> Đủ tiến trình hoạt động.<br><b>4.</b> Đa dạng hình thức, phương pháp, kĩ thuật và cách đánh giá.<br><b>5.</b> Giáo viên chủ đạo, học sinh tích cực.<br><b>6.</b> Hợp với thiết bị, học liệu và điều kiện của trường." }
      ],
      hook: { big: "Linh hoạt, đúng chuẩn, đủ bước, đa dạng, trò làm, vừa điều kiện.", h: "Sáu cụm ngắn ứng với sáu yêu cầu. Đa dạng không có nghĩa là nhồi thật nhiều phương pháp vào một bài." },
      recall: [
        { q: "Kể ít nhất bốn trong sáu yêu cầu của kế hoạch bài dạy.", a: "Cẩn thận mà linh hoạt; đáp ứng yêu cầu cần đạt; đủ tiến trình hoạt động; đa dạng phương pháp và đánh giá; phát huy tính tích cực của học sinh; phù hợp thiết bị và điều kiện.", ck: [{ n: "Ít nhất bốn yêu cầu", k: ["linh hoat|can than", "yeu cau can dat|muc tieu|chuong trinh", "tien trinh|chuoi hoat dong", "da dang", "tich cuc|chu dao", "thiet bi|dieu kien|hoc lieu"], need: 4 }] },
        { q: "Kế hoạch bài dạy mang lại lợi ích gì cho giáo viên? Kể ít nhất hai.", a: "Tự tin hơn, giới hạn đúng nội dung, sử dụng thời gian hiệu quả, phát triển kĩ năng dạy học.", ck: [{ n: "Ít nhất hai lợi ích", k: ["tu tin", "gioi han|khong lan man|noi dung", "thoi gian", "ki nang|ky nang", "moi truong"], need: 2 }] }
      ],
      quiz: ["4.17", "4.18", "4.19", "4.20"]
    },
    {
      id: "4.5", title: "Bốn bước soạn và những lưu ý khi trình bày",
      guess: { q: "Một bài dạy trong kế hoạch có bắt buộc gói trong một tiết không?", o: ["Có, mỗi bài một tiết", "Không, có thể nhiều tiết"], a: 1, e: "Bài có thể kéo dài nhiều tiết để đủ thời gian cho từng hoạt động." },
      ideas: [
        { t: "Bốn bước soạn", h: "<b>1.</b> Xác định mục tiêu bài dạy.<br><b>2.</b> Xác định chuỗi hoạt động và mục tiêu từng hoạt động.<br><b>3.</b> Xây dựng từng hoạt động cụ thể.<br><b>4.</b> Hoàn thiện, rà soát.<br>Bước 2 là cầu nối: nhìn tổng thể để không bỏ sót mục tiêu nào, chọn nội dung trọng tâm, định hướng phương pháp và chia thời lượng." },
        { t: "Bước 4 rà cái gì", h: "Mục tiêu đã phủ đủ yêu cầu cần đạt chưa. Tổng thời gian có khớp không. Phương pháp, phương tiện, cách đánh giá có hợp với mục tiêu không. Có <b>phương án dự phòng</b> khi mất mạng, thiếu máy không. Dạy xong một lớp thì <b>rút kinh nghiệm</b>, sửa cho lớp sau." },
        { t: "Bốn lưu ý trình bày", h: "Không ghi <b>lời nói</b> của giáo viên, hãy tả việc làm: giao, quan sát, gợi ý, nhận xét.<br>Vận dụng chỉ làm ở bài phù hợp, <b>chủ yếu giao ngoài giờ</b>.<br>Đánh giá thường xuyên viết sẵn trong kế hoạch: hỏi đáp, viết, thực hành, thuyết trình, sản phẩm.<br>Chấm điểm thì phải <b>báo tiêu chí trước</b> cho học sinh." }
      ],
      hook: { big: "Mục tiêu, chuỗi, từng hoạt động, rà lại.", h: "Đừng nhảy ngay vào bước 3. Viết hoạt động trước khi có chuỗi rất dễ thừa hoặc sót mục tiêu." },
      recall: [
        { q: "Bốn bước xây dựng kế hoạch bài dạy, theo thứ tự?", a: "Xác định mục tiêu; xác định chuỗi hoạt động; xây dựng từng hoạt động cụ thể; hoàn thiện và rà soát.", order: true, ck: [{ n: "Đúng thứ tự bốn bước", k: ["muc tieu", "chuoi", "cu the|tung hoat dong", "hoan thien|ra soat|ra lai"], need: 4 }] },
        { q: "Trước khi cho điểm một sản phẩm, giáo viên phải làm gì?", a: "Thông báo trước cho học sinh về tiêu chí đánh giá.", ck: [{ n: "Báo trước", k: ["truoc|thong bao|bao cho"], need: 1 }, { n: "Tiêu chí", k: ["tieu chi|rubric|bang kiem"], need: 1 }] }
      ],
      quiz: ["4.21", "4.22", "4.23", "4.24"]
    }
  ]
});
