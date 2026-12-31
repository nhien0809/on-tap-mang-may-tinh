// Ngày 1: bám Lecture 9 (Lập trình hướng đối tượng).
window.KTLT = window.KTLT || [];
(function () {
  const R = String.raw;
  window.KTLT.push({
    id: 1, title: "Lớp và đối tượng",
    story: "Cả ngày chỉ xoay quanh một ví dụ của thầy: lớp «TPoint», một điểm có ba tọa độ x, y, z. Hiểu «TPoint» là hiểu hết bài giảng 9.",
    lessons: [
      {
        id: "k1.1", title: "Tờ mẫu và tờ đã điền", sub: "Lớp, đối tượng, thuộc tính, phương thức",
        guess: { q: "Trường in một mẫu phiếu trống: Họ tên, Ngày sinh, Quê quán. Huyền và Hoa mỗi người điền một tờ. Có mấy mẫu, mấy tờ đã điền?", o: ["1 mẫu, 2 tờ đã điền", "2 mẫu, 2 tờ đã điền", "2 mẫu, 1 tờ đã điền"], a: 0, e: "Mẫu phiếu là <b>lớp</b>, tờ đã điền là <b>đối tượng</b>. Một lớp tạo ra bao nhiêu đối tượng cũng được." },
        ideas: [
          { t: "Lớp là mẫu, đối tượng là vật thật", h: "<b>Đối tượng (object)</b> là một thực thể có thật: một con người cụ thể, một cái ô tô cụ thể.<br><br>Nhiều đối tượng có đặc trưng giống nhau thì gom lại, khái quát thành một <b>lớp (class)</b>. Mỗi đối tượng là một thực thể của lớp." },
          { t: "Bên trong lớp có hai thứ", h: "Hỏi hai câu về một sinh viên:<br><br><b>Nó có gì?</b> Họ tên, ngày sinh, quê quán. Đó là <b>thuộc tính</b>, tức dữ liệu, viết ra giống khai báo biến.<br><br><b>Nó làm được gì?</b> Nhập điểm, in thông tin. Đó là <b>phương thức</b>, tức hàm thành phần, viết ra giống khai báo hàm.", after: "Các đối tượng cùng lớp có <b>cùng tên và cùng kiểu</b> thuộc tính, chỉ khác <b>giá trị</b>." },
          { t: "Khác gì cách lập trình cũ?", h: "Lập trình cấu trúc chia bài toán theo <b>chức năng</b>: hàm một nơi, dữ liệu một nơi. Hướng đối tượng xoay quanh <b>dữ liệu</b>: dữ liệu và các hàm xử lý nó được gói chung thành đối tượng, không tách rời.", html: "<table><tr><th>Từ khóa trong bài</th><th>Hiểu nhanh</th></tr><tr><td>Đóng gói</td><td>Che dữ liệu bên trong, muốn đụng vào phải qua phương thức</td></tr><tr><td>Kế thừa</td><td>Lớp mới dùng lại đồ của lớp cũ, rồi thêm đồ riêng</td></tr><tr><td>Đa hình</td><td>Cùng một phương thức kế thừa từ lớp cơ sở, mỗi lớp con làm một kiểu</td></tr><tr><td>Nạp chồng</td><td>Nhiều hàm cùng tên nhưng khác tham số</td></tr></table>" },
          { t: "Ưu điểm của OOP theo slide", h: "Thi lý thuyết hay hỏi. Nhớ năm ý ngắn:<br>1. An toàn dữ liệu (nhờ đóng kín).<br>2. Mô tả gần gũi với thế giới thực.<br>3. Dễ cài đặt chương trình lớn.<br>4. Dễ mở rộng.<br>5. Bớt lặp code (nhờ kế thừa)." }
        ],
        hook: { big: "Lớp là mẫu phiếu, đối tượng là phiếu đã điền", h: "Thuộc tính trả lời “có gì”, phương thức trả lời “làm gì”." },
        recall: [
          { q: "Lớp khác đối tượng ở chỗ nào?", a: "Lớp là khái quát chung (mẫu). Đối tượng là một thực thể cụ thể của lớp, có giá trị riêng." },
          { q: "Thuộc tính và phương thức là gì?", a: "Thuộc tính là thành phần dữ liệu. Phương thức là hàm thành phần, tức hành động của đối tượng." },
          { q: "Kể đủ năm ưu điểm của OOP.", a: "An toàn dữ liệu, gần thế giới thực, dễ cài đặt chương trình lớn, dễ mở rộng, bớt lặp code nhờ kế thừa." }
        ],
        quiz: [
          { q: "Trong «TPoint p1, p2;» đâu là lớp, đâu là đối tượng?", o: ["TPoint là lớp; p1, p2 là đối tượng", "p1, p2 là lớp; TPoint là đối tượng", "Cả ba đều là đối tượng"], a: 0, e: "Giống «int a, b;»: đứng trước là kiểu, đứng sau là biến. Lớp đóng vai trò kiểu." },
          { q: "Hai đối tượng cùng lớp SinhVien chắc chắn giống nhau ở điểm nào?", o: ["Giá trị của các thuộc tính", "Tên và kiểu dữ liệu của các thuộc tính", "Không giống gì"], a: 1, e: "Giá trị thì mỗi đối tượng một khác." },
          { q: "Cho phép định nghĩa nhiều hàm cùng tên nhưng khác tham số gọi là gì?", o: ["Kế thừa", "Đóng gói", "Nạp chồng"], a: 2, e: "Nạp chồng: cùng tên, khác tham số." }
        ]
      },
      {
        id: "k1.2", title: "Viết lớp TPoint đầu tiên", sub: "Cú pháp class và dấu chấm",
        guess: { q: "Tạo hai điểm p1 và p2, rồi chỉ gán «p1.x = 1». Hỏi «p2.x» có thành 1 không?", o: ["Có, vì cùng lớp", "Không, mỗi điểm có x riêng"], a: 1, e: "Sửa tờ phiếu của Huyền thì tờ của Hoa không đổi." },
        ideas: [
          { t: "Khung của một lớp", h: "Bắt đầu bằng từ khóa «class», rồi tên lớp, thân trong «{ }», và kết thúc bằng dấu <b>chấm phẩy</b>. Để gọn, code trong bài bỏ các dòng «#include» và «using namespace std;», khi gõ vào Dev-C++ bạn nhớ thêm.", code: R`class TPoint {
public:
  double x;   // toa do Ox
  double y;   // toa do Oy
  double z;   // toa do Oz
};            // nho dau cham phay`, after: "Lỗi hay gặp nhất của người mới là quên dấu «;» sau ngoặc cuối." },
          { t: "Chạy từng dòng để nhìn thấy đối tượng", h: "Bấm <b>Chạy dòng tiếp</b> và nhìn các ô nhớ. Dấu chấm «.» đọc là “của”: «p1.x» là x của p1.",
            code: R`class TPoint {
public:
  double x, y, z;
  void setData(double tx, double ty, double tz) {
    x = tx;  y = ty;  z = tz;
  }
  void showData() {
    cout << "(" << x << ", " << y << ", " << z << ")" << endl;
  }
};

int main() {
  TPoint p1, p2;
  p1.x = 1;
  p1.y = 2;
  p1.z = 3;
  p2.setData(4, 5, 6);
  p1.showData();
  p2.showData();
  return 0;
}`, out: "(1, 2, 3)\n(4, 5, 6)\n",
            steps: [
              ["int main", "", "", "Chương trình luôn bắt đầu từ «main». Phần «class» phía trên mới chỉ là mẫu, chưa tốn ô nhớ nào cho x, y, z."],
              ["TPoint p1, p2", "p1 x=? y=? z=?; p2 x=? y=? z=?", "", "Tạo hai đối tượng. Mỗi cái có x, y, z riêng, đang chứa giá trị rác."],
              ["p1.x = 1", "p1 x=1 y=? z=?; p2 x=? y=? z=?", "", "x <b>của p1</b> thành 1. p2 không bị ảnh hưởng."],
              ["p1.y = 2", "p1 x=1 y=2 z=?; p2 x=? y=? z=?", "", "y của p1 thành 2."],
              ["p1.z = 3", "p1 x=1 y=2 z=3; p2 x=? y=? z=?", "", "z của p1 thành 3."],
              ["p2.setData(4", "p1 x=1 y=2 z=3; p2 x=? y=? z=?; tham~số tx=4 ty=5 tz=6", "", "Nhờ p2 chạy «setData». Ba số được chép vào tx, ty, tz."],
              ["x = tx;", "p1 x=1 y=2 z=3; p2 x=4 y=5 z=6; tham~số tx=4 ty=5 tz=6", "", "Ai gọi thì x là của người đó. <b>p2 gọi</b> nên x, y, z ở đây là của p2."],
              ["p1.showData()", "p1 x=1 y=2 z=3; p2 x=4 y=5 z=6", "(1, 2, 3)", "p1 gọi nên in dữ liệu của p1."],
              ["p2.showData()", "p1 x=1 y=2 z=3; p2 x=4 y=5 z=6", "(1, 2, 3)\n(4, 5, 6)", "Cùng một hàm, p2 gọi thì in của p2."]
            ] }
        ],
        hook: { big: "Dấu chấm đọc là “của”. Ai gọi hàm thì dữ liệu là của người đó", h: "«p2.showData()» là showData của p2, nên nó in x, y, z của p2." },
        recall: [
          { q: "Viết khung khai báo một lớp gồm những gì?", a: "«class TênLớp { ... };» gồm từ khóa class, tên lớp, thân trong ngoặc nhọn, dấu chấm phẩy ở cuối." },
          { q: "Hai cách đưa giá trị vào đối tượng ở ví dụ vừa rồi?", a: "Gán trực tiếp «p1.x = 1» (khi x là public) hoặc gọi phương thức «p2.setData(4, 5, 6)»." }
        ],
        fill: { q: "Điền để có lớp TPoint và gọi hàm in của p1.", code: R`§ TPoint {
public:
  double x, y, z;
  void showData() { cout << x << y << z; }
}§

int main() {
  TPoint p1;
  p1§showData();
}`, ans: [["class"], [";"], ["."]], e: "Ba thứ dễ quên: «class», dấu «;» cuối lớp, và dấu «.» khi gọi." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`class A {
public:
  int n;
  void tang() { n = n + 1; }
};
int main() {
  A a, b;
  a.n = 5;
  b.n = 10;
  a.tang();
  a.tang();
  cout << a.n << " " << b.n;
}`, out: "7 10", o: ["7 10", "7 12", "5 10", "6 11"], a: 0, e: "Chỉ a gọi «tang()», gọi hai lần: 5 → 6 → 7. b giữ nguyên 10." },
          { q: "Đoạn khai báo lớp sau sai ở đâu?", code: R`class A {
public:
  int n;
}
int main() { return 0; }`, fail: 1, o: ["Thiếu dấu ; sau } của lớp", "Thiếu phương thức", "Tên lớp phải dài hơn 1 ký tự"], a: 0, e: "Định nghĩa lớp phải kết thúc bằng «;»." }
        ]
      },
      {
        id: "k1.3", title: "Viết hàm ở ngoài lớp", sub: "Toán tử phạm vi ::",
        guess: { q: "Trường có hai bạn tên Nam: Nam lớp A và Nam lớp B. Muốn gọi đúng người, loa phải nói thế nào?", o: ["“Nam ơi!”", "“Nam của lớp A ơi!”"], a: 1, e: "C++ cũng vậy. Hàm viết ngoài lớp phải ghi rõ “của lớp nào” bằng «TPoint::»." },
        ideas: [
          { t: "Hai bước", h: "<b>Bước 1:</b> trong lớp chỉ ghi tên hàm (nguyên mẫu), kết thúc bằng «;».<br><b>Bước 2:</b> ra ngoài lớp viết đầy đủ nội dung, thêm «TênLớp::» trước tên hàm.", code: R`class TPoint {
public:
  double x, y, z;
  void setData(double tx, double ty, double tz);  // buoc 1
  void showData();
};

// buoc 2
void TPoint::setData(double tx, double ty, double tz) {
  x = tx;
  y = ty;
  z = tz;
}
void TPoint::showData() {
  cout << "(" << x << ", " << y << ", " << z << ")";
}

int main() {
  TPoint p;
  p.setData(4, 5, 6);
  p.showData();
}`, out: "(4, 5, 6)" },
          { t: "Đọc từng mảnh của dòng đó", h: "Với «void TPoint::setData(double tx, double ty, double tz)»:", html: "<table><tr><th>Mảnh</th><th>Là gì</th></tr><tr><td>«void»</td><td>Kiểu trả về, đứng <b>trước</b> tên lớp</td></tr><tr><td>«TPoint»</td><td>Tên lớp chứa phương thức</td></tr><tr><td>«::»</td><td>Toán tử xác định phạm vi, đọc là “thuộc về”</td></tr><tr><td>«setData»</td><td>Tên phương thức, giống hệt trong lớp</td></tr><tr><td>«(double tx, ...)»</td><td>Danh sách tham số, giống hệt trong lớp</td></tr></table>" }
        ],
        hook: { big: "Kiểu trả về, tên lớp, hai dấu hai chấm, tên hàm", h: "Thứ tự luôn là «void TPoint::showData()». Viết «TPoint::void showData()» là sai." },
        recall: [{ q: "Hai bước viết phương thức ngoài lớp?", a: "Bước 1: khai báo nguyên mẫu trong lớp, có «;». Bước 2: định nghĩa ngoài lớp, thêm «TênLớp::» trước tên hàm." }],
        fill: { q: "Viết phần định nghĩa ngoài lớp cho hàm «double tong();» của lớp TPoint.", code: R`§ §tong() {
  return x + y + z;
}`, ans: [["double"], ["TPoint::"]], e: "Kiểu trả về trước, rồi «TPoint::», rồi tên hàm." },
        quiz: [
          { q: "Dòng nào định nghĩa đúng phương thức «void in();» của lớp A ở ngoài lớp?", o: ["void A::in() { }", "A::void in() { }", "void A.in() { }", "void in()::A { }"], a: 0, e: "Kiểu trả về, tên lớp, «::», tên hàm." },
          { q: "Toán tử «::» có tên là gì?", o: ["Toán tử truy cập thành viên trực tiếp", "Toán tử xác định phạm vi", "Toán tử gán"], a: 1, e: "Toán tử truy cập thành viên trực tiếp là dấu chấm." }
        ]
      },
      {
        id: "k1.4", title: "Đóng gói: khóa cửa phòng", sub: "public, private, protected",
        guess: { q: "Số dư ngân hàng nên để ai cũng sửa trực tiếp được, hay phải qua quầy giao dịch?", o: ["Ai cũng sửa được cho nhanh", "Phải qua quầy giao dịch"], a: 1, e: "Số dư là <b>private</b>. Quầy giao dịch là phương thức <b>public</b>." },
        ideas: [
          { t: "Ba loại cửa", h: "", html: "<table><tr><th>Nhãn</th><th>Ai vào được</th><th>Hình dung</th></tr><tr><td>«public»</td><td>Mọi nơi trong chương trình</td><td>Phòng khách</td></tr><tr><td>«private»</td><td>Hàm thành phần và hàm bạn của lớp đó</td><td>Két sắt</td></tr><tr><td>«protected»</td><td>Như private, thêm các lớp con kế thừa</td><td>Phòng gia đình</td></tr></table>", after: "Không ghi nhãn nào thì C++ ngầm hiểu là <b>private</b>. Một nhãn có tác dụng cho đến khi gặp nhãn khác.", note: "Bài 9 chỉ viết protected dành cho hàm thành phần của chính lớp. Phần “lớp con cũng dùng được” nằm ở bài 11, trang 7." },
          { t: "Cùng lớp đó, giờ đổi sang private", h: "Dữ liệu bị khóa, nên «main» không gán trực tiếp được nữa. Đoạn này <b>không dịch được</b>:", code: R`class TPoint {
private:
  double x, y, z;
public:
  void setData(double tx, double ty, double tz) {
    x = tx;  y = ty;  z = tz;
  }
};

int main() {
  TPoint p1, p2;
  p1.x = 1;             // LOI: x la private
  p2.setData(4, 5, 6);  // dung: di qua ham public
}`, fail: 1, after: "Vì sao «setData» vẫn đụng được x? Vì nó là <b>người trong nhà</b>, tức hàm thành phần của lớp." },
          { t: "Vì sao phải khóa?", h: "Vì qua cửa thì kiểm tra được. Hàm «setBanKinh» dưới đây chặn được số âm, còn gán thẳng «c.r = -5» thì không ai chặn.", code: R`class TCircle {
private:
  double r;
public:
  void setBanKinh(double tr) { r = (tr > 0) ? tr : 1; }
  double getBanKinh() { return r; }
};
int main() {
  TCircle c;
  c.setBanKinh(-5);
  cout << c.getBanKinh();
}`, out: "1", after: "Cặp hàm này gọi là hàm <b>thiết lập</b> (set) và hàm <b>lấy</b> (get) giá trị. Bài thực hành nào của thầy cũng cần." }
        ],
        hook: { big: "Dữ liệu để private, hàm để public. Quên ghi nhãn thì là private", h: "Gặp câu “có truy cập được không”, hỏi: dòng này đang đứng <b>trong</b> lớp hay <b>ngoài</b> lớp?" },
        recall: [
          { q: "Ba nhãn phân quyền, mỗi nhãn cho ai truy cập?", a: "public: mọi nơi. private: hàm thành phần và hàm bạn. protected: như private, thêm lớp dẫn xuất." },
          { q: "Không ghi nhãn thì sao?", a: "Mặc định là private." }
        ],
        fill: { q: "Khóa dữ liệu, mở hàm.", code: R`class TCircle {
§:
  double r;
§:
  void setR(double tr) { r = tr; }
  double getR() { § r; }
};`, ans: [["private"], ["public"], ["return"]], e: "Dữ liệu private, hàm public. Hàm get trả giá trị về bằng «return»." },
        quiz: [
          { q: "Vì sao đoạn này không dịch được?", code: R`class A {
  int n;
public:
  void set(int k) { n = k; }
};
int main() {
  A a;
  a.set(3);
  cout << a.n;
}`, fail: 1, o: ["n là private nên main không đọc được", "Hàm set không được gán n", "Thiếu nhãn protected"], a: 0, e: "Không ghi nhãn trước «int n» nên n là private." },
          { q: "Hàm nào truy cập được thành phần private của lớp?", o: ["Mọi hàm", "Chỉ hàm main", "Hàm thành phần và hàm bạn của lớp"], a: 2, e: "Hàm bạn sẽ học ở ngày 2." }
        ]
      },
      {
        id: "k1.5", title: "Con trỏ this: “của tôi”", sub: "Khi tham số trùng tên thuộc tính",
        guess: { q: "Trong hàm có tham số tên x, và lớp cũng có thuộc tính x. Viết «x = x;» thì chuyện gì xảy ra?", o: ["Thuộc tính x nhận giá trị mới", "Tham số tự gán cho chính nó, thuộc tính không đổi"], a: 1, e: "Trong hàm, tên gần nhất thắng: x là tham số. Muốn nói tới thuộc tính phải thêm «this->»." },
        ideas: [
          { t: "this là ngón tay chỉ vào chính mình", h: "Mỗi lớp có sẵn một con trỏ tên «this», trỏ đến chính <b>đối tượng hiện thời</b>, tức đối tượng đang gọi hàm.<br><br>«this->x» đọc là “x của tôi”. Con trỏ thì dùng mũi tên «->», không dùng dấu chấm.",
            code: R`class TPoint {
public:
  double x, y, z;
  void setData(double x, double y, double z) {
    this->x = x;
    this->y = y;
    this->z = z;
  }
};

int main() {
  TPoint p1;
  p1.setData(7, 8, 9);
  cout << p1.x << " " << p1.y << " " << p1.z;
}`, out: "7 8 9",
            steps: [
              ["TPoint p1", "p1 x=? y=? z=?", "", "Tạo p1, ba ô đang là rác."],
              ["p1.setData(7", "p1 x=? y=? z=?; tham~số x=7 y=8 z=9; this trỏ=p1", "", "Giờ có <b>hai</b> cái tên x: x của p1 và x tham số. p1 gọi hàm nên «this» trỏ vào p1."],
              ["this->x = x", "p1 x=7 y=? z=?; tham~số x=7 y=8 z=9; this trỏ=p1", "", "Bên trái: x của tôi (p1). Bên phải: x tham số."],
              ["this->y = y", "p1 x=7 y=8 z=?; tham~số x=7 y=8 z=9; this trỏ=p1", "", "Tương tự với y."],
              ["this->z = z", "p1 x=7 y=8 z=9; tham~số x=7 y=8 z=9; this trỏ=p1", "", "Tương tự với z."],
              ["cout << p1.x", "p1 x=7 y=8 z=9", "7 8 9", "Hết hàm, tham số và «this» biến mất, p1 còn nguyên."]
            ], note: "Trang 17 thiếu dấu «;» ở dòng «this->z = z». Chép nguyên sẽ báo lỗi." }
        ],
        hook: { big: "this->x là “x của tôi”", h: "Chỉ bắt buộc khi tham số trùng tên thuộc tính. Đặt tên tham số khác đi (tx, ty) thì không cần." },
        recall: [{ q: "«this» là gì, khi nào cần dùng?", a: "Con trỏ có sẵn trong lớp, trỏ đến đối tượng hiện thời. Cần khi tham số trùng tên thuộc tính." }],
        fill: { q: "Gán tham số r cho thuộc tính r.", code: R`void setR(double r) {
  § = r;
}`, ans: [["this->r", "(*this).r"]], e: "this là con trỏ nên dùng «->»." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`class A {
public:
  int n;
  void set1(int n) { this->n = n; }
  void set2(int n) { n = n; }
};
int main() {
  A a;
  a.set1(5);
  a.set2(9);
  cout << a.n;
}`, out: "5", o: ["5", "9", "14"], a: 0, e: "«set2» chỉ gán tham số cho chính nó, nên a.n vẫn là 5." },
          { q: "«this» trỏ đến đâu?", o: ["Lớp cơ sở", "Đối tượng đang gọi phương thức", "Hàm main"], a: 1, e: "Slide gọi là đối tượng hiện thời." }
        ]
      },
      {
        id: "k1.6", title: "Phương thức tạo", sub: "Bốn kiểu khởi tạo đối tượng",
        guess: { q: "Mua điện thoại mới, mở hộp ra đã có sẵn ngôn ngữ, giờ, hình nền. Ai cài?", o: ["Tự nó, lúc xuất xưởng", "Mình phải cài từng cái"], a: 0, e: "Phương thức tạo chính là bước “xuất xưởng”: <b>tự chạy một lần</b> khi khai báo đối tượng." },
        ideas: [
          { t: "Ba đặc điểm nhận dạng", h: "Phương thức tạo (constructor):<br>1. <b>Trùng tên với lớp</b>, đúng cả hoa thường.<br>2. <b>Không có kiểu trả về</b>, kể cả «void» cũng không ghi.<br>3. <b>Tự động chạy đúng một lần</b> khi khai báo đối tượng.<br><br>Dùng để khởi tạo giá trị cho thuộc tính, hết cảnh giá trị rác." },
          { t: "Ba cách tạo, chạy từng dòng", h: "Trình biên dịch nhìn số tham số để chọn hàm tạo. Đây là <b>nạp chồng</b>.",
            code: R`class TPoint {
public:
  double x, y, z;
  TPoint() {                                  // mac dinh
    x = 1;  y = 1;  z = 1;
  }
  TPoint(double tx, double ty, double tz) {   // co tham so
    x = tx;  y = ty;  z = tz;
  }
  TPoint(const TPoint &tp) {                  // sao chep
    x = tp.x;  y = tp.y;  z = tp.z;
  }
};

int main() {
  TPoint p1;
  TPoint p2(1, 2, 3);
  TPoint p3(p2);
  cout << p1.z << p2.z << p3.z;
}`, out: "133",
            steps: [
              ["TPoint p1;", "", "", "Không có ngoặc, không có tham số. C++ đi tìm hàm tạo không tham số."],
              ["TPoint() {", "p1 x=1 y=1 z=1", "", "Hàm tạo <b>mặc định</b> chạy."],
              ["TPoint p2(1", "p1 x=1 y=1 z=1", "", "Có ba số, vậy phải là hàm tạo ba tham số."],
              ["TPoint(double tx", "p1 x=1 y=1 z=1; p2 x=1 y=2 z=3", "", "Hàm tạo <b>có tham số</b> chạy."],
              ["TPoint p3(p2)", "p1 x=1 y=1 z=1; p2 x=1 y=2 z=3", "", "Đưa vào một TPoint khác, vậy là hàm tạo sao chép."],
              ["TPoint(const TPoint", "p1 x=1 y=1 z=1; p2 x=1 y=2 z=3; p3 x=1 y=2 z=3", "", "Hàm tạo <b>sao chép</b> chạy. tp chính là p2."],
              ["cout << p1.z", "p1 x=1 y=1 z=1; p2 x=1 y=2 z=3; p3 x=1 y=2 z=3", "133", "In 1, 3, 3 liền nhau."]
            ], note: "Slide viết «TPoint(TPoint &tp)». Mình thêm «const» để hàm nhận được cả đối tượng tạm, viết vậy an toàn hơn. Dấu «&» thì bắt buộc phải có." },
          { t: "Kiểu thứ tư: tham số mặc định", h: "Một hàm tạo gánh được nhiều cách gọi. Thiếu số nào thì lấy giá trị mặc định của số đó.", code: R`class TPoint {
public:
  double x, y, z;
  TPoint(double tx = 1, double ty = 1, double tz = 1) {
    x = tx;  y = ty;  z = tz;
  }
  void showData() { cout << x << " " << y << " " << z << endl; }
};
int main() {
  TPoint a;           // 1 1 1
  TPoint b(5);        // 5 1 1
  TPoint c(5, 6, 7);  // 5 6 7
  a.showData();  b.showData();  c.showData();
}`, out: "1 1 1\n5 1 1\n5 6 7\n", after: "Đừng viết kiểu này <b>cùng lúc</b> với «TPoint()». Gọi «TPoint a;» máy sẽ không biết chọn hàm nào và báo lỗi." }
        ],
        hook: { big: "Trùng tên lớp, không kiểu trả về, tự chạy khi sinh ra", h: "Bốn kiểu: mặc định, có tham số, tham số mặc định, sao chép." },
        recall: [
          { q: "Ba đặc điểm của phương thức tạo?", a: "Tên trùng tên lớp; không có kiểu trả về (cả void cũng không); tự chạy một lần khi khai báo đối tượng." },
          { q: "Kể bốn kiểu phương thức tạo.", a: "Mặc định (không tham số), có tham số, có tham số mặc định, sao chép (tham số là một đối tượng cùng lớp)." }
        ],
        fill: { q: "Viết hàm tạo mặc định cho r = 1, và hàm tạo sao chép.", code: R`class TCircle {
  double r;
public:
  §() { r = 1; }
  TCircle(const TCircle §c) { r = §; }
};`, ans: [["TCircle"], ["&"], ["c.r"]], e: "Hàm tạo trùng tên lớp. Hàm tạo sao chép nhận tham chiếu «&» rồi chép từng thuộc tính." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`class A {
public:
  int n;
  A() { n = 0; cout << "M"; }
  A(int k) { n = k; cout << "T"; }
  A(const A &a) { n = a.n; cout << "S"; }
};
int main() {
  A x(3);
  A y;
  A z(x);
  cout << z.n;
}`, out: "TMS3", o: ["TMS3", "MTS3", "TMS0", "TMT3"], a: 0, e: "x(3) → T, y → M, z(x) → S, z.n chép từ x nên là 3." },
          { q: "Phương thức tạo của lớp A viết đúng là:", o: ["void A() { }", "A() { }", "int A() { }", "a() { }"], a: 1, e: "Không ghi kiểu trả về, đúng cả hoa thường." },
          { q: "Phương thức tạo được gọi khi nào?", o: ["Khi viết p.TPoint();", "Tự động khi khai báo đối tượng", "Khi chương trình kết thúc"], a: 1, e: "Tự chạy một lần duy nhất." }
        ]
      },
      {
        id: "k1.7", title: "Phương thức hủy", sub: "Dọn dẹp khi đối tượng mất đi",
        guess: { q: "Xếp chồng đĩa: đặt đĩa 1, rồi đĩa 2 lên trên. Lúc dọn thì lấy đĩa nào trước?", o: ["Đĩa 1", "Đĩa 2"], a: 1, e: "Đối tượng cũng vậy: tạo sau thì hủy trước." },
        ideas: [
          { t: "Giống hàm tạo, thêm dấu ngã", h: "Phương thức hủy (destructor) tự chạy một lần khi đối tượng bị hủy, dùng để “dọn dẹp”.", html: "<table><tr><th></th><th>Phương thức tạo</th><th>Phương thức hủy</th></tr><tr><td>Tên</td><td>«TPoint»</td><td>«~TPoint»</td></tr><tr><td>Kiểu trả về</td><td>Không</td><td>Không</td></tr><tr><td>Tham số</td><td>Có thể có</td><td>Không bao giờ</td></tr><tr><td>Nạp chồng</td><td>Được, nhiều hàm</td><td>Không, chỉ có một</td></tr><tr><td>Chạy khi</td><td>Sinh ra</td><td>Mất đi</td></tr></table>" },
          { t: "Xem thứ tự tạo và hủy", h: "Biến khai báo trong «{ }» sẽ bị hủy khi gặp dấu «}» của khối đó.",
            code: R`class A {
public:
  int n;
  A(int k) { n = k;  cout << "Tao " << n << endl; }
  ~A() { cout << "Huy " << n << endl; }
};

int main() {
  A a(1);
  A b(2);
  cout << "Xong" << endl;
}  // het main`, out: "Tao 1\nTao 2\nXong\nHuy 2\nHuy 1\n",
            steps: [
              ["A a(1)", "a n=1", "Tao 1", "a sinh ra, hàm tạo chạy."],
              ["A b(2)", "a n=1; b n=2", "Tao 1\nTao 2", "b sinh ra sau, nằm trên cùng."],
              ["\"Xong\"", "a n=1; b n=2", "Tao 1\nTao 2\nXong", "Chưa ai bị hủy."],
              ["het main", "a n=1", "Tao 1\nTao 2\nXong\nHuy 2", "Gặp «}». b tạo sau nên hủy trước."],
              ["het main", "", "Tao 1\nTao 2\nXong\nHuy 2\nHuy 1", "Rồi tới a."]
            ] }
        ],
        hook: { big: "Dấu ngã là dấu hủy. Sinh sau, mất trước", h: "Không kiểu trả về, không tham số, không nạp chồng, chỉ có một." },
        recall: [
          { q: "Phương thức hủy có những đặc trưng nào?", a: "Tên là ~ cộng tên lớp; không kiểu trả về, không trả kết quả, không tham số; chỉ có một và không nạp chồng được." },
          { q: "Tạo a, b, c theo thứ tự. Hủy theo thứ tự nào?", a: "c, b, a." }
        ],
        fill: { q: "Viết phương thức hủy cho lớp TPoint.", code: R`§§() {
  cout << "Huy doi tuong";
}`, ans: [["~"], ["TPoint"]], e: "«~TPoint()», không có gì đứng trước." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`class A {
public:
  char c;
  A(char k) { c = k; cout << c; }
  ~A() { cout << "-" << c; }
};
int main() {
  A x('x');
  { A y('y'); }
  A z('z');
}`, out: "xy-yz-z-x", o: ["xy-yz-z-x", "xyz-z-y-x", "xyz-x-y-z"], a: 0, e: "y nằm trong khối riêng nên bị hủy ngay khi hết khối, trước cả khi z sinh ra." },
          { q: "Một lớp có tối đa mấy phương thức hủy?", o: ["1", "2", "Bao nhiêu cũng được"], a: 0, e: "Không có tham số thì không thể nạp chồng." }
        ]
      },
      {
        id: "k1.8", title: "Không gian tên", sub: "namespace và using",
        guess: { q: "Bạn vẫn viết «using namespace std;» ở đầu bài. Bỏ dòng đó đi thì «cout» phải viết thế nào?", o: ["cout như cũ", "std::cout", "cout::std"], a: 1, e: "cout sống trong “khu phố” tên std. Không khai using thì phải ghi đủ địa chỉ." },
        ideas: [
          { t: "Khu phố của các lớp", h: "Không gian tên gom các lớp, đối tượng liên quan thành một nhóm. Hai nhóm có thể cùng có lớp TPoint mà không đụng nhau. Các không gian tên có thể lồng nhau.", code: R`namespace TNSSpace {
  class TPoint {
    double x, y, z;
  public:
    TPoint(double tx = 1, double ty = 1, double tz = 1) {
      x = tx;  y = ty;  z = tz;
    }
    void showData() { cout << x << " " << y << " " << z << endl; }
  };
}

int main() {
  TNSSpace::TPoint p1;            // ghi du dia chi
  TNSSpace::TPoint p2(1, 2, 3);
  p1.showData();
  p2.showData();
}`, out: "1 1 1\n1 2 3\n", after: "Lười ghi tiền tố thì khai «using namespace TNSSpace;» một lần, sau đó viết «TPoint p1;» là được." }
        ],
        hook: { big: "namespace là khu phố, :: là địa chỉ, using là khỏi ghi địa chỉ", h: "Dấu «::» ở đây vẫn mang nghĩa “thuộc về”, y như lúc viết hàm ngoài lớp." },
        recall: [{ q: "Hai cách dùng lớp TPoint nằm trong namespace TNSSpace?", a: "Ghi tiền tố «TNSSpace::TPoint p;», hoặc khai «using namespace TNSSpace;» rồi viết «TPoint p;»." }],
        quiz: [
          { q: "Chương trình in ra gì?", code: R`namespace A { int n = 1; }
namespace B { int n = 2; }
int main() {
  cout << A::n + B::n * 10;
}`, out: "21", o: ["21", "12", "30", "Lỗi vì trùng tên n"], a: 0, e: "1 + 2 × 10 = 21. Hai n ở hai không gian tên nên không trùng." }
        ]
      }
    ],
    labs: [
      {
        id: "b9.1", title: "Bài 9.1: Lớp HOCSINH", sub: "Nhập điểm, tính trung bình, phân loại", inc: "#include <string>\n",
        de: "Xây dựng lớp HOCSINH. Dữ liệu: họ tên, điểm toán, lý, hóa, trung bình. Hàm: nhập dữ liệu, tính trung bình, phân loại (Giỏi, Khá, TB, Yếu), hiển thị.",
        hints: ["Gạch chân danh từ và động từ trong đề. Danh từ (họ tên, điểm) thành thuộc tính private. Động từ (nhập, tính, phân loại, hiển thị) thành phương thức public.", "Hàm nhập không cần tham số. Bên trong dùng «getline(cin, hoTen)» vì tên có dấu cách.", "Hàm phân loại trả về «string», dùng chuỗi «if» đi từ điểm cao xuống thấp. Đề không cho mốc điểm nên lấy 8, 6.5, 5.", "Trong main chỉ cần: tạo đối tượng, gọi «nhap()», «tinhTB()», «hienThi()»."],
        code: R`class HOCSINH {
private:
  string hoTen;
  float toan, ly, hoa, tb;
public:
  void nhap() {
    cout << "Ho ten: ";
    getline(cin, hoTen);
    cout << "Diem toan, ly, hoa: ";
    cin >> toan >> ly >> hoa;
  }
  void tinhTB() {
    tb = (toan + ly + hoa) / 3;
  }
  string phanLoai() {
    if (tb >= 8)   return "Gioi";
    if (tb >= 6.5) return "Kha";
    if (tb >= 5)   return "TB";
    return "Yeu";
  }
  void hienThi() {
    cout << hoTen << " - TB: " << tb << " - " << phanLoai() << endl;
  }
};

int main() {
  HOCSINH hs;
  hs.nhap();
  hs.tinhTB();
  hs.hienThi();
  return 0;
}`, in: "Thanh Huyen\n8 9 7\n", out: "Ho ten: Diem toan, ly, hoa: Thanh Huyen - TB: 8 - Gioi\n",
        why: "«phanLoai()» gọi được ngay trong «hienThi()» mà không cần dấu chấm, vì cả hai cùng thuộc một đối tượng."
      },
      {
        id: "b9.2t", title: "Bài 9.2: Lớp Time", sub: "Cộng một giây, in hh:mm:ss", inc: "#include <iomanip>\n",
        de: "Lớp Time có hour, minute, second (private, mặc định 0), hàm tạo «Time(h, m, s)», các hàm get và set, «setTime», «print()» in dạng hh:mm:ss, «nextSecond()» cộng thêm 1 giây.<br><br>Trong hình của thầy, dấu trừ nghĩa là private, dấu cộng nghĩa là public.",
        hints: ["Hàm tạo với tham số mặc định: «Time(int h = 0, int m = 0, int s = 0)».", "«nextSecond()»: tăng giây. Giây tới 60 thì về 0 và tăng phút. Phút tới 60 thì về 0 và tăng giờ. Giờ tới 24 thì về 0.", "In đủ hai chữ số: «setfill('0')» và «setw(2)» trong thư viện «iomanip». Nhớ ghi «setw(2)» trước <b>từng</b> số."],
        code: R`class Time {
private:
  int hour, minute, second;
public:
  Time(int h = 0, int m = 0, int s = 0) { setTime(h, m, s); }
  int getHour()   { return hour; }
  int getMinute() { return minute; }
  int getSecond() { return second; }
  void setHour(int h)   { hour = h; }
  void setMinute(int m) { minute = m; }
  void setSecond(int s) { second = s; }
  void setTime(int h, int m, int s) {
    hour = h;  minute = m;  second = s;
  }
  void print() {
    cout << setfill('0') << setw(2) << hour << ":"
         << setw(2) << minute << ":" << setw(2) << second << endl;
  }
  void nextSecond() {
    second++;
    if (second == 60) { second = 0;  minute++; }
    if (minute == 60) { minute = 0;  hour++; }
    if (hour == 24)   { hour = 0; }
  }
};

int main() {
  Time t(23, 59, 59);
  t.print();
  t.nextSecond();
  t.print();
  return 0;
}`, out: "23:59:59\n00:00:00\n",
        why: "Luôn thử với giá trị hiểm nhất: 23:59:59. Nó làm cả ba lệnh «if» cùng chạy."
      },
      {
        id: "b9.2c", title: "Bài 9.2: Lớp Hình tròn", sub: "Ba hàm tạo, hàm hủy, set và get", inc: "#include <string>\n",
        de: "Lớp Hình tròn có bán kính (double), màu sắc (string). Viết ba phương thức tạo và phương thức hủy, thiết lập và lấy bán kính, màu sắc, hiển thị, tính diện tích. Khai báo ba đối tượng với ba cách khởi tạo.",
        hints: ["Ba hàm tạo: mặc định, có tham số, sao chép. Ba đối tượng: «a;», «b(2, \"do\");», «c(b);».", "Diện tích là 3.14 × r × r.", "Hàm hủy chỉ cần in một dòng để thấy nó chạy."],
        code: R`class HinhTron {
private:
  double r;
  string mau;
public:
  HinhTron() { r = 1;  mau = "trang"; }
  HinhTron(double tr, string tmau) { r = tr;  mau = tmau; }
  HinhTron(const HinhTron &h) { r = h.r;  mau = h.mau; }
  ~HinhTron() { cout << "Huy hinh " << mau << endl; }

  void setBanKinh(double tr) { r = tr; }
  double getBanKinh() { return r; }
  void setMau(string tmau) { mau = tmau; }
  string getMau() { return mau; }

  double dienTich() { return 3.14 * r * r; }
  void hienThi() {
    cout << "r = " << r << ", mau " << mau
         << ", dien tich " << dienTich() << endl;
  }
};

int main() {
  HinhTron a;
  HinhTron b(2, "do");
  HinhTron c(b);
  c.setMau("xanh");
  a.hienThi();
  b.hienThi();
  c.hienThi();
  return 0;
}`, out: "r = 1, mau trang, dien tich 3.14\nr = 2, mau do, dien tich 12.56\nr = 2, mau xanh, dien tich 12.56\nHuy hinh xanh\nHuy hinh do\nHuy hinh trang\n",
        why: "Đổi màu c không làm đổi b, vì c là <b>bản chép</b>. Ba dòng cuối cho thấy hủy ngược thứ tự tạo."
      }
    ]
  });
})();
