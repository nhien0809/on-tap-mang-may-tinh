// Bài học lý thuyết chương 2, bám theo slide "Tầng Ứng dụng". Định dạng xem ch1.js, hàm R và Q ở js/figs2.js.
window.LESSONS = window.LESSONS || [];
(function () {
  const F = window.FIG, { R, Q } = window.LK;
  window.LESSONS.push({
    id: 2, title: "Tầng Ứng dụng",
    story: "Tầng người dùng chạm vào hằng ngày: mở web, gửi thư, gọi Zalo, xem phim. Mỗi việc có một giao thức đứng sau lo.",
    lessons: [
      { id: "2.1", title: "Mở một trang web",
        guess: { q: "Bạn bấm vào một đường dẫn. Ai mở lời trước?", o: ["Web server tự gửi trang tới", "Trình duyệt của bạn gửi yêu cầu", "Cả hai cùng gửi"], a: 1, e: "Giống gọi món: khách gọi trước, bếp mới làm. Server chỉ trả lời khi được hỏi." },
        ideas: [
          { t: "Gọi món và bưng món", fig: F.seq("Trình duyệt gửi yêu cầu, web server trả lời", "Trình duyệt", "Web server", [[">", "Request: cho xin trang này"], ["<", "Response: đây, 200 OK"]]), h: "<b>HTTP</b> (HyperText Transfer Protocol) là giao thức truyền <b>siêu văn bản</b>: nó định nghĩa cách client tải trang web từ server. Chỉ có hai loại thông điệp: <b>Request</b> và <b>Response</b>." },
          { t: "Trang web là một mâm nhiều món", h: "Một trang web = file <b>HTML</b> + ảnh + video + ... Trình duyệt phải xin từng món rồi bày lên màn hình.<br><br>Dịch vụ này tên là <b>WWW</b>, dịch vụ nhiều người dùng nhất trên Internet." },
          { t: "Gõ đúng cửa", h: "Web server ngồi chờ ở <b>cổng 80</b>. HTTP chạy trên <b>TCP</b> vì trang web không được thiếu chữ nào.<br><br>Ngoại lệ: <b>HTTP/3 chạy trên UDP</b>." }
        ],
        hook: { big: "HTTP = kéo về, cổng 80, chạy TCP", h: "Khách <b>kéo</b> trang về. Riêng bản số 3 đi đường UDP." },
        recall: [
          R("HTTP dùng để làm gì? Cổng mặc định là bao nhiêu?", "Truyền siêu văn bản: định nghĩa cách client tải trang web từ server. Cổng 80.", [["Việc nó làm", ["siêu văn bản|trang web|web|hypertext"]], ["Số cổng", ["80"]]]),
          R("Hai loại thông điệp của HTTP là gì, bên nào gửi?", "Client gửi Request, server trả về Response.", [["Thông điệp hỏi", ["request|yêu cầu"]], ["Thông điệp đáp", ["response|trả lời|phản hồi|đáp"]], ["Ai gửi", ["client|trình duyệt|browser|khách", "server|máy chủ"], 2]]),
          R("HTTP chạy trên TCP hay UDP? Bản nào là ngoại lệ?", "TCP. Riêng HTTP/3 dùng UDP.", [["Giao thức thường dùng", ["tcp"]], ["Bản ngoại lệ", ["3|3.0|http3"]]])
        ],
        quiz: ["D458", "D437", "D420", "D460", "E15"] },

      { id: "2.2", title: "Web server đãng trí và cookie",
        guess: { q: "Vì sao lần sau vào web bạn không phải đăng nhập lại?", o: ["Server nhớ mặt bạn", "Trình duyệt chìa ra một mẩu giấy server đưa lần trước", "Mạng nhớ địa chỉ của bạn"], a: 1, e: "Server không nhớ ai cả. Mẩu giấy đó tên là cookie." },
        ideas: [
          { t: "Bà chủ quán đãng trí", h: "Mọi phiên bản HTTP đều <b>stateless</b> (không ghi nhớ trạng thái): hủy kết nối xong là cả hai bên xóa sạch thông tin về nhau. Lần sau tới, bà chủ quán vẫn hỏi “chú là ai?”." },
          { t: "Cookie: phiếu khách quen", fig: F.seq("Server đưa cookie, lần sau client gửi kèm", "Trình duyệt", "Web server", [["<", "đây là cookie của bạn"], [">", "Request + cookie"], ["<", "à, khách quen!"]]), h: "<b>Cookie</b> là file nhỏ (<b>dưới 4KB</b>), do <b>server gửi cho client</b> giữ, chứa thông tin trạng thái. Lần sau client gửi Request <b>kèm cookie</b>.<br><br>Mặt trái: kẻ xấu có thể lợi dụng." },
          { t: "Gọi một món, trả tiền một lần?", h: "<b>HTTP/1.0</b>: xong một cặp Request-Response là <b>hủy kết nối</b>, món sau phải thiết lập lại từ đầu, tốn thời gian.<br><br><b>HTTP/1.1 và HTTP/2</b>: <b>một kết nối duy nhất</b> dùng cho nhiều cặp thông điệp (kết nối liên tục, Persistent)." }
        ],
        hook: { big: "Stateless = đãng trí → cần cookie", h: "Bẫy: 1.1 và 2 giữ <b>kết nối</b> lâu hơn, nhưng vẫn <b>không nhớ trạng thái</b>." },
        recall: [
          R("Stateless nghĩa là gì?", "Không ghi nhớ thông tin trạng thái: hủy kết nối xong thì client và server xóa hết thông tin về nhau.", [["Ý chính", ["không ghi nhớ|không nhớ|không lưu|xóa|xoá|quên|đãng trí"]]]),
          R("Cookie do ai tạo, ai giữ, để làm gì?", "Server tạo và gửi cho client giữ. Lần sau client gửi kèm để server biết trạng thái, ví dụ khỏi đăng nhập lại.", [["Ai tạo", ["server|máy chủ|web server"]], ["Ai giữ", ["client|trình duyệt|máy khách|browser|máy người dùng"]], ["Để làm gì", ["trạng thái|đăng nhập|nhớ|nhận ra|thông tin"]]]),
          R("HTTP/1.0 khác HTTP/1.1 ở cách dùng kết nối thế nào?", "1.0: xong một cặp Request-Response thì hủy kết nối. 1.1: một kết nối duy nhất cho nhiều cặp thông điệp.", [["1.0 làm gì sau mỗi cặp", ["hủy|huỷ|ngắt|đóng|cắt|thiết lập lại|không liên tục"], 1, 0], ["1.1 dùng kết nối ra sao", ["một kết nối|1 kết nối|nhiều cặp|giữ|liên tục|duy trì|duy nhất"], 1, 1]], { sub: [["1.0"], ["1.1"]] })
        ],
        quiz: ["E17", "E18", "E19", "M1"] },

      { id: "2.3", title: "Bóc phong bì HTTP và ổ khóa HTTPS",
        guess: { q: "Trong thông điệp HTTP, cái gì ngăn phần đầu thư với phần thân thư?", o: ["Một dấu chấm", "Một dòng trống", "Chữ END"], a: 1, e: "Đúng một dòng trống, tức là hai dấu xuống dòng liền nhau." },
        ideas: [
          { t: "Ba phần của một thông điệp", fig: F.stack("Cấu trúc thông điệp HTTP", ["Dòng đầu", "Các Header", "(dòng trống)", "Body"], [0]), h: "<b>Request</b>: Request Line + các Header + Body.<br><b>Response</b>: Status Line + các Header + Body.<br><br>Chỉ khác dòng đầu: hỏi thì ghi “GET /index.html”, đáp thì ghi “200 OK”." },
          { t: "Đọc được bằng mắt", h: "Thông điệp là <b>văn bản ASCII</b> gồm nhiều dòng. Mỗi dòng kết thúc bằng dấu xuống dòng = <b>CR + LF</b>. <b>Hai dấu xuống dòng liên tiếp</b> = hết phần header." },
          { t: "HTTPS: gửi thư trong két", h: "HTTP gửi chữ trần, ai chặn giữa đường cũng đọc được. <b>HTTPS = HTTP + SSL hoặc TLS</b>, dùng mã hóa <b>không đối xứng</b> (hạ tầng khóa công khai PKI), cổng <b>443</b>.<br><br>Đổi lại: <b>chậm hơn HTTP</b> một chút. Google cũng dùng nó làm một tiêu chí xếp hạng web." }
        ],
        hook: { big: "HTTPS = HTTP + S của SSL/TLS", h: "80 là cửa thường, 443 là cửa có khóa." },
        recall: [
          R("HTTP Request gồm 3 phần nào?", "Request Line, các Header, Body.", [["Đủ 3 phần", ["request line|dòng đầu|dòng yêu cầu", "header|tiêu đề|phần đầu", "body|thân|nội dung"], 3]]),
          R("HTTPS khác HTTP ở đâu? Cổng bao nhiêu?", "Thêm mã hóa SSL hoặc TLS. Cổng 443. Chậm hơn một chút.", [["Thêm cái gì", ["ssl|tls|mã hóa|mã hoá"]], ["Số cổng", ["443"]]]),
          R("Dòng đầu của Response gọi là gì? Cho ví dụ.", "Status Line, ví dụ HTTP/1.1 200 OK.", [["Tên dòng", ["status line|status|trạng thái"]], ["Ví dụ", ["200|ok|404"]]])
        ],
        quiz: ["E20", "D464", "D430", Q("HTTPS đảm bảo an toàn bằng cách nào?", ["Kết hợp HTTP với SSL hoặc TLS", "Kết hợp HTTP với FTP", "Gửi qua đường truyền riêng", "Bỏ phần Header"], "HTTPS vẫn đi trên Internet chung, chỉ thêm lớp mã hóa.")] },

      { id: "2.4", title: "Tên miền: đọc địa chỉ nhà từ phải sang",
        guess: { q: "Trong “fit.hnue.edu.vn”, phần nào là cấp cao nhất?", o: ["fit", "hnue", ".vn"], a: 2, e: "Tên miền đọc cấp bậc từ phải sang trái: nước, rồi ngành, rồi trường, rồi khoa." },
        ideas: [
          { t: "Vì sao cần tên?", h: "Máy chỉ hiểu địa chỉ IP như 14.238.1.138. Người thì không nhớ nổi. <b>DNS</b> (Domain Name System) là <b>danh bạ điện thoại</b> của Internet: tra <b>tên miền → địa chỉ IP</b>." },
          { t: "Cái cây mọc ngược", fig: F.dnsTree(), h: "Tên miền có <b>cấu trúc hình cây</b>. Gốc (root) do <b>ICANN</b> quản lý. Ngay dưới gốc là <b>TLD</b> (cấp cao nhất), rồi tới <b>SLD</b> (cấp hai), các nhãn cách nhau bằng dấu chấm." },
          { t: "Hai loại TLD", h: "<b>gTLD</b> (dùng chung): .com thương mại, .net nhà mạng, .gov chính phủ, .edu giáo dục.<br><br><b>ccTLD</b> (mã quốc gia, <b>2 ký tự</b>): .vn, .jp, .cn. Mỗi nước tự quản, Việt Nam do <b>VNNIC</b>." },
          { t: "Bẫy trong hnue.edu.vn", h: "Nếu .edu đứng <b>cuối cùng</b> (harvard.edu) thì nó là TLD. Còn ở <b>hnue.edu.vn</b>, đứng cuối là .vn, nên .edu chỉ là <b>cấp hai</b>. Cứ nhìn vị trí, đừng nhìn chữ." }
        ],
        hook: { big: "Đọc từ phải sang trái: to → nhỏ", h: "Giống địa chỉ nhà đọc ngược: nước, tỉnh, phường, số nhà." },
        recall: [
          R("DNS làm việc gì?", "Chuyển đổi (phân giải) tên miền sang địa chỉ IP tương ứng.", [["Đổi từ cái gì", ["tên miền|domain|tên"]], ["Sang cái gì", ["ip"]]]),
          R("gTLD và ccTLD khác nhau thế nào? Cho ví dụ.", "gTLD: tên miền dùng chung như .com, .edu. ccTLD: mã quốc gia 2 ký tự như .vn, .jp.", [["gTLD là gì", ["dùng chung|chung|com|edu|net|gov|org"], 1, 0], ["ccTLD là gì", ["quốc gia|nước|vn|jp|cn"], 1, 1]], { sub: [["gtld"], ["cctld"]] }),
          R("Trong hnue.edu.vn, .edu là cấp mấy? Vì sao?", "Cấp hai (SLD), vì đứng cuối là .vn mới là cấp cao nhất.", [["Cấp mấy", ["cấp hai|cấp 2|sld|second|thứ hai|thứ 2"]], ["Vì sao", ["vn|đứng cuối|cuối cùng|không đứng cuối"]]])
        ],
        quiz: ["E16", "M49", "D466", "D467", "D471"] },

      { id: "2.5", title: "DNS: người chạy đi hỏi giùm",
        guess: { q: "Bạn gõ www.hnue.edu.vn. Máy bạn hỏi ai đầu tiên?", o: ["Máy chủ gốc ở nước ngoài", "Local Name Server ở gần", "Trang chủ của trường"], a: 1, e: "Hỏi bác tổ trưởng trước. Bác không biết thì bác đi hỏi giùm." },
        ideas: [
          { t: "Bác tổ trưởng đi hỏi", fig: F.dnsAsk(), h: "1. Trình duyệt hỏi <b>Local Name Server</b>. Có sẵn thì trả lời luôn.<br>2. Không có thì bác hỏi <b>Root Name Server</b>, được chỉ tới máy chủ quản lý <b>.vn</b>.<br>3. Bác hỏi máy chủ .vn, có địa chỉ IP.<br>4. Bác đưa kết quả cho bạn." },
          { t: "Hỏi giùm tới cùng", h: "Kiểu “để tôi hỏi giùm rồi trả lời hẳn cho anh” gọi là <b>Recursive query</b> (truy vấn đệ quy). Mỗi Name Server chỉ giữ thông tin ở <b>bậc mình phụ trách</b>, không biết thì hỏi bậc cao hơn." },
          { t: "Sổ tay của bác", h: "Hỏi xong bác <b>ghi lại (cache)</b>, người sau hỏi là trả lời ngay.<br><br>Local Name Server do <b>mạng LAN cơ quan</b> hoặc <b>ISP</b> vận hành (hộ gia đình dùng của ISP). Cả Internet có <b>13 hệ thống Root Name Server</b>. DNS dùng cổng <b>53</b>." }
        ],
        hook: { big: "Gần → Gốc → .vn → về", h: "Hỏi người <b>gần</b> trước, bí mới lên <b>gốc</b>, gốc chỉ xuống <b>.vn</b>, rồi mang kết quả về." },
        recall: [
          R("Kể thứ tự các máy chủ được hỏi khi gõ www.hnue.edu.vn lần đầu.", "Local Name Server → Root Name Server → máy chủ quản lý .vn → trả về Local → trả cho client.", [["Đủ 3 nơi, đúng thứ tự", ["local|cục bộ|gần", "root|gốc", "vn|việt nam"], 3]], { order: 1 }),
          R("Recursive query là gì?", "Truy vấn đệ quy: Name Server không biết thì tự đi hỏi máy chủ khác giùm rồi trả kết quả.", [["Ý chính", ["đệ quy|hỏi giùm|hỏi hộ|hỏi giúp|bậc cao hơn|hỏi tiếp|hỏi máy chủ khác|đi hỏi"]]]),
          R("Vì sao Local Name Server hay cache kết quả? Có bao nhiêu hệ thống Root Name Server?", "Để lần sau trả lời nhanh, khỏi hỏi lại. Có 13 hệ thống gốc.", [["Lợi ích của cache", ["nhanh|khỏi hỏi|không phải hỏi|đỡ hỏi|lần sau|tiết kiệm"]], ["Số hệ thống gốc", ["13"]]])
        ],
        quiz: ["E10", "E13", "E23", "D442", "D468"] },

      { id: "2.6", title: "Đường đi của một bức thư",
        guess: { q: "Bạn gửi email lúc 2 giờ sáng, người nhận đang tắt máy. Thư nằm đâu?", o: ["Trên máy bạn, chờ họ bật máy", "Trong hộp thư ở mail server của họ", "Bị trả lại"], a: 1, e: "Mail server giống bưu điện: lúc nào cũng mở. Hai người không cần cùng online." },
        ideas: [
          { t: "Hai bưu điện ở giữa", fig: F.mail(), h: "A soạn thư → <b>mail server của A</b> → <b>mail server của B</b> → B mở hộp thư ra đọc.<br><br>Hệ thống thư gồm 3 thành phần: <b>User Agent</b> (phần mềm thư: Outlook, webmail), <b>Mail Server</b>, giao thức <b>SMTP</b>." },
          { t: "SMTP chỉ biết đẩy", h: "<b>SMTP</b> (cổng <b>25</b>, chạy TCP) <b>đẩy</b> thư: từ máy A lên server của A, rồi từ server A <b>thẳng</b> sang server B, <b>không qua server trung gian</b>.<br><br>Gửi thất bại thì thư nằm lại <b>hàng đợi</b> của server A để gửi lại." },
          { t: "Người nhận phải tự kéo", h: "SMTP không giao tận tay. B phải <b>kéo</b> thư về bằng <b>POP3</b> hoặc <b>IMAP</b> (hoặc HTTP nếu dùng webmail).<br><br>So với web: HTTP kiểu <b>kéo</b>, SMTP kiểu <b>đẩy</b>." }
        ],
        hook: { big: "SMTP đẩy, POP3 và IMAP kéo", h: "<b>S</b>MTP = <b>S</b>end (gửi). <b>P</b>OP = <b>P</b>ull (kéo)." },
        recall: [
          R("Thư từ A tới B đi qua những chặng nào?", "Máy A → mail server của A → mail server của B (hộp thư của B) → máy B.", [["Hai chặng ở giữa", ["server của a|server a|máy chủ của a|máy chủ thư của a|mail server của a|server người gửi|server của người gửi", "server của b|server b|máy chủ của b|máy chủ thư của b|mail server của b|server người nhận|server của người nhận|hộp thư"], 2]]),
          R("SMTP làm nhiệm vụ gì, cổng mấy? Khác HTTP ở đâu?", "Đẩy thư lên mail server và giữa hai mail server, cổng 25. SMTP kiểu đẩy, HTTP kiểu kéo.", [["Việc của SMTP", ["đẩy|gửi|push"]], ["Số cổng", ["25"]], ["HTTP thì sao", ["kéo|pull|tải về"]]]),
          R("Giao thức nào dùng để nhận thư về?", "POP3, IMAP (webmail thì dùng HTTP).", [["Ít nhất 2 giao thức", ["pop3|pop", "imap|imap4", "http"], 2]])
        ],
        quiz: ["D407", "D440", "D406", "D401", "E24"] },

      { id: "2.7", title: "POP3 mang thư về nhà, IMAP để thư ở bưu điện",
        guess: { q: "Đọc thư trên điện thoại rồi mở laptop vẫn thấy “đã đọc”. Đó là nhờ?", o: ["POP3", "IMAP", "SMTP"], a: 1, e: "IMAP để thư trên server và đồng bộ mọi thiết bị." },
        ideas: [
          { t: "Hai kiểu lấy thư", fig: F.cols("So sánh POP3 và IMAP", [["POP3", ["tải về máy", "mặc định xóa ở server", "1 máy mỗi lúc", "phiên ngắn, tự ngắt"]], ["IMAP", ["thư ở lại server", "phân loại, tìm, đánh dấu", "nhiều máy, đồng bộ", "giữ phiên tới khi thoát"]]]), h: "<b>POP3</b> như xách hết thư về nhà. <b>IMAP</b> như thuê ngăn tủ ở bưu điện, tới lúc nào xem lúc đó." },
          { t: "POP3 có hai chế độ", h: "<b>Mặc định</b>: tải về xong thì <b>xóa trên server</b>.<br><b>Leave mail on server</b> (download and keep): tải về nhưng <b>vẫn giữ</b> trên server.<br><br>Cổng <b>110</b>." },
          { t: "IMAP và webmail", h: "IMAP dùng cổng <b>143</b>, bản mã hóa <b>IMAPS</b> cổng <b>993</b>.<br><br><b>Webmail</b> (Gmail trên trình duyệt): không phải cài phần mềm, dùng <b>HTTP</b> cho cả đẩy lẫn kéo. SMTP khi đó chỉ còn lo chặng giữa hai mail server." }
        ],
        hook: { big: "POP3: xách về. IMAP: để đó.", h: "Cổng: POP3 <b>110</b>, IMAP <b>143</b>, IMAPS <b>993</b>, SMTP <b>25</b>." },
        recall: [
          R("Nêu 2 điểm IMAP hơn POP3.", "Phân loại, tìm kiếm, đánh dấu thư trên server; nhiều client cùng kết nối và được đồng bộ; không phải khởi động lại phiên nhiều lần.", [["Ít nhất 2 điểm", ["phân loại|thư mục", "tìm kiếm|tìm thư", "đánh dấu|đã đọc", "nhiều client|nhiều máy|nhiều thiết bị|nhiều người", "đồng bộ", "duy trì|không ngắt|giữ phiên|khởi động lại", "trên server|lưu trên server|ở server"], 2]]),
          R("POP3 mặc định làm gì với thư trên server sau khi tải về?", "Tự động xóa. Muốn giữ phải bật chế độ leave mail on server.", [["Chế độ mặc định", ["xóa|xoá|mất"]]]),
          R("Webmail dùng giao thức gì để gửi và đọc thư từ máy bạn? SMTP còn lo chặng nào?", "HTTP cho cả hai. SMTP lo chặng giữa hai mail server.", [["Giao thức của webmail", ["http|https"]], ["Chặng của SMTP", ["giữa hai|giữa 2|hai mail server|2 mail server|server người gửi|server tới server|server với server|mail server"]]])
        ],
        quiz: ["E28", "D441", "D404", "E11", "E26"] },

      { id: "2.8", title: "OTT và IPTV: xem phim đi đường nào",
        guess: { q: "Netflix có sở hữu đường cáp tới nhà bạn không?", o: ["Có", "Không, nó đi nhờ Internet"], a: 1, e: "OTT = Over The Top: ngồi lên trên hạ tầng của người khác." },
        ideas: [
          { t: "Đi nhờ xe", h: "<b>OTT</b> (Over The Top): nhà sản xuất nội dung cung cấp <b>trực tiếp tới người dùng, không thông qua ISP</b>. Họ <b>không sở hữu hạ tầng mạng</b>.<br><br>Ví dụ: Netflix, YouTube, TikTok, Zalo, Messenger. Hai dạng chính: <b>truyền thoại và truyền video</b>." },
          { t: "OTT gặp IPTV", fig: F.cols("So sánh OTT và IPTV", [["OTT", ["Internet mở", "chất lượng tùy mạng", "tự do, ít kiểm duyệt", "Netflix, YouTube"]], ["IPTV", ["mạng riêng của hãng", "đường truyền tốt hơn", "có giám sát, biên tập", "MyTV của VNPT"]]]), h: "Khác nhau cốt lõi ở <b>đường truyền</b>: OTT dùng Internet mở, IPTV dùng <b>mạng riêng</b> nên phải lắp đường nội bộ và <b>thiết bị giải mã</b>." },
          { t: "Có bị quản không?", h: "Có. Tháng <b>11/2023</b> Quốc hội thông qua <b>Luật Viễn thông sửa đổi</b>: OTT là dịch vụ viễn thông, chịu kiểm soát của nhà nước, nhưng được <b>quản lý nhẹ</b> vì không sở hữu hạ tầng." }
        ],
        hook: { big: "OTT đi nhờ, IPTV đi đường riêng", h: "Thấy “mạng riêng, thiết bị giải mã” → IPTV." },
        recall: [
          R("OTT là gì? Cho 2 ví dụ.", "Dịch vụ cung cấp nội dung trực tiếp tới người dùng qua Internet, không thông qua ISP. Ví dụ: Netflix, YouTube, Zalo.", [["Đặc điểm chính", ["trực tiếp|không thông qua|không qua isp|không sở hữu|đi nhờ|qua internet|không cần isp"]], ["2 ví dụ", ["netflix", "youtube", "zalo", "tiktok", "messenger|facebook", "viber", "skype", "telegram", "fptplay|fpt play", "instagram", "whatsapp"], 2]]),
          R("OTT và IPTV khác nhau ở đường truyền thế nào? Bên nào chất lượng ổn hơn?", "OTT dùng Internet mở, IPTV dùng mạng riêng của nhà cung cấp. IPTV có chất lượng đường truyền tốt hơn.", [["OTT đi đường nào", ["internet|mở|công cộng"], 1, 0], ["IPTV đi đường nào", ["riêng|nội bộ"], 1, 1]], { sub: [["ott"], ["iptv"]] })
        ],
        quiz: ["E12", "E30", "E29"] },

      { id: "2.9", title: "Gọi điện bằng gói tin: VoIP và SIP",
        guess: { q: "Gọi Zalo thì giọng nói của bạn đi kiểu nào?", o: ["Một đường dây dành riêng", "Bị chặt thành nhiều gói tin nhỏ"], a: 1, e: "Đó là chuyển mạch gói. Điện thoại bàn ngày xưa mới giữ riêng một đường." },
        ideas: [
          { t: "Giọng nói thành bưu kiện", fig: F.flow("Giọng nói được mã hóa thành gói tin", ["Giọng nói", "Gói tin IP", "Loa bên kia"], "số hóa, chặt nhỏ, gửi đi, ghép lại", { main: [1] }), h: "<b>VoIP</b> (Voice over Internet Protocol): truyền tiếng nói qua mạng dùng TCP/IP, bằng <b>chuyển mạch gói</b>, thay cho <b>chuyển mạch kênh analog</b>. Hầu hết OTT gọi điện đều dùng VoIP." },
          { t: "Ai nhấc máy, ai chở tiếng?", fig: F.seq("SIP mở cuộc gọi, RTP chở tiếng nói", "Máy gọi", "Máy nghe", [[">", "SIP Request: mời gọi"], ["<", "SIP Response: đồng ý"], [">", "RTP: tiếng nói"]]), h: "<b>SIP</b>: <b>khởi tạo, vận hành, kết thúc</b> cuộc gọi. Chỉ có 2 thông điệp <b>Request và Response</b>, dạng văn bản, theo mô hình Client-Server. Nó <b>thay thế H.323</b> đã cũ.<br><br><b>RTP</b>: chở âm thanh theo thời gian thực. <b>SRTP</b> = RTP + mã hóa." },
          { t: "Điện thoại IP hơn gì máy bàn?", h: "Không cần lắp thêm đường dây, đi đâu cũng dùng được, <b>gọi nội bộ miễn phí</b>, dễ chuyển chỗ. Nối được qua cáp LAN, Wi-Fi, 4G/5G. Máy tính cài <b>Softphone</b> là thành điện thoại.<br><br>Hợp với: chăm sóc khách hàng, đặt vé, tư vấn, cơ quan nhiều chi nhánh." }
        ],
        hook: { big: "SIP bấm chuông, RTP chở tiếng", h: "H.323 là ông cũ, SIP là người thay." },
        recall: [
          R("VoIP dùng chuyển mạch gì, thay cho chuyển mạch gì?", "Dùng chuyển mạch gói, thay cho chuyển mạch kênh analog.", [["Loại đang dùng", ["gói|packet"]], ["Loại bị thay", ["kênh|circuit|analog"]]]),
          R("SIP làm gì? Nó thay thế giao thức nào?", "Khởi tạo, vận hành và kết thúc phiên (cuộc gọi). Thay cho H.323.", [["Việc của SIP", ["khởi tạo|thiết lập|kết thúc|mở cuộc gọi|vận hành|phiên"]], ["Giao thức cũ", ["h.323|323|h323"]]]),
          R("Kể 2 ưu điểm của điện thoại IP.", "Không phải lắp thêm đường dây, dùng được ở bất kỳ đâu, gọi nội bộ miễn phí, dễ di chuyển.", [["Ít nhất 2 ưu điểm", ["không phải lắp|không cần lắp|đường dây|khỏi lắp", "bất kỳ đâu|mọi nơi|mọi lúc|vị trí|ở đâu cũng", "miễn phí|rẻ", "di chuyển|chuyển chỗ", "bảo trì"], 2]])
        ],
        quiz: ["E31", "E33", "E34", "M7"] },

      { id: "2.10", title: "Streaming: vừa chảy vừa uống",
        guess: { q: "Xem Netflix khác tải phim về rồi xem ở chỗ nào?", o: ["Xem được ngay khi đang tải", "Hình đẹp hơn", "Không tốn mạng"], a: 0, e: "Stream = dòng chảy. Nước chảy tới đâu uống tới đó, không đợi đầy xô." },
        ideas: [
          { t: "Đầy xô hay mở vòi", fig: F.cols("So sánh tải hết và streaming", [["Progressive", ["tải xong mới xem", "giữ được file", "đợi đầy xô"]], ["Streaming", ["vừa tải vừa xem", "xem xong tự xóa", "uống ngay từ vòi"]]]), h: "<b>Progressive Download</b>: tải xong mới xem, lưu lại được.<br><b>Streaming</b>: xem ngay trong lúc tải, xong thì dữ liệu tự bị xóa.<br><br><b>Livestream</b> = streaming một sự kiện <b>đang diễn ra</b> (Zoom, Google Meet)." },
          { t: "Một bộ phim đi qua các bước", fig: F.flow("Nén, chia frame, giải mã", ["Nén", "Chia frame", "Giải mã"], "server làm 2 bước đầu, client làm bước cuối"), h: "Âm thanh, hình ảnh được <b>nén (encode)</b> cho nhỏ. Streaming server <b>chia thành các frame</b>, gửi bằng giao thức thời gian thực như <b>RTSP, RTP, RTCP</b>. Tới nơi thì <b>giải mã (decode)</b> và chiếu lên." },
          { t: "Cần mạng nhanh cỡ nào?", h: "Mức tối thiểu trên lý thuyết: SD <b>2 Mbps</b>, HD <b>5 Mbps</b>, Ultra HD <b>9 Mbps</b>.<br><br>Chuẩn nén tiếng: MP3, AAC, Opus. Nén hình: H.264, HEVC, VP9. Ghép tiếng với hình: MP4, FLV, WebM." }
        ],
        hook: { big: "SD 2 – HD 5 – UHD 9", h: "Càng nét càng tốn. Nén trước, chia khung, giải mã sau." },
        recall: [
          R("Streaming khác Progressive Download thế nào?", "Streaming xem ngay trong lúc tải. Progressive phải tải xong mới xem.", [["Streaming", ["ngay|vừa tải vừa|trong lúc tải|trong quá trình|đang tải|luôn"], 1, 0], ["Progressive", ["xong mới|tải xong|tải hết|đợi tải|download xong"], 1, 1]], { sub: [["streaming", "stream"], ["progressive", "download", "tải về"]] }),
          R("Vì sao phải nén trước khi truyền? Tới nơi phải làm gì?", "Nén để giảm kích thước. Tới client thì giải mã (decode) rồi hiển thị.", [["Lý do nén", ["giảm|nhỏ|nhẹ|dung lượng|kích thước"]], ["Việc ở client", ["giải mã|decode|giải nén"]]]),
          R("Tốc độ tối thiểu theo lý thuyết cho SD, HD, Ultra HD?", "2 Mbps, 5 Mbps, 9 Mbps.", [["Đủ 3 con số, từ thấp lên cao", ["2|2mbps", "5|5mbps", "9|9mbps"], 3]], { order: 1 })
        ],
        quiz: [
          Q("Xem một bộ phim trên Netflix thuộc hình thức nào?", ["Streaming từ tệp có sẵn", "Livestream", "Progressive Download", "Gửi thư điện tử"], "Tệp đã có từ trước, xem ngay khi đang tải. Livestream là sự kiện đang diễn ra."),
          Q("Nhóm nào gồm các giao thức truyền thời gian thực dùng cho streaming?", ["RTSP, RTP, RTCP", "SMTP, POP3, IMAP", "FTP, Telnet, DNS", "RIP, OSPF, BGP"], "Chữ R đầu là Real-time."),
          Q("Trình tự nào đúng khi phát trực tuyến một video?", ["Nén → chia frame → truyền → giải mã → hiển thị", "Giải mã → truyền → nén → hiển thị", "Truyền → nén → chia frame → hiển thị", "Chia frame → giải mã → nén → truyền"], "Server nén và chia, client giải mã.")
        ] }
    ]
  });
})();
