// Ngày 2: bám Lecture 10 (Nạp chồng, hàm bạn) và phần đầu Lecture 11 (Kế thừa).
window.KTLT = window.KTLT || [];
(function () {
  const R = String.raw;
  window.KTLT.push({
    id: 2, title: "Toán tử, hàm bạn, kế thừa",
    story: "Nhân vật mới là «TFraction», một phân số có tử a và mẫu b. Mục tiêu: viết được «p3 = p1 + p2» với phân số tự nhiên như với số nguyên. Cuối ngày làm quen kế thừa.",
    lessons: [
      {
        id: "k2.1", title: "Dạy máy cộng phân số", sub: "Nạp chồng toán tử hai ngôi",
        guess: { q: "Máy biết tính 1 + 2. Có hai phân số p1 = 1/3 và p2 = 3/4 kiểu «TFraction» do bạn tự tạo. Viết «p1 + p2» máy có hiểu không?", o: ["Hiểu ngay", "Không, phải dạy nó cách cộng"], a: 1, e: "Kiểu do bạn tạo ra thì bạn phải định nghĩa dấu + nghĩa là gì. Việc đó gọi là <b>nạp chồng toán tử</b>." },
        ideas: [
          { t: "p1 + p2 thật ra là một lời gọi hàm", h: "Viết «p1 + p2», máy đọc thành «p1.operator+(p2)».<br><br>Nghĩa là: <b>p1 gọi hàm tên “operator+”, đưa p2 vào làm tham số.</b> Thấy được điều này là hết khó.", html: "<table><tr><th>Viết</th><th>Máy hiểu</th></tr><tr><td>«p1 + p2»</td><td>«p1.operator+(p2)»</td></tr><tr><td>«p1 < p2»</td><td>«p1.operator<(p2)»</td></tr><tr><td>«p1 = p2»</td><td>«p1.operator=(p2)»</td></tr></table>", after: "Nạp chồng toán tử là một trường hợp của đa hình. Có thể viết nó thành <b>phương thức của lớp</b> hoặc thành <b>hàm bạn</b>." },
          { t: "Chạy từng dòng phép cộng", h: "Công thức: a/b + c/d = (a×d + b×c) / (b×d). Trong hàm, «a, b» là của người gọi (p1), «p.a, p.b» là của người được đưa vào (p2).",
            code: R`class TFraction {
private:
  int a;  // tu so
  int b;  // mau so
public:
  TFraction(int ta = 0, int tb = 1) {
    a = ta;
    b = (tb == 0) ? 1 : tb;
  }
  void showData() { cout << a << "/" << b << endl; }

  TFraction operator+(TFraction p) {
    TFraction kq;
    kq.a = a * p.b + b * p.a;
    kq.b = b * p.b;
    return kq;
  }
};

int main() {
  TFraction p1(1, 3);
  TFraction p2(3, 4);
  TFraction p3;
  p3 = p1 + p2;
  p3.showData();
}`, out: "13/12\n",
            steps: [
              ["TFraction p1(1", "p1 a=1 b=3", "", "p1 là 1/3."],
              ["TFraction p2(3", "p1 a=1 b=3; p2 a=3 b=4", "", "p2 là 3/4."],
              ["TFraction p3;", "p1 a=1 b=3; p2 a=3 b=4; p3 a=0 b=1", "", "Không đưa số nào nên lấy mặc định 0/1. Mẫu mặc định là 1 để không chia cho 0."],
              ["p3 = p1 + p2", "p1 a=1 b=3; p2 a=3 b=4; p3 a=0 b=1", "", "Máy đổi thành «p1.operator+(p2)» rồi nhảy vào hàm."],
              ["TFraction kq", "p1 a=1 b=3; p2 a=3 b=4; p3 a=0 b=1; p~(bản~chép~p2) a=3 b=4; kq a=0 b=1", "", "Tạo một phân số trống để chứa kết quả."],
              ["kq.a = a * p.b", "p1 a=1 b=3; p2 a=3 b=4; p3 a=0 b=1; p~(bản~chép~p2) a=3 b=4; kq a=13 b=1", "", "1 × 4 + 3 × 3 = 13. Chữ a đứng một mình là của p1."],
              ["kq.b = b * p.b", "p1 a=1 b=3; p2 a=3 b=4; p3 a=0 b=1; p~(bản~chép~p2) a=3 b=4; kq a=13 b=12", "", "3 × 4 = 12."],
              ["p3 = p1 + p2", "p1 a=1 b=3; p2 a=3 b=4; p3 a=13 b=12", "", "Trả kq về, gán vào p3. p1 và p2 không đổi."],
              ["p3.showData()", "p1 a=1 b=3; p2 a=3 b=4; p3 a=13 b=12", "13/12", "In kết quả."]
            ] },
          { t: "Trừ, nhân, chia: chép khung, đổi công thức", h: "Khung luôn là ba bước: tạo «kq», tính «kq», trả «kq». Đây là phần «TFraction» viết thêm:", code: R`TFraction operator-(TFraction p) {
  TFraction kq;
  kq.a = a * p.b - b * p.a;
  kq.b = b * p.b;
  return kq;
}
TFraction operator*(TFraction p) {
  TFraction kq;
  kq.a = a * p.a;
  kq.b = b * p.b;
  return kq;
}
TFraction operator/(TFraction p) {
  TFraction kq;
  kq.a = a * p.b;
  kq.b = b * p.a;
  return kq;
}` }
        ],
        hook: { big: "p1 + p2 chính là «p1.operator+(p2)»", h: "Bên trái dấu là người gọi. Bên phải dấu là tham số. Khung: tạo kq, tính kq, trả kq." },
        recall: [
          { q: "«p1 + p2» được máy hiểu thành lời gọi nào?", a: "«p1.operator+(p2)». p1 là đối tượng gọi, p2 là tham số." },
          { q: "Ba bước trong thân hàm «operator+»?", a: "Tạo đối tượng kq, tính các thuộc tính của kq, return kq." }
        ],
        fill: { q: "Hoàn thành phép nhân hai phân số.", code: R`TFraction §(TFraction p) {
  TFraction kq;
  kq.a = a * §;
  kq.b = b * p.b;
  § kq;
}`, ans: [["operator*"], ["p.a"], ["return"]], e: "Tên hàm là từ «operator» dính với ký hiệu." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`class A {
public:
  int n;
  A(int k = 0) { n = k; }
  A operator+(A p) {
    A kq;
    kq.n = n * 10 + p.n;
    return kq;
  }
};
int main() {
  A x(1), y(2);
  A z = y + x;
  cout << z.n;
}`, out: "21", o: ["21", "12", "3"], a: 0, e: "Bên trái là y nên n = 2, p.n = 1: 2 × 10 + 1 = 21. Dấu + làm gì là do bạn viết, không nhất thiết là cộng." },
          { q: "Toán tử + của lớp A, viết là phương thức thành phần, có mấy tham số?", o: ["0", "1", "2"], a: 1, e: "Toán hạng trái chính là đối tượng gọi, nên chỉ còn toán hạng phải." }
        ]
      },
      {
        id: "k2.2", title: "So sánh và gán", sub: "operator<, operator=",
        guess: { q: "Phép so sánh «p1 < p2» trả lời kiểu gì?", o: ["Một phân số", "Đúng hoặc sai"], a: 1, e: "Vì vậy hàm so sánh có kiểu trả về <b>bool</b>, không phải TFraction." },
        ideas: [
          { t: "Kiểu trả về đi theo câu hỏi", h: "Cộng hai phân số ra phân số, trả về «TFraction». So sánh ra đúng sai, trả về «bool».", code: R`class TFraction {
  int a, b;
public:
  TFraction(int ta = 0, int tb = 1) { a = ta;  b = (tb == 0) ? 1 : tb; }
  bool operator<(TFraction p) {
    double t1 = (double)a / b;
    double t2 = (double)p.a / p.b;
    return t1 < t2;
  }
};
int main() {
  TFraction p1(1, 3), p2(3, 4);
  if (p1 < p2) cout << "p1 nho hon";
  else cout << "p1 khong nho hon";
}`, out: "p1 nho hon", after: "Vì sao có «(double)a / b»? Vì int chia int bị cắt phần lẻ: 1/3 và 3/4 đều thành 0, so sánh sẽ sai.", note: "Slide viết «return (t1 < t2) ? true : false;». Viết gọn «return t1 < t2;» cho kết quả y hệt." },
          { t: "Toán tử gán", h: "Chép từng thuộc tính của bên phải sang bên trái (chính mình).", code: R`void operator=(TFraction p) {
  a = p.a;
  b = p.b;
}`, after: "Viết «void» như slide thì «p1 = p2» chạy tốt, nhưng «p1 = p2 = p3» thì không, vì p2 = p3 không trả về gì để gán tiếp." }
        ],
        hook: { big: "Tính toán trả về đối tượng, so sánh trả về bool", h: "Chia hai số nguyên để so sánh thì nhớ ép «(double)»." },
        recall: [
          { q: "«operator<» trả về kiểu gì? Vì sao phải ép (double)?", a: "Trả về bool. Ép double vì int chia int mất phần lẻ, so sánh sai." }
        ],
        fill: { q: "Viết toán tử so sánh bằng nhau cho phân số (nhân chéo).", code: R`§ operator§(TFraction p) {
  return a * p.b == b * §;
}`, ans: [["bool"], ["=="], ["p.a"]], e: "a/b = c/d khi a×d = b×c. Hai dấu bằng là so sánh, một dấu bằng là gán." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`int main() {
  int a = 1, b = 3;
  cout << a / b << " " << (double)a / 2;
}`, out: "0 0.5", o: ["0 0.5", "0.33 0.5", "0 0", "1 0.5"], a: 0, e: "int chia int cắt phần lẻ còn 0. Có ép double thì giữ phần lẻ." },
          { q: "Khai báo nào đúng cho phép so sánh lớn hơn?", o: ["bool operator>(TFraction p)", "TFraction operator>(TFraction p)", "bool >(TFraction p)"], a: 0, e: "Kết quả đúng sai nên là bool, và phải có từ «operator»." }
        ]
      },
      {
        id: "k2.3", title: "++p và p++ khác nhau chỗ nào", sub: "Nạp chồng toán tử một ngôi",
        guess: { q: "Cho a = 5. Viết «b = a++;» thì b bằng mấy?", o: ["5", "6"], a: 0, e: "a++: <b>đưa giá trị cũ ra trước, rồi mới tăng</b>. b = 5, còn a = 6." },
        ideas: [
          { t: "Dấu ++ đứng đâu?", h: "Đứng <b>trước</b> (tiền tố): tăng trước, trả giá trị <b>mới</b>.<br>Đứng <b>sau</b> (hậu tố): trả giá trị <b>cũ</b>, tăng sau.<br><br>Hai hàm trùng tên «operator++», nên C++ quy ước hậu tố thêm chữ «int» trong ngoặc để phân biệt. Chữ int đó chỉ là <b>ký hiệu</b>, không dùng vào việc gì." },
          { t: "Tăng phân số thêm 1 đơn vị", h: "a/b + 1 = (a + b)/b, nên chỉ cần «a += b». Nhìn kỹ lúc nào kq chép giá trị.",
            code: R`class TFraction {
  int a, b;
public:
  TFraction(int ta = 0, int tb = 1) { a = ta;  b = tb; }
  void showData() { cout << a << "/" << b << endl; }

  TFraction operator++() {      // tien to: ++p
    a += b;                     // tang truoc
    TFraction kq(a, b);
    return kq;
  }
  TFraction operator++(int) {   // hau to: p++
    TFraction kq(a, b);         // giu ban cu
    a += b;  // tang sau
    return kq;
  }
};

int main() {
  TFraction p(1, 3), x, y;
  x = p++;
  y = ++p;
  x.showData();
  y.showData();
}`, out: "1/3\n7/3\n",
            steps: [
              ["TFraction p(1", "p a=1 b=3; x a=0 b=1; y a=0 b=1", "", "p = 1/3."],
              ["x = p++", "p a=1 b=3; x a=0 b=1; y a=0 b=1", "", "Dấu ++ đứng sau: gọi hàm có chữ «int»."],
              ["// giu ban cu", "p a=1 b=3; x a=0 b=1; y a=0 b=1; kq a=1 b=3", "", "Chép bản <b>cũ</b> vào kq trước."],
              ["// tang sau", "p a=4 b=3; x a=0 b=1; y a=0 b=1; kq a=1 b=3", "", "Rồi mới tăng p thành 4/3."],
              ["x = p++", "p a=4 b=3; x a=1 b=3; y a=0 b=1", "", "x nhận bản cũ 1/3. p đã là 4/3."],
              ["y = ++p", "p a=4 b=3; x a=1 b=3; y a=0 b=1", "", "Dấu ++ đứng trước: gọi hàm ngoặc rỗng."],
              ["// tang truoc", "p a=7 b=3; x a=1 b=3; y a=0 b=1", "", "Tăng <b>trước</b>: p thành 7/3."],
              ["y = ++p", "p a=7 b=3; x a=1 b=3; y a=7 b=3", "", "y nhận bản mới 7/3."],
              ["x.showData()", "p a=7 b=3; x a=1 b=3; y a=7 b=3", "1/3", "x giữ bản cũ 1/3."],
              ["y.showData()", "p a=7 b=3; x a=1 b=3; y a=7 b=3", "1/3\n7/3", "x và y khác nhau đúng ở chỗ này."]
            ] }
        ],
        hook: { big: "Có chữ int là p++ (hậu tố): giữ bản cũ rồi mới tăng", h: "Ngoặc rỗng là ++p (tiền tố): tăng rồi mới trả." },
        recall: [
          { q: "Phân biệt «operator++()» và «operator++(int)».", a: "Ngoặc rỗng: tiền tố ++p, tăng rồi trả giá trị mới. Có int: hậu tố p++, trả giá trị cũ." }
        ],
        fill: { q: "Hoàn thành toán tử giảm <b>hậu tố</b> (p--) cho phân số.", code: R`TFraction operator--(§) {
  TFraction kq(a, b);
  a § b;
  return §;
}`, ans: [["int"], ["-="], ["kq"]], e: "Hậu tố thì thêm int, giữ bản cũ trong kq, giảm rồi trả kq." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`int main() {
  int a = 5;
  int b = a++;
  int c = ++a;
  cout << a << b << c;
}`, out: "757", o: ["757", "756", "767"], a: 0, e: "b nhận 5, a thành 6. Rồi a thành 7, c nhận 7." },
          { q: "Chữ «int» trong «operator++(int)» dùng để làm gì?", o: ["Truyền số đơn vị cần tăng", "Đánh dấu đây là dạng hậu tố", "Kiểu trả về"], a: 1, e: "Chỉ để phân biệt hai hàm trùng tên." }
        ]
      },
      {
        id: "k2.4", title: "Hàm bạn: người ngoài có chìa khóa", sub: "Từ khóa friend",
        guess: { q: "Cô bạn thân không phải người trong nhà, nhưng bạn đưa chìa khóa cho cô ấy. Cô ấy vào được phòng riêng không?", o: ["Không, vì không phải người nhà", "Được, vì mình đã cho phép"], a: 1, e: "Hàm bạn là hàm bên ngoài, được lớp cho phép chạm vào phần <b>private</b> và <b>protected</b>." },
        ideas: [
          { t: "Khai báo trong lớp, viết ngoài lớp", h: "Trong lớp ghi «friend» để “đưa chìa khóa”. Ra ngoài viết như một hàm bình thường: <b>không</b> có «friend», <b>không</b> có «TPoint::».", code: R`class TPoint {
private:
  double x, y;
public:
  TPoint(double tx = 0, double ty = 0) { x = tx;  y = ty; }
  friend bool compare(TPoint A, TPoint B);   // dua chia khoa
};

bool compare(TPoint A, TPoint B) {           // ham tu do
  return A.x == B.x && A.y == B.y;
}

int main() {
  TPoint p1(1, 2), p2(1, 2);
  cout << compare(p1, p2);
}`, out: "1", after: "In ra 1 vì «cout» hiển thị true là 1, false là 0." },
          { t: "Hàm bạn khác hàm thành phần thế nào?", h: "", html: "<table><tr><th></th><th>Hàm thành phần</th><th>Hàm bạn</th></tr><tr><td>Thuộc lớp?</td><td>Có</td><td>Không, là hàm tự do</td></tr><tr><td>Cách gọi</td><td>«A.compare(B)»</td><td>«compare(A, B)»</td></tr><tr><td>Có «this»?</td><td>Có</td><td>Không</td></tr><tr><td>Đụng được private?</td><td>Có</td><td>Có</td></tr></table>", after: "Một hàm có thể là bạn của <b>nhiều lớp</b>, lớp nào cũng phải tự khai báo bạn. Hàm thành phần của lớp này cũng có thể là bạn của lớp kia. Quan hệ bạn chỉ <b>một chiều</b>: lớp cho phép hàm, hàm không cho lại gì cả." }
        ],
        hook: { big: "Hàm bạn: người ngoài, nhưng có chìa khóa vào private", h: "Chữ «friend» chỉ viết một lần, ở trong lớp." },
        recall: [
          { q: "Hàm bạn là gì, gọi thế nào?", a: "Là hàm không thuộc lớp nhưng được truy cập private và protected. Gọi trực tiếp «compare(A, B)», không cần đối tượng và dấu chấm." },
          { q: "Một hàm làm bạn của hai lớp thì khai báo ở đâu?", a: "Khai báo friend trong cả hai lớp." }
        ],
        fill: { q: "Cho hàm «tong» làm bạn của lớp A.", code: R`class A {
  int n;
public:
  A(int k) { n = k; }
  § int tong(A p, A q);
};
int §(A p, A q) {
  return p.n + q.n;
}`, ans: [["friend"], ["tong"]], e: "Ở ngoài lớp không ghi «A::», vì hàm bạn không thuộc lớp A." },
        quiz: [
          { q: "«compare» là hàm bạn của TPoint. Lời gọi nào đúng?", o: ["p1.compare(p2)", "compare(p1, p2)", "TPoint::compare(p1, p2)"], a: 1, e: "Hàm bạn không thuộc lớp nên gọi trực tiếp." },
          { q: "Phát biểu nào SAI về hàm bạn?", o: ["Truy cập được thành phần private", "Có con trỏ this", "Có thể là bạn của nhiều lớp"], a: 1, e: "Không thuộc lớp nào thì không có «this»." }
        ]
      },
      {
        id: "k2.5", title: "2 + p thì ai gọi?", sub: "Toán tử là hàm bạn",
        guess: { q: "«p + 2» thì p gọi hàm. Còn «2 + p» thì ai gọi?", o: ["Số 2", "Không ai gọi được, vì 2 là số nguyên"], a: 1, e: "Số 2 không phải đối tượng, không có phương thức. Phải dùng <b>hàm bạn</b>." },
        ideas: [
          { t: "Hàm bạn nhận đủ hai vế", h: "Là hàm bạn thì không có “người gọi”, nên hai toán hạng đều là <b>tham số</b>. «2 + p» trở thành «operator+(2, p)».", code: R`class TFraction {
  int a, b;
public:
  TFraction(int ta = 0, int tb = 1) { a = ta;  b = (tb == 0) ? 1 : tb; }
  void showData() { cout << a << "/" << b << endl; }
  friend TFraction operator+(TFraction p1, TFraction p2);
  friend TFraction operator+(int t, TFraction p2);
};

TFraction operator+(TFraction p1, TFraction p2) {
  TFraction kq;
  kq.a = p1.a * p2.b + p1.b * p2.a;
  kq.b = p1.b * p2.b;
  return kq;
}
TFraction operator+(int t, TFraction p2) {
  TFraction kq;
  kq.a = t * p2.b + p2.a;
  kq.b = p2.b;
  return kq;
}

int main() {
  TFraction p(1, 3), q(3, 4), r;
  r = p + q;  r.showData();
  r = 2 + p;  r.showData();
}`, out: "13/12\n7/3\n" },
          { t: "Đếm tham số để không nhầm", h: "", html: "<table><tr><th>Toán tử</th><th>Là phương thức</th><th>Là hàm bạn</th></tr><tr><td>Hai ngôi (+, <span>&lt;</span>, ==)</td><td>1 tham số</td><td>2 tham số</td></tr><tr><td>Một ngôi (++p)</td><td>0 tham số</td><td>1 tham số</td></tr></table>", after: "Hàm bạn luôn nhiều hơn phương thức <b>một</b> tham số, vì không có người gọi." }
        ],
        hook: { big: "Vế trái không phải đối tượng của mình thì dùng hàm bạn", h: "Hai ngôi: phương thức có 1 tham số, hàm bạn có 2." },
        recall: [
          { q: "Vì sao «2 + p» phải viết bằng hàm bạn?", a: "Vế trái là số nguyên, không gọi phương thức được. Hàm bạn nhận cả hai vế làm tham số." },
          { q: "«operator+» có mấy tham số khi là phương thức, khi là hàm bạn?", a: "Phương thức: 1. Hàm bạn: 2." }
        ],
        fill: { q: "Viết hàm bạn tính «t * p» (số nguyên nhân phân số).", code: R`§ TFraction operator*(int t, TFraction p);   // trong lop

TFraction operator*(int t, TFraction p) {        // ngoai lop
  TFraction kq;
  kq.a = § * p.a;
  kq.b = §;
  return kq;
}`, ans: [["friend"], ["t"], ["p.b"]], e: "Nhân số nguyên vào tử, mẫu giữ nguyên." },
        quiz: [
          { q: "«friend A operator-(A x, A y);» thì «m - n» được hiểu là:", o: ["m.operator-(n)", "operator-(m, n)", "operator-(n, m)"], a: 1, e: "Vế trái là tham số thứ nhất, vế phải là tham số thứ hai." }
        ]
      },
      {
        id: "k2.6", title: "cout << p: in như số thường", sub: "Toán tử nhập >> và xuất <<",
        guess: { q: "Trong «cout << p», cái gì đứng bên trái dấu «<<»?", o: ["Phân số p", "cout, một đối tượng của thư viện C++"], a: 1, e: "Vế trái không phải lớp của mình. Theo bài trước, vậy phải dùng <b>hàm bạn</b>." },
        ideas: [
          { t: "Hai mẫu câu học thuộc", h: "Hai hàm này gần như không đổi giữa các bài, chỉ thay tên lớp và thuộc tính.", code: R`class TFraction {
  int a, b;
public:
  TFraction(int ta = 0, int tb = 1) { a = ta;  b = tb; }
  friend istream &operator>>(istream &is, TFraction &x);
  friend ostream &operator<<(ostream &os, const TFraction &x);
};

istream &operator>>(istream &is, TFraction &x) {
  is >> x.a >> x.b;
  return is;
}
ostream &operator<<(ostream &os, const TFraction &x) {
  os << x.a << "/" << x.b;
  return os;
}

int main() {
  TFraction p;
  cin >> p;                     // go: 3 4
  cout << "p = " << p << endl;
}`, in: "3 4\n", out: "p = 3/4\n" },
          { t: "Vì sao lại viết như vậy?", h: "<b>Vì sao «return os»?</b> Để nối tiếp được: «cout << p << endl». In xong p, trả lại cout để in tiếp endl.<br><br><b>Vì sao «&x» ở hàm nhập?</b> Vì phải <b>sửa</b> biến thật. Không có «&» thì chỉ sửa bản chép, nhập xong mất hết.<br><br><b>Vì sao trong hàm viết «os», không viết «cout»?</b> Vì hàm này còn dùng để ghi ra file.", note: "Hàm xuất trên slide nhận «const TFraction p» (không có «&») vẫn chạy đúng, chỉ là phải chép đối tượng. Riêng hàm nhập thì bắt buộc có «&»." }
        ],
        hook: { big: "istream >> cần & để sửa được, và luôn return luồng", h: "«istream &operator>>(istream &is, Lop &x)» và «ostream &operator<<(ostream &os, const Lop &x)»." },
        recall: [
          { q: "Vì sao «<<» và «>>» phải là hàm bạn?", a: "Vì vế trái là cout/cin (ostream/istream), không phải đối tượng của lớp mình." },
          { q: "Vì sao cuối hàm phải «return os;»?", a: "Trả lại luồng để viết nối tiếp «cout << p << endl»." }
        ],
        fill: { q: "Hoàn thành toán tử nhập cho lớp TPoint (x, y).", code: R`istream §operator>>(istream &is, TPoint §p) {
  § >> p.x >> p.y;
  return §;
}`, ans: [["&"], ["&"], ["is"], ["is"]], e: "Hai dấu «&», dùng luồng is và trả về is." },
        quiz: [
          { q: "Nếu viết «istream &operator>>(istream &is, TPoint p)» (thiếu & ở p) thì sao?", o: ["Không dịch được", "Dịch được, nhưng nhập xong biến gốc không đổi", "Chạy bình thường"], a: 1, e: "Hàm chỉ sửa trên bản chép của p." },
          { q: "Toán tử xuất của lớp A trả về kiểu gì?", o: ["void", "A", "ostream &"], a: 2, e: "Trả tham chiếu tới dòng xuất ostream để in nối tiếp." }
        ]
      },
      {
        id: "k2.7", title: "Kế thừa: dùng lại đồ có sẵn", sub: "Lớp cơ sở, lớp dẫn xuất",
        guess: { q: "Lớp Người đã có họ tên, ngày sinh, quê quán. Giờ viết lớp Sinh viên, làm thế nào gọn nhất?", o: ["Chép lại hết rồi thêm mã SV", "Lấy lớp Người làm gốc, chỉ thêm mã SV và trường"], a: 1, e: "Đó là <b>kế thừa</b>: phần chung dùng lại, chỉ viết phần riêng." },
        ideas: [
          { t: "Ai là gốc, ai là con?", h: "Lớp có sẵn gọi là <b>lớp cơ sở</b> (base class). Lớp mới gọi là <b>lớp dẫn xuất</b> (derived class).<br><br>Kiểm tra bằng câu “X <b>là một</b> Y”: Sinh viên là một Người, nên Sinh viên kế thừa Người. Xe <b>có</b> bánh, chứ xe không phải là bánh, nên không kế thừa.", html: "<table><tr><th>Lớp cơ sở có</th><th>Lớp dẫn xuất có</th></tr><tr><td>A, B</td><td>A, B (được cho) và C (tự thêm)</td></tr></table>" },
          { t: "Hình chữ nhật kế thừa điểm", h: "Cú pháp: tên lớp con, dấu «:», «public», tên lớp cha. Trong ví dụ của thầy, x, y là một điểm mốc của hình chữ nhật. Hàm «sqrt» cần «#include <cmath>».",
            code: R`class TPoint {
protected:
  float x, y;
public:
  TPoint(float tx = 0, float ty = 0) { x = tx;  y = ty; }
  double distanceToO() { return sqrt(x * x + y * y); }
};

class TRectangle : public TPoint {
protected:
  float width, height;
public:
  TRectangle(float tx = 0, float ty = 0, float tw = 1, float th = 2) {
    x = tx;  y = ty;
    width = tw;  height = th;
  }
  float getArea() { return width * height; }
};

int main() {
  TRectangle r(3, 4, 5, 7);
  cout << r.distanceToO() << endl;
  cout << r.getArea() << endl;
}`, out: "5\n35\n",
            steps: [
              ["TRectangle r(3", "", "", "Tạo một hình chữ nhật."],
              ["TPoint(float tx", "r x=0 y=0 width=? height=?", "", "Phần <b>cha</b> được dựng trước: hàm tạo TPoint chạy với giá trị mặc định."],
              ["x = tx;  y = ty;", "r x=0 y=0 width=? height=?", "", "Xong phần cha, mới tới thân hàm tạo của con."],
              ["    width = tw", "r x=3 y=4 width=5 height=7", "", "r có đủ bốn ô: x, y <b>được cho</b>, width, height <b>tự có</b>."],
              ["r.distanceToO()", "r x=3 y=4 width=5 height=7", "5", "TRectangle không viết hàm này. Nó dùng lại của TPoint: căn của 9 + 16."],
              ["r.getArea()", "r x=3 y=4 width=5 height=7", "5\n35", "Hàm riêng của TRectangle."]
            ], after: "Để ý «protected» ở TPoint. Nếu là «private» thì lớp con không đụng được x, y." }
        ],
        hook: { big: "Con có đồ của cha, cộng thêm đồ riêng", h: "«class Con : public Cha». Thử câu “con là một cha”: nghe thuận thì kế thừa." },
        recall: [
          { q: "Lớp cơ sở và lớp dẫn xuất là gì?", a: "Lớp cơ sở là lớp có sẵn cho lớp khác kế thừa. Lớp dẫn xuất là lớp mới kế thừa từ nó." },
          { q: "Viết dòng đầu của lớp TStudent kế thừa TPerson.", a: "«class TStudent : public TPerson {»" }
        ],
        fill: { q: "Cho lớp SinhVien kế thừa lớp Nguoi, và lớp con dùng được hoTen.", code: R`class Nguoi {
§:
  string hoTen;
};
class SinhVien § public § {
  string maSV;
};`, ans: [["protected", "public"], [":"], ["Nguoi"]], e: "«protected» vừa kín với bên ngoài, vừa mở cho lớp con." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`class A {
public:
  int n;
  A() { n = 2; }
  int gap() { return n * 2; }
};
class B : public A {
public:
  int m;
  B() { m = n + 3; }
};
int main() {
  B b;
  cout << b.gap() << b.m;
}`, out: "45", o: ["45", "43", "05", "Lỗi vì B không có gap()"], a: 0, e: "Phần A dựng trước nên n = 2, rồi m = 5. gap() dùng của A: 4." },
          { q: "Cặp nào hợp với kế thừa “con : cha”?", o: ["Bánh xe : Xe", "Giáo viên : Người", "Lớp học : Học sinh"], a: 1, e: "Giáo viên <b>là một</b> người. Hai cặp kia là quan hệ “có”." }
        ]
      },
      {
        id: "k2.8", title: "Bảng 9 ô quyền kế thừa", sub: "public, protected, private kế thừa",
        guess: { q: "Két sắt (private) của bố mẹ, con ruột có tự mở được không?", o: ["Được, vì là con", "Không"], a: 1, e: "Thành phần <b>private</b> của lớp cơ sở thì lớp con không gọi trực tiếp được, dù kế thừa kiểu gì." },
        ideas: [
          { t: "Không cần học thuộc cả bảng", h: "Dòng là nhãn ở lớp cha, cột là kiểu kế thừa, trong ô là nhãn ở lớp con.", html: "<table><tr><th>Ở cha</th><th>: public</th><th>: protected</th><th>: private</th></tr><tr><td>«public»</td><td>public</td><td>protected</td><td>private</td></tr><tr><td>«protected»</td><td>protected</td><td>protected</td><td>private</td></tr><tr><td>«private»</td><td colspan=\"3\">Lớp con không gọi được</td></tr></table>", after: "Quy tắc một câu: xếp độ kín public, protected, private. Kết quả là <b>cái nào kín hơn thì lấy cái đó</b>. Riêng private của cha thì luôn cấm." },
          { t: "Thử áp dụng", h: "Đoạn này <b>không dịch được</b>. Xem từng dòng vì sao:", code: R`class Cha {
private:   int a;
protected: int b;
public:    int c;
};
class Con : public Cha {
public:
  void thu() {
    a = 1;    // LOI: private cua cha
    b = 2;    // dung: protected, con dung duoc
    c = 3;    // dung
  }
};
int main() {
  Con x;
  x.b = 5;    // LOI: main la nguoi ngoai
  x.c = 5;    // dung: public
}`, fail: 1, after: "Con vẫn <b>chứa</b> ô nhớ a của cha, chỉ là không được chạm trực tiếp. Muốn dùng phải nhờ hàm public hoặc protected của cha." }
        ],
        hook: { big: "Lấy cái kín hơn. Private của cha thì con cũng chịu", h: "Bài tập thường dùng: dữ liệu «protected», kế thừa «public»." },
        recall: [
          { q: "Thành phần protected của cha, kế thừa public, thành gì ở con?", a: "protected." },
          { q: "Thành phần public của cha, kế thừa private, thành gì ở con?", a: "private." }
        ],
        quiz: [
          { q: "«class B : protected A». Thành phần public của A thành gì trong B?", o: ["public", "protected", "private"], a: 1, e: "Giữa public và protected, protected kín hơn." },
          { q: "Muốn lớp con dùng được x, còn main thì không, đặt x là gì?", o: ["public", "private", "protected"], a: 2, e: "Đó là lý do có nhãn protected." }
        ]
      }
    ],
    labs: [
      {
        id: "b10.2", title: "Bài 10.2: Vị trí hai hình tròn", sub: "Ba hàm tạo và hàm bạn", inc: "#include <cmath>\n",
        de: "Lớp TCircle có tâm x, y và bán kính r (double), ba hàm tạo, hàm nhập, hàm hiển thị. Viết hàm bạn «vitrituongdoi(TCircle a, TCircle b)» xét hai hình tròn giao nhau, tiếp xúc hay không giao nhau.",
        hints: ["Tính d là khoảng cách hai tâm: căn của (x1 − x2)² + (y1 − y2)². Dùng «sqrt» trong «cmath».", "So d với tổng và hiệu hai bán kính. d lớn hơn tổng, hoặc nhỏ hơn |hiệu|: không giao. d bằng tổng hoặc bằng |hiệu|: tiếp xúc. Còn lại: giao nhau.", "So sánh bằng trên số double dễ lệch. Dùng «fabs(d - (r1 + r2)) < 1e-9».", "Hai hình trùng khít (d = 0 và hai bán kính bằng nhau) nên xét riêng, trước các trường hợp khác."],
        code: R`class TCircle {
private:
  double x, y, r;
public:
  TCircle() { x = 0;  y = 0;  r = 1; }
  TCircle(double tx, double ty, double tr) { x = tx;  y = ty;  r = tr; }
  TCircle(const TCircle &c) { x = c.x;  y = c.y;  r = c.r; }
  void nhap() {
    cout << "Nhap x, y, r: ";
    cin >> x >> y >> r;
  }
  void hienThi() {
    cout << "Tam (" << x << ", " << y << "), r = " << r << endl;
  }
  friend void vitrituongdoi(TCircle a, TCircle b);
};

void vitrituongdoi(TCircle a, TCircle b) {
  double d = sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
  double tong = a.r + b.r, hieu = fabs(a.r - b.r);
  if (d < 1e-9 && hieu < 1e-9)
    cout << "Trung nhau" << endl;
  else if (fabs(d - tong) < 1e-9 || fabs(d - hieu) < 1e-9)
    cout << "Tiep xuc" << endl;
  else if (d > tong || d < hieu)
    cout << "Khong giao nhau" << endl;
  else
    cout << "Giao nhau" << endl;
}

int main() {
  TCircle a;
  TCircle b(3, 0, 2);
  a.hienThi();
  b.hienThi();
  vitrituongdoi(a, b);
  return 0;
}`, out: "Tam (0, 0), r = 1\nTam (3, 0), r = 2\nTiep xuc\n",
        why: "Hàm bạn đọc thẳng «a.x», «b.r» dù chúng là private. Khoảng cách 3 đúng bằng 1 + 2 nên tiếp xúc."
      },
      {
        id: "b10.t", title: "Lớp TDATE", sub: "Bài tổng hợp toán tử của thầy", inc: "#include <iomanip>\n",
        de: "Lớp TDATE có d, m, y. Hai phương thức tạo (không tham số, ba tham số). Nạp chồng «>>», «<<» dạng dd/mm/yyyy, cộng ngày với số nguyên, so sánh «>», «<», «==». Phương thức trả về ngày tiếp theo, trả về ngày, tháng, năm.",
        hints: ["Viết hàm phụ «soNgay()» trả về số ngày của tháng hiện tại. Tháng 2 năm nhuận có 29. Nhuận: chia hết cho 4 mà không chia hết cho 100, hoặc chia hết cho 400.", "«ngayTiepTheo()»: chép chính mình ra kq («TDATE kq = *this;»), tăng d. Quá số ngày thì d = 1, tăng m. Quá 12 thì m = 1, tăng y.", "Cộng n ngày: lặp n lần «ngayTiepTheo()». Dễ hơn nhiều so với tính công thức.", "So sánh: đổi ngày thành một số «y * 10000 + m * 100 + d» rồi so hai số."],
        code: R`class TDATE {
private:
  int d, m, y;
  int soNgay() {
    if (m == 2) {
      bool nhuan = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
      return nhuan ? 29 : 28;
    }
    if (m == 4 || m == 6 || m == 9 || m == 11) return 30;
    return 31;
  }
  int so() { return y * 10000 + m * 100 + d; }
public:
  TDATE() { d = 1;  m = 1;  y = 2000; }
  TDATE(int td, int tm, int ty) { d = td;  m = tm;  y = ty; }

  int getNgay()  { return d; }
  int getThang() { return m; }
  int getNam()   { return y; }

  TDATE ngayTiepTheo() {
    TDATE kq = *this;
    kq.d++;
    if (kq.d > soNgay()) { kq.d = 1;  kq.m++; }
    if (kq.m > 12)       { kq.m = 1;  kq.y++; }
    return kq;
  }
  TDATE operator+(int n) {
    TDATE kq = *this;
    for (int i = 0; i < n; i++) kq = kq.ngayTiepTheo();
    return kq;
  }
  bool operator<(TDATE p)  { return so() < p.so(); }
  bool operator>(TDATE p)  { return so() > p.so(); }
  bool operator==(TDATE p) { return so() == p.so(); }

  friend istream &operator>>(istream &is, TDATE &x);
  friend ostream &operator<<(ostream &os, const TDATE &x);
};

istream &operator>>(istream &is, TDATE &x) {
  is >> x.d >> x.m >> x.y;
  return is;
}
ostream &operator<<(ostream &os, const TDATE &x) {
  os << setfill('0') << setw(2) << x.d << "/"
     << setw(2) << x.m << "/" << x.y;
  return os;
}

int main() {
  TDATE a(28, 2, 2024), b;
  cout << "Nhap ngay thang nam: ";
  cin >> b;
  cout << a + 2 << endl;
  cout << b.ngayTiepTheo() << endl;
  if (a < b) cout << a << " truoc " << b << endl;
  return 0;
}`, in: "31 12 2024\n", out: "Nhap ngay thang nam: 01/03/2024\n01/01/2025\n28/02/2024 truoc 31/12/2024\n",
        why: "«*this» là chính đối tượng đang gọi. Bài này gom đủ: hàm tạo, nạp chồng phương thức, hàm bạn, nhập xuất. Viết được bài này là chắc bài giảng 10."
      }
    ]
  });
})();
