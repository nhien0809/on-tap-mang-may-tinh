// Ngày 3: bám phần sau Lecture 11 (Kế thừa, đa hình) và phần xâu ký tự của Lecture 12.
window.KTLT = window.KTLT || [];
(function () {
  const R = String.raw;
  window.KTLT.push({
    id: 3, title: "Đa hình và string",
    story: "Buổi sáng học nốt chuyện cha con giữa các lớp. Buổi chiều học «string», phần nhẹ nhất và dễ lấy điểm nhất. Tối làm đề tổng hợp.",
    lessons: [
      {
        id: "k3.1", title: "Xây nhà: móng trước, tầng sau", sub: "Hàm tạo, hàm hủy khi kế thừa",
        guess: { q: "Tạo một đối tượng lớp con. Phần nào được dựng trước?", o: ["Phần của con", "Phần của cha"], a: 1, e: "Cha là móng, con là tầng trên. Lúc phá thì ngược lại: phá tầng trên trước." },
        ideas: [
          { t: "Gọi hàm tạo của cha bằng dấu hai chấm", h: "Phương thức tạo và hủy <b>không được kế thừa</b>. Nhưng hàm tạo của con gọi được hàm tạo của cha, viết sau dấu «:» trước thân hàm:", code: R`class TPoint {
protected:
  float x, y;
public:
  TPoint(float tx = 0, float ty = 0) { x = tx;  y = ty; }
};
class TRectangle : public TPoint {
  float width, height;
public:
  TRectangle(float tx = 0, float ty = 0, float tw = 1, float th = 2)
    : TPoint(tx, ty) {      // giao x, y cho cha lo
    width = tw;
    height = th;
  }
  void showData() { cout << x << " " << y << " " << width << " " << height; }
};
int main() {
  TRectangle r(1, 3, 5, 7);
  r.showData();
}`, out: "1 3 5 7", after: "Không ghi «: TPoint(tx, ty)» thì máy tự gọi hàm tạo <b>không tham số</b> của cha, x và y sẽ là 0.", note: "Slide ghi hàm tạo không được kế thừa, “trừ phương thức tạo không tham số”. Hiểu là: hàm tạo không tham số của cha được <b>tự động gọi</b>." },
          { t: "Xem thứ tự tạo và hủy", h: "",
            code: R`class Cha {
public:
  Cha()  { cout << "Tao cha" << endl; }
  ~Cha() { cout << "Huy cha" << endl; }
};
class Con : public Cha {
public:
  Con()  { cout << "Tao con" << endl; }
  ~Con() { cout << "Huy con" << endl; }
};
int main() {
  Con c;
}  // het main`, out: "Tao cha\nTao con\nHuy con\nHuy cha\n",
            steps: [
              ["Con c;", "", "", "Khai báo một đối tượng lớp Con."],
              ["Cha()  {", "c phần~cha=có", "Tao cha", "Đổ móng trước: hàm tạo của cha."],
              ["Con()  {", "c phần~cha=có phần~con=có", "Tao cha\nTao con", "Rồi mới tới hàm tạo của con."],
              ["het main", "c phần~cha=có phần~con=có", "Tao cha\nTao con", "Hết main, c bị hủy."],
              ["~Con()", "c phần~cha=có", "Tao cha\nTao con\nHuy con", "Phá tầng trên trước."],
              ["~Cha()", "", "Tao cha\nTao con\nHuy con\nHuy cha", "Cuối cùng phá móng."]
            ] }
        ],
        hook: { big: "Tạo: cha trước con sau. Hủy: con trước cha sau", h: "Gửi giá trị cho cha bằng «: TPoint(tx, ty)»." },
        recall: [
          { q: "Thứ tự gọi hàm tạo và hàm hủy khi kế thừa?", a: "Tạo: lớp cơ sở rồi lớp dẫn xuất. Hủy: lớp dẫn xuất rồi lớp cơ sở." },
          { q: "Làm sao để hàm tạo của con khởi tạo phần dữ liệu của cha?", a: "Gọi tường minh hàm tạo của cha sau dấu hai chấm: «Con(...) : Cha(...) { }»." }
        ],
        fill: { q: "Hàm tạo của SinhVien chuyển tên cho lớp Nguoi.", code: R`SinhVien(string ten, string ma) § §(ten) {
  maSV = ma;
}`, ans: [[":"], ["Nguoi"]], e: "Dấu hai chấm rồi tới tên lớp cha." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`class A {
public:
  A()  { cout << 1; }
  ~A() { cout << 2; }
};
class B : public A {
public:
  B()  { cout << 3; }
  ~B() { cout << 4; }
};
int main() {
  B b;
}`, out: "1342", o: ["1342", "3142", "1324", "3421"], a: 0, e: "Tạo A (1), tạo B (3), hủy B (4), hủy A (2)." }
        ]
      },
      {
        id: "k3.2", title: "Ghi đè: con làm theo cách của con", sub: "Overriding và toán tử ::",
        guess: { q: "Cha và con đều có hàm «showData()». Đối tượng của con gọi «showData()» thì hàm nào chạy?", o: ["Của cha", "Của con", "Cả hai"], a: 1, e: "Con có hàm riêng thì dùng hàm của con trước. Gọi là <b>ghi đè</b>." },
        ideas: [
          { t: "Ghi đè, và cách gọi lại hàm của cha", h: "Ghi đè (overriding): lớp con định nghĩa lại phương thức của cha, <b>trùng tên, trùng tham số, trùng kiểu</b>. Muốn gọi bản của cha thì thêm «TPoint::».", code: R`class TPoint {
protected:
  float x, y;
public:
  TPoint(float tx = 0, float ty = 0) { x = tx;  y = ty; }
  void showData() { cout << "(" << x << ", " << y << ")" << endl; }
};
class TRectangle : public TPoint {
  float width, height;
public:
  TRectangle(float tx, float ty, float tw, float th) : TPoint(tx, ty) {
    width = tw;  height = th;
  }
  void showData() {
    cout << "(" << x << ", " << y << ") - "
         << width << ", " << height << endl;
  }
};
int main() {
  TRectangle a(1, 3, 5, 7);
  a.showData();           // cua con
  a.TPoint::showData();   // goi dich danh cua cha
}`, out: "(1, 3) - 5, 7\n(1, 3)\n" },
          { t: "Đừng nhầm với nạp chồng", h: "Hai từ này hay bị hỏi cùng nhau.", html: "<table><tr><th></th><th>Nạp chồng (overload)</th><th>Ghi đè (override)</th></tr><tr><td>Tên hàm</td><td>Giống</td><td>Giống</td></tr><tr><td>Tham số</td><td><b>Khác</b></td><td><b>Giống</b></td></tr><tr><td>Ở đâu</td><td>Thường trong cùng một lớp</td><td>Cha và con</td></tr></table>" }
        ],
        hook: { big: "Ghi đè: cùng tên, cùng tham số, khác lớp", h: "Muốn gọi của cha: «a.TPoint::showData()»." },
        recall: [
          { q: "Ghi đè khác nạp chồng ở đâu?", a: "Ghi đè: trùng cả tên và tham số, giữa lớp cha và con. Nạp chồng: trùng tên, khác tham số." },
          { q: "a là đối tượng lớp con. Gọi showData của lớp cha TPoint thế nào?", a: "«a.TPoint::showData();»" }
        ],
        fill: { q: "Hàm in của con gọi lại hàm in của cha, rồi in thêm phần riêng.", code: R`void showData() {
  §showData();
  cout << maSV << endl;
}`, ans: [["TPerson::"]], e: "Lớp cha ở đây là TPerson (bài 11.2). Quên «TPerson::» thì hàm tự gọi chính nó mãi không dừng." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`class A {
public:
  void in() { cout << "A"; }
};
class B : public A {
public:
  void in() { A::in(); cout << "B"; }
};
int main() {
  B b;
  b.in();
  b.A::in();
}`, out: "ABA", o: ["ABA", "BA", "AB", "BAA"], a: 0, e: "b.in() in A rồi B. Sau đó gọi đích danh của A, in thêm A." }
        ]
      },
      {
        id: "k3.3", title: "Hai cha và hình thoi rắc rối", sub: "Đa kế thừa, lớp cơ sở ảo",
        guess: { q: "Bố và mẹ đều dặn: “Nấu món tủ của nhà mình”. Bố nghĩ phở, mẹ nghĩ bún. Con nấu gì?", o: ["Phở", "Bún", "Không biết, phải hỏi lại"], a: 2, e: "Máy cũng vậy: hai cha có hàm trùng tên thì nó báo lỗi <b>nhập nhằng</b>." },
        ideas: [
          { t: "Một con, nhiều cha", h: "Đa kế thừa: liệt kê các cha, cách nhau dấu phẩy. Hình chữ nhật bo góc vừa là chữ nhật vừa có phần hình tròn.", code: R`class TRectangle {
protected:
  float width, height;
public:
  TRectangle(float tw = 1, float th = 2) { width = tw;  height = th; }
  float getArea() { return width * height; }
};
class TCircle {
protected:
  float r;
public:
  TCircle(float tr = 1) { r = tr; }
  float getArea() { return 3.14 * r * r; }
};
class TRoundedRectangle : public TRectangle, public TCircle {
public:
  TRoundedRectangle(float tw, float th, float tr)
    : TRectangle(tw, th), TCircle(tr) { }
  float getArea() {
    return TRectangle::getArea() + TCircle::getArea() - 4 * r * r;
  }
};
int main() {
  TRoundedRectangle r1(20, 30, 10);
  cout << r1.getArea();
}`, out: "514", after: "Cả hai cha đều có «getArea()», nên phải ghi rõ «TRectangle::» hay «TCircle::».<br><br>Công thức: bốn góc vuông cộng lại là 4r², thay bằng một hình tròn.", note: "Trong main trang 16, thầy khai báo «rr1, rr2» nhưng lại gọi «r1, r2». Chép nguyên sẽ báo lỗi." },
          { t: "Hình thoi: ông nội bị nhân đôi", h: "B và C đều kế thừa A. D kế thừa cả B lẫn C. Vậy D có <b>hai bản</b> của A. Gọi «d.F()» máy không biết đi đường nào.", html: "<table><tr><th>Cách giải quyết</th><th>Viết thế nào</th></tr><tr><td>1. Chỉ đường</td><td>«d.B::F();» hoặc «d.C::F();»</td></tr><tr><td>2. Lớp cơ sở ảo</td><td>Thêm «virtual» khi B và C kế thừa A</td></tr></table>", code: R`class A {
public:
  void F() { cout << "F cua A"; }
};
class B : virtual public A { };
class C : virtual public A { };
class D : public B, public C { };

int main() {
  D d;
  d.F();   // OK, vi chi con mot ban A
}`, out: "F cua A", after: "Có «virtual», máy coi như D chỉ có <b>một</b> lớp cơ sở A." }
        ],
        hook: { big: "Hình thoi thì thêm virtual ở hai lớp giữa", h: "Chữ «virtual» đặt ở B và C, không đặt ở D." },
        recall: [
          { q: "Vì sao «d.F()» bị nhập nhằng trong hình thoi?", a: "D có hai bản của A, một qua B, một qua C. Máy không biết chọn bản nào." },
          { q: "Hai cách giải quyết?", a: "Chỉ rõ «d.B::F()»; hoặc khai báo A là lớp cơ sở ảo: «class B : virtual public A»." }
        ],
        fill: { q: "Sửa để hết nhập nhằng.", code: R`class A { public: void F(); };
class B : § public A { };
class C : § public A { };
class D : public B§ public C { };`, ans: [["virtual"], ["virtual"], [","]], e: "Hai lớp giữa đều phải virtual. Các lớp cha cách nhau dấu phẩy." },
        quiz: [
          { q: "Vì sao đoạn này không dịch được?", code: R`class A { public: int n; };
class B : public A { };
class C : public A { };
class D : public B, public C { };
int main() {
  D d;
  d.n = 1;
}`, fail: 1, o: ["n là private", "D có hai biến n, máy không biết chọn cái nào", "Một lớp chỉ được có một cha"], a: 1, e: "Sửa bằng «d.B::n = 1» hoặc kế thừa ảo." }
        ]
      },
      {
        id: "k3.4", title: "Lời hứa trống: lớp trừu tượng", sub: "Phương thức ảo, ảo thuần túy, đa hình",
        guess: { q: "“Tính diện tích của một <b>hình</b>.” Hình gì thì chưa nói. Tính được không?", o: ["Được", "Không, phải biết là hình gì"], a: 1, e: "“Hình” chỉ là khái niệm chung. Nó chỉ <b>hứa</b> là hình nào cũng tính được diện tích, còn cách tính để lớp con lo." },
        ideas: [
          { t: "Hàm ảo thuần túy là một lời hứa", h: "", html: "<table><tr><th>Viết</th><th>Tên gọi</th><th>Tạo đối tượng được không?</th></tr><tr><td>«virtual void print() { }»</td><td>Hàm ảo rỗng</td><td>Được, nhưng dư thừa</td></tr><tr><td>«virtual void print() = 0;»</td><td>Hàm ảo <b>thuần túy</b></td><td><b>Không</b></td></tr></table>", after: "Lớp có ít nhất một hàm ảo thuần túy gọi là <b>lớp trừu tượng</b>. Nó chỉ làm khuôn chung cho các lớp dẫn xuất." },
          { t: "Ví dụ 11.5 của thầy", h: "shape hứa có «calculateArea()». square và circle giữ lời, mỗi lớp một cách tính. Đó là <b>đa hình</b>: cùng tên hàm, mỗi lớp một kiểu.", code: R`class shape {                       // lop truu tuong
public:
  float l;
  void getData() { cin >> l; }
  virtual float calculateArea() = 0;  // ham ao thuan tuy
};
class square : public shape {
public:
  float calculateArea() { return l * l; }
};
class circle : public shape {
public:
  float calculateArea() { return 3.14 * l * l; }
};

int main() {
  square s;
  circle c;
  s.getData();                      // go 5
  c.getData();                      // go 8
  cout << s.calculateArea() << endl;
  cout << c.calculateArea() << endl;
}`, in: "5 8\n", out: "25\n200.96\n", note: "Trang 25 viết diện tích hình tròn là «3.14 * l» nên in ra 25.12. Đúng phải là «3.14 * l * l», với bán kính 8 thì ra 200.96." },
          { t: "Chữ virtual có tác dụng thật khi dùng con trỏ", h: "Phần này <b>thêm ngoài slide</b>, giúp hiểu vì sao cần «virtual». Con trỏ kiểu cha được phép trỏ tới đối tượng con. Có «virtual», máy nhìn vào <b>đối tượng thật</b> để chọn hàm.",
            code: R`class shape {
public:
  virtual void ten() { cout << "hinh "; }
};
class square : public shape {
public:
  void ten() { cout << "vuong "; }
};
class circle : public shape {
public:
  void ten() { cout << "tron "; }
};

int main() {
  square s;
  circle c;
  shape *p;
  p = &s;
  p->ten();  // lan 1
  p = &c;
  p->ten();  // lan 2
}`, out: "vuong tron ",
            steps: [
              ["shape *p", "s loại=square; c loại=circle; p trỏ=?", "", "p là con trỏ kiểu cha."],
              ["p = &s", "s loại=square; c loại=circle; p trỏ=s", "", "p trỏ tới hình vuông."],
              ["// lan 1", "s loại=square; c loại=circle; p trỏ=s", "vuong ", "Đối tượng thật là square nên chạy hàm của square."],
              ["p = &c", "s loại=square; c loại=circle; p trỏ=c", "vuong ", "Đổi sang trỏ hình tròn."],
              ["// lan 2", "s loại=square; c loại=circle; p trỏ=c", "vuong tron ", "Cùng câu lệnh «p->ten()» mà ra kết quả khác. Bỏ «virtual» đi thì cả hai lần đều in “hinh”."]
            ] }
        ],
        hook: { big: "«= 0» là lời hứa. Lớp còn lời hứa trống thì không tạo được đối tượng", h: "Lớp con phải viết đủ hàm đã hứa, nếu không nó cũng thành lớp trừu tượng." },
        recall: [
          { q: "Lớp trừu tượng là gì?", a: "Lớp có ít nhất một phương thức ảo thuần túy («= 0»). Không tạo được đối tượng, chỉ để lớp khác kế thừa." },
          { q: "Khai báo hàm ảo thuần túy «float dienTich()» thế nào?", a: "«virtual float dienTich() = 0;»" }
        ],
        fill: { q: "Khai báo lời hứa «void print()» trong lớp trừu tượng.", code: R`class Base {
public:
  § void print() §;
};`, ans: [["virtual"], ["= 0"]], e: "«virtual» ở đầu, «= 0» ở cuối." },
        quiz: [
          { q: "Dòng nào gây lỗi?", code: R`class A {
public:
  virtual void in() = 0;
};
class B : public A {
public:
  void in() { cout << "B"; }
};
int main() {
  B b;
  A a;
  b.in();
}`, fail: 1, o: ["B b;", "A a;", "b.in();"], a: 1, e: "A là lớp trừu tượng nên không tạo được đối tượng." },
          { q: "Tính đa hình là gì?", o: ["Một lớp có nhiều thuộc tính", "Một hàm thành phần kế thừa từ lớp cơ sở nhưng thể hiện khác nhau ở các lớp dẫn xuất", "Một đối tượng thuộc nhiều namespace"], a: 1, e: "Đúng theo định nghĩa ở bài giảng 9, trang 8." }
        ]
      },
      {
        id: "k3.5", title: "string: đoàn tàu chữ cái", sub: "Khai báo, nhập, độ dài, truy cập",
        guess: { q: "Dùng «cin >> ten;» rồi gõ “Quynh Hoa”. Biến ten chứa gì?", o: ["Quynh Hoa", "Quynh", "Hoa"], a: 1, e: "«cin >>» dừng ở dấu cách. Muốn lấy cả dòng phải dùng «getline(cin, ten)»." },
        ideas: [
          { t: "Đoàn tàu đánh số từ 0", h: "Xâu là dãy ký tự liền nhau, mỗi ký tự một toa, <b>toa đầu là số 0</b>. Xâu «\"kayak\"» có độ dài 5, toa cuối là số 4.", html: "<table><tr><th>Toa</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>Chữ</td><td>k</td><td>a</td><td>y</td><td>a</td><td>k</td></tr></table>", code: R`#include <string>   // khong phai cstring

int main() {
  string s = "kayak";
  cout << s[0] << endl;                // toa dau
  cout << s.length() << endl;          // do dai
  cout << s[s.length() - 1] << endl;   // toa cuoi
}`, out: "k\n5\nk\n", after: "Nháy kép «\"A\"» là xâu có một ký tự. Nháy đơn «'A'» là một ký tự kiểu char. Hai thứ khác nhau. Xâu rỗng «\"\"» có 0 ký tự." },
          { t: "Nhập xâu", h: "", html: "<table><tr><th>Lệnh</th><th>Đọc được</th></tr><tr><td>«cin >> s»</td><td>Một từ, dừng ở dấu cách</td></tr><tr><td>«getline(cin, s)»</td><td>Cả dòng, kể cả dấu cách</td></tr><tr><td>«getline(cin, s, ',')»</td><td>Đọc đến khi gặp dấu phẩy</td></tr></table>", code: R`int main() {
  int tuoi;
  string ten;
  cin >> tuoi;
  cin.ignore();         // bo dau Enter con sot lai
  getline(cin, ten);
  cout << ten << " " << tuoi;
}`, in: "20\nQuynh Hoa\n", out: "Quynh Hoa 20", after: "<b>Bẫy kinh điển:</b> sau «cin >> tuoi» còn sót dấu Enter. Không có «cin.ignore()» thì getline đọc trúng dấu Enter đó và ten bị rỗng." },
          { t: "Đổi độ dài", h: "«s.resize(n)»: dài hơn n thì cắt đuôi, ngắn hơn n thì thêm vào cuối. «s.resize(n, c)»: phần thêm vào là ký tự c.", code: R`int main() {
  string s = "Hello";
  s.resize(3);
  cout << s << endl;
  s.resize(6, '*');
  cout << s << endl;
}`, out: "Hel\nHel***\n", note: "Slide ghi phần thêm vào của «resize(n)» là ký tự rác. Theo chuẩn C++, đó là ký tự «'\\0'» không nhìn thấy." }
        ],
        hook: { big: "Toa đầu là 0, toa cuối là length() - 1. Có dấu cách thì getline", h: "«cin >>» số rồi mới getline: nhớ chèn «cin.ignore()»." },
        recall: [
          { q: "Xâu dài n thì chỉ số chạy từ đâu đến đâu?", a: "Từ 0 đến n - 1." },
          { q: "«cin >> s» khác «getline(cin, s)» thế nào?", a: "cin dừng ở dấu cách. getline lấy cả dòng." }
        ],
        fill: { q: "Nhập cả họ tên rồi in ký tự cuối cùng.", code: R`string s;
§(cin, s);
cout << s[s.§ - §];`, ans: [["getline"], ["length()", "size()"], ["1"]], e: "«length()» và «size()» cho kết quả giống nhau." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`int main() {
  string s = "I like C++";
  cout << s[2] << s.length();
}`, out: "l10", o: ["l10", "i10", " 10", "l9"], a: 0, e: "s[0] = I, s[1] là dấu cách, s[2] = l. Dấu cách cũng tính là một ký tự." },
          { q: "Khai báo thư viện nào để dùng kiểu string?", o: ["#include <cstring>", "#include <string>", "#include <fstream>"], a: 1, e: "Slide nhấn mạnh: không phải cstring." }
        ]
      },
      {
        id: "k3.6", title: "Hộp dao cắt ghép xâu", sub: "find, substr, insert, erase, replace",
        guess: { q: "Cho s = \"HaNoi\". «s.substr(2, 3)» lấy gì?", o: ["Từ vị trí 2 đến vị trí 3", "Từ vị trí 2, lấy 3 ký tự"], a: 1, e: "Số thứ hai là <b>số lượng</b>, không phải vị trí kết thúc. Kết quả: “Noi”." },
        ideas: [
          { t: "Ghép xâu", h: "«s + t» nối t vào cuối s. Không giao hoán: «s + t» khác «t + s». «s += t» là viết tắt của «s = s + t».", code: R`int main() {
  string s = "Ha", t = "Noi";
  cout << s + t << " " << t + s << endl;
  s += t;
  cout << s;
}`, out: "HaNoi NoiHa\nHaNoi" },
          { t: "Tìm, cắt, chèn, xóa, thay", h: "Nhớ một luật chung: <b>số đầu là vị trí bắt đầu, số sau là số lượng</b>. Chạy từng dòng để thấy s đổi:",
            code: R`int main() {
  string s = "Toi hoc C";
  cout << s.find("hoc") << endl;
  cout << s.substr(4, 3) << endl;
  s.insert(9, "++");
  s.replace(0, 3, "Ban");
  s.erase(3, 4);
  cout << s << endl;
  cout << s.empty();
}`, out: "4\nhoc\nBan C++\n0",
            steps: [
              ["string s", "s =Toi~hoc~C", "", "T là vị trí 0, h là vị trí 4, C là vị trí 8."],
              ["s.find(", "s =Toi~hoc~C", "4", "“hoc” bắt đầu ở vị trí 4."],
              ["s.substr(", "s =Toi~hoc~C", "4\nhoc", "Từ vị trí 4 lấy 3 ký tự. s không đổi."],
              ["s.insert(", "s =Toi~hoc~C++", "4\nhoc", "Chèn ++ vào vị trí 9, tức cuối xâu."],
              ["s.replace(", "s =Ban~hoc~C++", "4\nhoc", "Từ vị trí 0, bỏ 3 ký tự, đặt “Ban” vào."],
              ["s.erase(", "s =Ban~C++", "4\nhoc", "Từ vị trí 3 xóa 4 ký tự: dấu cách và “hoc”."],
              ["cout << s <<", "s =Ban~C++", "4\nhoc\nBan C++", "In xâu sau khi đã sửa ba lần."],
              ["s.empty()", "s =Ban~C++", "4\nhoc\nBan C++\n0", "s không rỗng nên là false, in ra 0."]
            ], note: "Slide ghi insert, erase, replace “trả về một xâu mới”. Thực tế chúng <b>sửa luôn</b> xâu s, như bạn vừa thấy." },
          { t: "Những hàm còn lại trong bảng", h: "", html: "<table><tr><th>Hàm</th><th>Làm gì</th></tr><tr><td>«at(i)»</td><td>Như «s[i]» nhưng có kiểm tra vượt biên</td></tr><tr><td>«rfind(t)»</td><td>Tìm từ phải sang trái</td></tr><tr><td>«size()»</td><td>Giống «length()»</td></tr><tr><td>«clear()»</td><td>Xóa sạch, xâu thành rỗng</td></tr></table>", after: "Tìm không thấy thì «find» trả về «string::npos». Cách kiểm tra: «if (s.find(t) == string::npos)»." }
        ],
        hook: { big: "Số đầu là vị trí, số sau là số lượng", h: "Đúng cho substr, erase, replace. Riêng insert chỉ cần vị trí và xâu cần chèn." },
        recall: [
          { q: "«s.substr(a, b)»: a và b là gì?", a: "a là vị trí bắt đầu, b là số ký tự cần lấy." },
          { q: "Kiểm tra xâu t không có trong s thế nào?", a: "«s.find(t) == string::npos»" }
        ],
        fill: { q: "s = \"Nguyen Van An\". Lấy họ, tức phần trước dấu cách đầu tiên.", code: R`int k = s.§(" ");
string ho = s.§(0, §);`, ans: [["find"], ["substr"], ["k"]], e: "Dấu cách ở vị trí 6, trước nó đúng 6 ký tự, nên lấy k ký tự từ vị trí 0." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`int main() {
  string s = "abcdef";
  s.erase(1, 2);
  cout << s << s.substr(1, 2);
}`, out: "adefde", o: ["adefde", "adefef", "cdefde", "abcdefbc"], a: 0, e: "Xóa b, c còn adef. Lấy 2 ký tự từ vị trí 1: de." },
          { q: "Chương trình in ra gì?", code: R`int main() {
  string a = "1", b = "2";
  cout << a + b;
}`, out: "12", o: ["12", "3", "21"], a: 0, e: "Dấu + giữa hai xâu là <b>nối</b>, không phải cộng số." }
        ]
      },
      {
        id: "k3.7", title: "So sánh xâu và xâu đối xứng", sub: "Thứ tự từ điển, ví dụ 12.1",
        guess: { q: "Theo cách so sánh xâu, «\"10\" < \"9\"» đúng hay sai?", o: ["Đúng", "Sai, vì 10 lớn hơn 9"], a: 0, e: "So như từ điển, từng ký tự một. '1' đứng trước '9' nên “10” nhỏ hơn, không cần xem tiếp." },
        ideas: [
          { t: "So như tra từ điển", h: "So từng cặp ký tự từ trái sang. Gặp cặp <b>khác nhau đầu tiên</b> thì kết luận luôn. Nếu hết xâu mà chưa khác thì xâu <b>ngắn hơn là nhỏ hơn</b>.", html: "<table><tr><th>So sánh</th><th>Khác nhau ở</th><th>Kết luận</th></tr><tr><td>computer, calculator</td><td>o và a</td><td>computer lớn hơn</td></tr><tr><td>COMPUTER, calculator</td><td>C và c</td><td>COMPUTER nhỏ hơn (chữ hoa đứng trước chữ thường)</td></tr><tr><td>professional, professor</td><td>i và o</td><td>professional nhỏ hơn</td></tr><tr><td>with, without</td><td>không khác, with ngắn hơn</td><td>with nhỏ hơn</td></tr></table>" },
          { t: "Kiểm tra xâu đối xứng", h: "Đọc xuôi ngược như nhau. Lấy hai ngón tay chỉ hai đầu, so từng cặp, tiến vào giữa. Cặp của vị trí i là «l - i - 1».",
            code: R`int main() {
  string s = "kayak";
  int l = s.length();
  bool ok = true;
  for (int i = 0; i < l / 2; i++) {
    if (s[i] != s[l - i - 1]) {
      ok = false;
      break;
    }
  }
  if (ok) cout << "Doi xung";
  else cout << "KHONG doi xung";
}`, out: "Doi xung",
            steps: [
              ["int l", "s =kayak; l =5", "", "Độ dài 5."],
              ["bool ok", "s =kayak; l =5; ok =true", "", "Cứ tin là đối xứng, tới khi tìm được bằng chứng ngược lại."],
              ["for (int i", "s =kayak; l =5; ok =true; i =0", "", "l / 2 = 2 nên chỉ chạy i = 0 và i = 1. Chữ ở giữa không cần so."],
              ["if (s[i]", "s =kayak; l =5; ok =true; i =0; so s[0]=k s[4]=k", "", "Cặp của 0 là 5 - 0 - 1 = 4. Giống nhau, đi tiếp."],
              ["if (s[i]", "s =kayak; l =5; ok =true; i =1; so s[1]=a s[3]=a", "", "Cặp của 1 là 3. Giống nhau."],
              ["for (int i", "s =kayak; l =5; ok =true; i =2", "", "i = 2 không còn nhỏ hơn 2, dừng vòng lặp."],
              ["\"Doi xung\"", "s =kayak; l =5; ok =true", "Doi xung", "ok vẫn true."]
            ] }
        ],
        hook: { big: "Cặp khác nhau đầu tiên quyết định. Cặp đối xứng của i là l - i - 1", h: "Chữ số đứng trước chữ hoa, chữ hoa đứng trước chữ thường." },
        recall: [
          { q: "Quy tắc so sánh hai xâu?", a: "So từng cặp ký tự từ trái sang, cặp khác nhau đầu tiên quyết định. Không có cặp khác nhau thì xâu ngắn hơn nhỏ hơn." },
          { q: "Vì sao vòng lặp kiểm tra đối xứng chỉ chạy tới l / 2?", a: "Vì mỗi lần so một cặp hai đầu, chạy nửa xâu là đủ." }
        ],
        fill: { q: "Điền điều kiện phát hiện xâu KHÔNG đối xứng.", code: R`for (int i = 0; i < l / §; i++)
  if (s[i] § s[l - i - §]) ok = false;`, ans: [["2"], ["!="], ["1"]], e: "Chỉ số bắt đầu từ 0 nên phải trừ thêm 1." },
        quiz: [
          { q: "Chương trình in ra gì?", code: R`int main() {
  string a = "an", b = "anh", c = "An";
  cout << (a < b) << (a < c) << (b == "anh");
}`, out: "101", o: ["101", "111", "001", "100"], a: 0, e: "an ngắn hơn anh: 1. a thường đứng sau A hoa: 0. Bằng nhau: 1." }
        ]
      }
    ],
    labs: [
      {
        id: "b11.2", title: "Bài 11.1 và 11.2: TPerson, TStudent", sub: "Kế thừa, ghi đè, sắp xếp", inc: "#include <string>\n",
        de: "TPerson có số CMT, họ tên, năm sinh, giới tính, quê quán, có hàm tạo, nhập, hiển thị. TStudent kế thừa TPerson, thêm mã SV, điểm giữa kỳ, cuối kỳ. Ghi đè hàm nhập và hiển thị, tính điểm trung bình (cuối kỳ hệ số 2). Nhập 3 sinh viên rồi xếp theo điểm trung bình.",
        hints: ["Dữ liệu của TPerson để «protected» cho lớp con dùng.", "Hàm nhập của con: gọi «TPerson::nhap()» trước, rồi nhập phần riêng.", "Hàm tạo của con: «: TPerson(...)» để giao phần chung cho cha.", "Điểm trung bình = (giữa kỳ + 2 × cuối kỳ) / 3.", "Trộn «cin >>» với «getline» thì nhớ «cin.ignore()» sau khi đọc số."],
        code: R`class TPerson {
protected:
  string cmt, hoTen, queQuan;
  unsigned int namSinh;
  bool gioiTinh;   // true: nam, false: nu
public:
  TPerson() { namSinh = 2000;  gioiTinh = true; }
  TPerson(string c, string h, unsigned int n, bool g, string q) {
    cmt = c;  hoTen = h;  namSinh = n;  gioiTinh = g;  queQuan = q;
  }
  void nhap() {
    cout << "CMT: ";                getline(cin, cmt);
    cout << "Ho ten: ";             getline(cin, hoTen);
    cout << "Que quan: ";           getline(cin, queQuan);
    cout << "Nam sinh: ";           cin >> namSinh;
    cout << "Gioi tinh (1 nam, 0 nu): ";  cin >> gioiTinh;
    cin.ignore();
  }
  void hienThi() {
    cout << cmt << " | " << hoTen << " | " << namSinh << " | "
         << (gioiTinh ? "Nam" : "Nu") << " | " << queQuan;
  }
};

class TStudent : public TPerson {
private:
  string maSV;
  float giuaKy, cuoiKy;
public:
  TStudent() { giuaKy = 0;  cuoiKy = 0; }
  TStudent(string c, string h, unsigned int n, bool g, string q,
           string ma, float gk, float ck) : TPerson(c, h, n, g, q) {
    maSV = ma;  giuaKy = gk;  cuoiKy = ck;
  }
  TStudent(const TStudent &s) : TPerson(s) {
    maSV = s.maSV;  giuaKy = s.giuaKy;  cuoiKy = s.cuoiKy;
  }
  void nhap() {
    TPerson::nhap();
    cout << "Ma SV: ";               getline(cin, maSV);
    cout << "Diem giua ky, cuoi ky: ";  cin >> giuaKy >> cuoiKy;
    cin.ignore();
  }
  float diemTB() { return (giuaKy + 2 * cuoiKy) / 3; }
  void hienThi() {
    TPerson::hienThi();
    cout << " | " << maSV << " | TB " << diemTB() << endl;
  }
};

int main() {
  TStudent a[3];
  for (int i = 0; i < 3; i++) a[i].nhap();

  for (int i = 0; i < 2; i++)
    for (int j = i + 1; j < 3; j++)
      if (a[i].diemTB() < a[j].diemTB()) {
        TStudent tam = a[i];
        a[i] = a[j];
        a[j] = tam;
      }

  cout << endl;
  for (int i = 0; i < 3; i++) a[i].hienThi();
  return 0;
}`, in: "111\nThanh Huyen\nHai Duong\n2000\n0\nSV1\n6 6\n222\nQuynh Hoa\nHa Noi\n2000\n0\nSV2\n9 9\n333\nVan An\nHue\n2001\n1\nSV3\n7 7\n",
        tail: "222 | Quynh Hoa | 2000 | Nu | Ha Noi | SV2 | TB 9\n333 | Van An | 2001 | Nam | Hue | SV3 | TB 7\n111 | Thanh Huyen | 2000 | Nu | Hai Duong | SV1 | TB 6\n",
        out: "(phần nhập)\n\n222 | Quynh Hoa | 2000 | Nu | Ha Noi | SV2 | TB 9\n333 | Van An | 2001 | Nam | Hue | SV3 | TB 7\n111 | Thanh Huyen | 2000 | Nu | Hai Duong | SV1 | TB 6\n",
        why: "Đề không nói xếp tăng hay giảm, ở đây xếp giảm dần. Muốn tăng dần thì đổi dấu «<» thành «>» trong câu if."
      },
      {
        id: "b12.1", title: "Bài 12.1: Viết hoa và đếm từ", sub: "Bắt chước Microsoft Word", inc: "#include <string>\n#include <cctype>\n",
        de: "Nhập một chuỗi. Viết hoa tất cả, viết thường tất cả, viết hoa chữ cái đầu câu, viết hoa chữ cái đầu mỗi từ, viết thường chữ đầu từ và viết hoa phần còn lại, đếm số từ.",
        hints: ["«toupper(c)» đổi sang hoa, «tolower(c)» đổi sang thường, trong thư viện «cctype».", "Chữ đầu từ là chữ mà <b>phía trước nó</b> là dấu trắng, hoặc nó ở vị trí 0.", "Đếm từ chính là đếm số chữ đầu từ.", "Đầu câu: dùng một biến cờ «dauCau». Gặp dấu . ? ! thì bật cờ. Gặp chữ cái mà cờ đang bật thì viết hoa rồi tắt cờ."],
        code: R`bool trang(char c) { return c == ' ' || c == '\t'; }
bool dauTu(string s, int i) {
  return !trang(s[i]) && (i == 0 || trang(s[i - 1]));
}

string hoaHet(string s) {
  for (int i = 0; i < (int)s.length(); i++) s[i] = toupper(s[i]);
  return s;
}
string thuongHet(string s) {
  for (int i = 0; i < (int)s.length(); i++) s[i] = tolower(s[i]);
  return s;
}
string hoaDauCau(string s) {
  bool dauCau = true;
  for (int i = 0; i < (int)s.length(); i++) {
    if (s[i] == '.' || s[i] == '?' || s[i] == '!') dauCau = true;
    else if (isalpha(s[i]) && dauCau) {
      s[i] = toupper(s[i]);
      dauCau = false;
    }
  }
  return s;
}
string hoaDauTu(string s) {
  for (int i = 0; i < (int)s.length(); i++)
    if (dauTu(s, i)) s[i] = toupper(s[i]);
  return s;
}
string nguocLai(string s) {
  for (int i = 0; i < (int)s.length(); i++)
    s[i] = dauTu(s, i) ? tolower(s[i]) : toupper(s[i]);
  return s;
}
int demTu(string s) {
  int dem = 0;
  for (int i = 0; i < (int)s.length(); i++)
    if (dauTu(s, i)) dem++;
  return dem;
}

int main() {
  string s;
  getline(cin, s);
  cout << hoaHet(s) << endl;
  cout << thuongHet(s) << endl;
  cout << hoaDauCau(s) << endl;
  cout << hoaDauTu(s) << endl;
  cout << nguocLai(s) << endl;
  cout << "So tu: " << demTu(s) << endl;
  return 0;
}`, in: "toi hoc c++.  ban thi sao?\n", out: "TOI HOC C++.  BAN THI SAO?\ntoi hoc c++.  ban thi sao?\nToi hoc c++.  Ban thi sao?\nToi Hoc C++.  Ban Thi Sao?\ntOI hOC c++.  bAN tHI sAO?\nSo tu: 6\n",
        why: "Tham số «string s» là bản chép, nên các hàm sửa thoải mái mà xâu gốc trong main vẫn nguyên."
      },
      {
        id: "b12.3", title: "Bài 12.3: Mã hóa phím điện thoại", sub: "Đổi chữ thành số", inc: "#include <string>\n#include <cctype>\n",
        de: "Mã hóa chuỗi thành số theo bàn phím điện thoại: 2-ABC, 3-DEF, 4-GHI, 5-JKL, 6-MNO, 7-PQRS, 8-TUV, 9-WXYZ. Ví dụ «CNTT - DHSPHN» thành «2688-347746».",
        hints: ["Đổi hết sang chữ hoa trước để khỏi xét hai trường hợp.", "Lưu nhóm phím vào một mảng xâu, chỉ số chính là số phím: nhom[2] = \"ABC\".", "Với mỗi chữ, tìm nhóm chứa nó bằng «find». Khác «string::npos» là có.", "Nhìn kỹ ví dụ: dấu cách bị bỏ, dấu gạch ngang được giữ."],
        code: R`string maHoa(string s) {
  string nhom[10] = {"", "", "ABC", "DEF", "GHI",
                     "JKL", "MNO", "PQRS", "TUV", "WXYZ"};
  string kq = "";
  for (int i = 0; i < (int)s.length(); i++) {
    char c = toupper(s[i]);
    if (c == ' ') continue;          // bo dau cach
    bool thay = false;
    for (int k = 2; k <= 9; k++)
      if (nhom[k].find(c) != string::npos) {
        kq += char('0' + k);         // so k thanh ky tu
        thay = true;
      }
    if (!thay) kq += c;              // giu nguyen dau -
  }
  return kq;
}

int main() {
  string s;
  getline(cin, s);
  cout << maHoa(s) << endl;
  return 0;
}`, in: "CNTT - DHSPHN\n", out: "2688-347746\n",
        why: "«'0' + k» đổi số thành ký tự: '0' + 2 là '2'. Viết «kq += k» sẽ ra ký tự lạ, không phải chữ số."
      }
    ]
  });
})();
