(window.LESSONS = window.LESSONS || []).push({
  id: 3, title: "Cấu trúc KHBD và cách viết mục tiêu",
  story: "Mục tiêu là xương sống của kế hoạch bài dạy và cũng là phần bị trừ điểm nhiều nhất. Nắm được chương này thì trả lời được phần lớn câu hỏi vấn đáp về chính bài của mình.",
  lessons: [
    {
      id: "3.1", title: "Khung một kế hoạch bài dạy",
      guess: { q: "Khung kế hoạch bài dạy theo Phụ lục 4 gồm mấy mục lớn?", o: ["Hai", "Ba", "Năm"], a: 1, e: "Mục tiêu; Thiết bị dạy học và học liệu; Tiến trình dạy học." },
      ideas: [
        { t: "Ba mục lớn", h: "<b>I. Mục tiêu</b>: kiến thức, năng lực, phẩm chất.<br><b>II. Thiết bị dạy học và học liệu</b>.<br><b>III. Tiến trình dạy học</b>: bốn hoạt động.<br>Phiếu học tập, đáp án, tiêu chí đánh giá để ở phụ lục." },
        { t: "Bốn bước xây dựng", h: "Bước 1: <b>xác định mục tiêu</b>. Bước 2: xác định <b>chuỗi hoạt động</b> và mục tiêu từng hoạt động. Bước 3: <b>thiết kế từng hoạt động</b> cụ thể. Bước 4: rà soát, <b>hoàn thiện</b>." },
        { t: "Mục thiết bị: phép thử dạy thay", h: "Tự hỏi: người khác cầm bản này có dạy thay được không? Vì thế phải ghi rõ <b>sách nào, trang nào</b>, phần mềm <b>phiên bản mấy</b>, video và slide có <b>đường link</b>, phiếu học tập nằm ở <b>phụ lục số mấy</b>." }
      ],
      hook: { big: "Mục tiêu, Thiết bị, Tiến trình. Người khác cầm lên là dạy được.", h: "Thứ tự làm: mục tiêu trước, hoạt động sau." },
      recall: [
        { q: "Ba mục lớn của kế hoạch bài dạy?", a: "Mục tiêu; Thiết bị dạy học và học liệu; Tiến trình dạy học.", ck: [{ n: "Mục tiêu", k: ["muc tieu"], need: 1 }, { n: "Thiết bị, học liệu", k: ["thiet bi|hoc lieu"], need: 1 }, { n: "Tiến trình", k: ["tien trinh|hoat dong"], need: 1 }] },
        { q: "Bốn bước xây dựng kế hoạch bài dạy?", a: "Xác định mục tiêu; xác định chuỗi hoạt động và mục tiêu từng hoạt động; thiết kế từng hoạt động; rà soát, hoàn thiện.", ck: [{ n: "Xác định mục tiêu", k: ["muc tieu"], need: 1 }, { n: "Chuỗi hoạt động", k: ["chuoi|hoat dong"], need: 1 }, { n: "Hoàn thiện", k: ["hoan thien|ra soat|chinh sua"], need: 1 }] }
      ],
      quiz: ["3.1", "3.2", "3.8"]
    },
    {
      id: "3.2", title: "Động từ đo được",
      guess: { q: "Mục tiêu nào viết đạt?", o: ["Hiểu được câu lệnh rẽ nhánh", "Giải thích được ý nghĩa của câu lệnh rẽ nhánh", "Nắm vững câu lệnh rẽ nhánh"], a: 1, e: "“Giải thích được” thì kiểm tra được ngay: yêu cầu học sinh giải thích. “Hiểu”, “nắm” thì không quan sát được." },
      ideas: [
        { t: "Vì sao không viết “biết, hiểu, nắm”", h: "Không ai nhìn thấy học sinh đang “hiểu”. Chỉ thấy các em <b>nêu, giải thích, so sánh, viết được chương trình</b>. Mục tiêu dùng động từ quan sát được thì mới đánh giá được." },
        { t: "Thay bằng gì", h: "<b>Nhận biết:</b> nêu, kể tên, nhận ra, chỉ ra.<br><b>Thông hiểu:</b> giải thích, phân biệt, mô tả, so sánh, lấy ví dụ.<br><b>Vận dụng:</b> sử dụng, viết, thiết kế, tạo, giải quyết.<br>Tra thêm bảng động từ ở cuối Chương trình môn Tin học 2018." },
        { t: "Bắc giàn giáo", h: "Sách thường chỉ ghi mức cao nhất. Hãy tách ra: <b>nhận biết</b> cấu trúc lệnh rẽ nhánh, rồi <b>giải thích</b> ý nghĩa, rồi mới <b>sử dụng</b> để giải bài toán. Có đủ bậc thì học sinh leo được, đề kiểm tra cũng đủ mức." }
      ],
      hook: { big: "Không đo được thì không phải mục tiêu.", h: "Thử bằng câu hỏi: “Tôi ra đề kiểm tra điều này kiểu gì?” Không ra được thì đổi động từ." },
      recall: [
        { q: "Vì sao không dùng “biết, hiểu, nắm” trong mục tiêu?", a: "Vì đó là những trạng thái không quan sát, không đo và không đánh giá được. Cần thay bằng động từ hành động.", ck: [{ n: "Không đo, không đánh giá được", k: ["khong do|khong danh gia|khong quan sat|khong kiem tra|kho danh gia|kho do"], need: 1 }] },
        { q: "Cho ví dụ động từ mức nhận biết, thông hiểu, vận dụng.", a: "Nhận biết: nêu, kể tên. Thông hiểu: giải thích, phân biệt. Vận dụng: sử dụng, viết, thiết kế.", ck: [{ n: "Nhận biết", k: ["neu|ke ten|ke|nhan ra|chi ra|liet ke|phat bieu"], need: 1 }, { n: "Thông hiểu", k: ["giai thich|phan biet|mo ta|so sanh|trinh bay|lay vi du"], need: 1 }, { n: "Vận dụng", k: ["su dung|viet|thiet ke|tao|giai quyet|lap trinh|ap dung"], need: 1 }] }
      ],
      quiz: ["3.3", "3.9", "3.12"]
    },
    {
      id: "3.3", title: "Phân biệt NLa với NLc",
      guess: { q: "“Nhận diện được các công cụ vẽ trong phần mềm Inkscape” thuộc năng lực nào?", o: ["NLa", "NLc", "NLe"], a: 0, e: "Mới nhận ra công cụ thì là NLa. Dùng phối hợp công cụ để làm ra sản phẩm mới là NLc." },
      ideas: [
        { t: "Ranh giới", h: "<b>NLa</b>: nhận biết giao diện, công cụ, cú pháp, công dụng câu lệnh.<br><b>NLc</b>: <b>phối hợp</b> công cụ hay câu lệnh để <b>giải quyết một bài toán</b> hoặc tạo ra sản phẩm." },
        { t: "Năm bước viết năng lực tin học", h: "1. Lấy yêu cầu cần đạt, mục tiêu của bài. 2. Xem bài thuộc chủ đề nào. 3. Đối chiếu với biểu hiện NLa, NLb, NLc trong chương trình. 4. Chọn thêm NLd hoặc NLe nếu có hoạt động tương ứng. 5. Đổi các động từ không đo được." },
        { t: "Chọn bao nhiêu là vừa", h: "Khoảng <b>ba năng lực thành phần</b>: một hoặc hai trong NLa, NLb, NLc, cộng một trong NLd, NLe. Liệt kê hết a tới e mà không có hoạt động là lỗi." }
      ],
      hook: { big: "Nhận ra công cụ là a. Dùng công cụ giải bài toán là c.", h: "Ghi năng lực nào thì phải chỉ ra được hoạt động thể hiện năng lực đó." },
      recall: [
        { q: "Phân biệt NLa và NLc bằng một ví dụ lập trình.", a: "Nhận biết cú pháp câu lệnh rẽ nhánh là NLa. Dùng câu lệnh rẽ nhánh viết chương trình giải bài toán là NLc.", ck: [{ n: "NLa: nhận biết cú pháp, công dụng", k: ["nhan biet|nhan dien|cu phap|cong dung|neu"], need: 1 }, { n: "NLc: dùng để giải bài toán", k: ["giai|viet chuong trinh|bai toan|van de|san pham"], need: 1 }] },
        { q: "Khi nào được ghi NLe vào mục tiêu?", a: "Khi trong bài có hoạt động học sinh hợp tác với nhau trên công cụ số, ví dụ cùng làm một bản Google Slides.", ck: [{ n: "Có hoạt động hợp tác", k: ["hop tac|lam nhom|nhom|cung lam"], need: 1 }, { n: "Trên công cụ số", k: ["cong cu so|moi truong so|truc tuyen|google|canva|padlet|internet|online"], need: 1 }] }
      ],
      quiz: ["3.5", "3.10", "3.13"]
    },
    {
      id: "3.4", title: "Kiến thức, năng lực chung và phẩm chất",
      guess: { q: "Mục “Kiến thức” nên viết theo cách nào?", o: ["Trình bày được các kiểu dữ liệu cơ bản", "Các kiểu dữ liệu cơ bản trong Python"], a: 1, e: "Theo cách cô hướng dẫn: phần kiến thức chỉ giữ danh từ. Có động từ đi kèm thì đã là mức độ đạt được, tức là năng lực." },
      ideas: [
        { t: "Kiến thức: bỏ động từ, giữ danh từ", h: "Lấy mục tiêu năng lực, bỏ động từ là ra kiến thức. “Trình bày được mối quan hệ giữa phần cứng và hệ điều hành” thành “<b>Mối quan hệ giữa phần cứng và hệ điều hành</b>”. Mục đích là khoanh vùng kiến thức cần chuẩn bị." },
        { t: "Cặp đi với nhau", h: "Có <b>NLd</b> thì phải có năng lực chung <b>tự chủ và tự học</b>. Có <b>NLe</b> thì phải có <b>giao tiếp và hợp tác</b>. Chiều ngược lại không bắt buộc: thảo luận nhóm trực tiếp có giao tiếp và hợp tác nhưng không có NLe." },
        { t: "Phẩm chất gắn với việc cụ thể", h: "Đừng viết “có trách nhiệm trong học tập”. Viết rõ: “<b>Trách nhiệm</b>: hoàn thành phần việc được nhóm phân công đúng hạn”. Câu nào chép sang bài khác vẫn đúng thì phải viết lại." }
      ],
      hook: { big: "Kiến thức là danh từ. d kéo theo tự học, e kéo theo hợp tác.", h: "Phẩm chất và năng lực chung cũng phải gắn với một hoạt động có thật trong bài." },
      recall: [
        { q: "Phần kiến thức viết thế nào và để làm gì?", a: "Viết bằng danh từ, không có động từ, để khoanh vùng đơn vị kiến thức cần dạy.", ck: [{ n: "Danh từ, bỏ động từ", k: ["danh tu|bo dong tu|khong dong tu|khong co dong tu"], need: 1 }, { n: "Khoanh vùng kiến thức", k: ["khoanh vung|don vi kien thuc|pham vi|chuan bi|noi dung"], need: 1 }] },
        { q: "NLd và NLe kéo theo năng lực chung nào?", a: "NLd kéo theo tự chủ và tự học. NLe kéo theo giao tiếp và hợp tác.", ck: [{ n: "NLd: tự chủ và tự học", k: ["tu chu|tu hoc"], need: 1 }, { n: "NLe: giao tiếp và hợp tác", k: ["giao tiep|hop tac"], need: 1 }] }
      ],
      quiz: ["3.4", "3.11", "3.15"]
    },
    {
      id: "3.5", title: "Đọc đúng mức của yêu cầu cần đạt",
      guess: { q: "Yêu cầu lớp 7: “Nêu được tên một kênh trao đổi thông tin thông dụng trên Internet”. Học sinh cần nêu mấy kênh?", o: ["Một kênh", "Ít nhất ba kênh", "Càng nhiều càng tốt"], a: 0, e: "Yêu cầu ghi “một kênh” thì một là đạt. Đòi hơn là tự làm nặng chương trình." },
      ideas: [
        { t: "Ba mức chính", h: "Chương trình dùng động từ để chỉ mức: <b>biết</b>, <b>hiểu</b>, <b>vận dụng</b>. Có thể thay bằng động từ tương đương khi đặt câu hỏi hay ra đề, nhưng không được đẩy lên mức khác. Bảng động từ nằm ở mục giải thích và hướng dẫn thực hiện chương trình." },
        { t: "Để ý từ giới hạn", h: "<b>“Trong ví dụ của giáo viên”</b>, lớp 3: học sinh chưa phải tự nghĩ ví dụ.<br><b>“Chạy thử được chương trình”</b>, lớp 5: chưa đòi kiểm tra tính đúng.<br><b>“Sơ lược”, “một tổ chức nhỏ”</b>, lớp 12: thiết kế mạng ở mức vừa phải, nói về việc thiết kế chứ không phải nộp bản thiết kế hoàn chỉnh.<br><b>“Bằng biểu diễn trực quan”</b>, chuyên đề 12.3: mô phỏng trên hình vẽ là đủ." },
        { t: "Có lúc phải thêm", h: "Yêu cầu lớp 10 về nội dung cơ bản của luật có kèm <b>nêu ví dụ minh hoạ</b>. Ví dụ cho thấy học sinh hiểu chứ không học thuộc. Yêu cầu này cũng gợi ý cách dạy: cho học sinh thảo luận nhóm về tình huống." }
      ],
      hook: { big: "Đọc động từ trước, đọc từ giới hạn sau.", h: "Hai chỗ đó cho biết phải dạy tới đâu và dừng ở đâu." },
      recall: [
        { q: "Ba mức chính của động từ trong yêu cầu cần đạt?", a: "Biết, hiểu và vận dụng.", ck: [{ n: "Biết", k: ["biet"], need: 1 }, { n: "Hiểu", k: ["hieu"], need: 1 }, { n: "Vận dụng", k: ["van dung"], need: 1 }] },
        { q: "Vì sao phải chú ý những từ như “sơ lược”, “một”, “trong ví dụ của giáo viên”?", a: "Vì chúng giới hạn mức độ. Bỏ qua thì dễ yêu cầu quá cao, gây quá tải cho học sinh.", ck: [{ n: "Giới hạn mức độ", k: ["gioi han|muc do|vua phai"], need: 1 }, { n: "Tránh quá tải", k: ["qua tai|qua cao|qua suc|nang"], need: 1 }] }
      ],
      quiz: ["3.17", "3.18", "3.19", "3.20"]
    }
  ]
});
