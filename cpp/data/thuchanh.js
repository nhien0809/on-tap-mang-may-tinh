// Thực hành gõ code trên web. Nạp sau ngay1..3.js, trước js/ktlt.js.
// Mỗi bài: code = lời giải (main nằm cuối), start = khung có sẵn (bỏ trống thì tự lấy phần main của lời giải),
// tests = [{ in, want: [các mẩu phải in ra, đúng thứ tự], main: thay main để thử số khác }], after = bài học liên quan.
(function () {
  const R = String.raw;
  const day = (n) => window.KTLT.find((d) => d.id === n);

  /* ---------- bài khởi động ---------- */
  day(1).labs.unshift(
    {
      id: "t1.1", after: "k1.2", title: "Lớp hình chữ nhật", sub: "Khởi động: viết lớp đầu tiên",
      de: "Viết lớp «HinhCN» có hai thuộc tính public «dai», «rong» (int) và hai phương thức «dienTich()», «chuVi()» trả về số nguyên. Hàm main đã viết sẵn.",
      hints: ["Khung: «class HinhCN { public: ... };». Đừng quên dấu chấm phẩy sau ngoặc nhọn cuối.", "Phương thức dùng thẳng «dai» và «rong», không cần truyền tham số: «int dienTich() { return dai * rong; }»."],
      code: R`class HinhCN {
public:
  int dai, rong;
  int dienTich() { return dai * rong; }
  int chuVi()    { return (dai + rong) * 2; }
};

int main() {
  HinhCN a;
  a.dai = 5;
  a.rong = 3;
  cout << a.dienTich() << " " << a.chuVi() << endl;
  return 0;
}`, out: "15 16\n",
      tests: [{ want: ["15 16"] }, { want: ["28 22"], main: "int main() { HinhCN b; b.dai = 7; b.rong = 4; cout << b.dienTich() << \" \" << b.chuVi() << endl; }" }],
      why: "Phương thức nằm trong lớp nên thấy được thuộc tính của chính đối tượng đang gọi. «a.dienTich()» lấy dài và rộng của a."
    },
    {
      id: "t1.2", after: "k1.3", title: "Viết thân hàm ở ngoài lớp", sub: "Khởi động: toán tử ::",
      de: "Lớp «Xe» đã khai báo sẵn ba phương thức. Viết thân của chúng <b>ở ngoài lớp</b>: «dat» gán số km, «chay» cộng thêm km, «xem» trả về số km.",
      hints: ["Mẫu: «kiểu TênLớp::tênHàm(tham số) { ... }».", "«void Xe::dat(int k) { km = k; }». Hai hàm còn lại làm tương tự."],
      start: R`class Xe {
private:
  int km;
public:
  void dat(int k);
  void chay(int them);
  int xem();
};

// Viết thân ba hàm ở đây


int main() {
  Xe x;
  x.dat(100);
  x.chay(25);
  cout << x.xem() << endl;
  return 0;
}`,
      code: R`class Xe {
private:
  int km;
public:
  void dat(int k);
  void chay(int them);
  int xem();
};

void Xe::dat(int k)     { km = k; }
void Xe::chay(int them) { km += them; }
int  Xe::xem()          { return km; }

int main() {
  Xe x;
  x.dat(100);
  x.chay(25);
  cout << x.xem() << endl;
  return 0;
}`, out: "125\n",
      tests: [{ want: ["125"] }, { want: ["42"], main: "int main() { Xe y; y.dat(10); y.chay(30); y.chay(2); cout << y.xem() << endl; }" }],
      why: "Thiếu «Xe::» thì máy tưởng đó là hàm tự do, không biết «km» là gì."
    },
    {
      id: "t1.3", after: "k1.4", title: "Tài khoản ngân hàng", sub: "Khởi động: đóng gói dữ liệu",
      de: "Viết lớp «TaiKhoan» có «soDu» (int) để <b>private</b>, ban đầu bằng 0. Phương thức:<br>• «nap(int n)»: chỉ cộng khi n lớn hơn 0.<br>• «rut(int n)»: trả về «bool». Đủ tiền và n lớn hơn 0 thì trừ và trả về «true», không thì trả về «false».<br>• «xem()»: trả về số dư.",
      hints: ["Số dư ban đầu bằng 0: viết hàm tạo «TaiKhoan() { soDu = 0; }».", "Trong «rut»: gặp trường hợp không hợp lệ thì «return false;» ngay, phần còn lại khỏi lo."],
      code: R`class TaiKhoan {
private:
  int soDu;
public:
  TaiKhoan() { soDu = 0; }
  void nap(int n) {
    if (n > 0) soDu += n;
  }
  bool rut(int n) {
    if (n <= 0 || n > soDu) return false;
    soDu -= n;
    return true;
  }
  int xem() { return soDu; }
};

int main() {
  TaiKhoan t;
  t.nap(500);
  t.nap(-100);
  cout << t.rut(200) << " " << t.rut(900) << " " << t.xem() << endl;
  return 0;
}`, out: "1 0 300\n",
      tests: [{ want: ["1 0 300"] }, { want: ["0 0 1 0"], main: "int main() { TaiKhoan t; cout << t.rut(1) << \" \"; t.nap(50); cout << t.rut(-5) << \" \"; cout << t.rut(50) << \" \"; cout << t.xem() << endl; }" }],
      why: "Vì «soDu» là private nên không ai gán bừa được. Muốn đổi tiền phải đi qua «nap» và «rut», nơi có kiểm tra."
    },
    {
      id: "t1.4", after: "k1.6", title: "Phân số và ba hàm tạo", sub: "Khởi động: khởi tạo đối tượng",
      de: "Viết lớp «PhanSo» có tử và mẫu (int, private). Ba hàm tạo: không tham số cho ra 0/1, một tham số n cho ra n/1, hai tham số cho ra tử/mẫu. Phương thức «hien()» in dạng «3/4» rồi xuống dòng.",
      hints: ["Hàm tạo trùng tên với lớp và không có kiểu trả về, kể cả «void».", "Ba hàm tạo chỉ khác tham số: «PhanSo()», «PhanSo(int t)», «PhanSo(int t, int m)»."],
      code: R`class PhanSo {
private:
  int tu, mau;
public:
  PhanSo()             { tu = 0;  mau = 1; }
  PhanSo(int t)        { tu = t;  mau = 1; }
  PhanSo(int t, int m) { tu = t;  mau = m; }
  void hien() { cout << tu << "/" << mau << endl; }
};

int main() {
  PhanSo a, b(5), c(3, 4);
  a.hien();
  b.hien();
  c.hien();
  return 0;
}`, out: "0/1\n5/1\n3/4\n",
      tests: [{ want: ["0/1", "5/1", "3/4"] }, { want: ["7/9", "2/1", "0/1"], main: "int main() { PhanSo x(7, 9), y(2), z; x.hien(); y.hien(); z.hien(); }" }],
      why: "Máy nhìn số lượng tham số để chọn hàm tạo. Có thể gộp cả ba thành «PhanSo(int t = 0, int m = 1)»."
    }
  );
  day(2).labs.unshift(
    {
      id: "t2.1", after: "k2.1", title: "Cộng và nhân phân số", sub: "Khởi động: nạp chồng + và *",
      de: "Lớp «PhanSo» đã có sẵn. Thêm hai toán tử «+» và «*» trả về phân số mới. Không cần rút gọn.",
      hints: ["Khai báo trong lớp: «PhanSo operator+(PhanSo p)». Vế trái là chính đối tượng, vế phải là p.", "Cộng: tử mới = tu × p.mau + p.tu × mau, mẫu mới = mau × p.mau.", "Trả về luôn: «return PhanSo(tu * p.tu, mau * p.mau);»."],
      start: R`class PhanSo {
private:
  int tu, mau;
public:
  PhanSo(int t = 0, int m = 1) { tu = t;  mau = m; }
  void hien() { cout << tu << "/" << mau << endl; }
  // Viết operator+ và operator* ở đây

};

int main() {
  PhanSo a(1, 2), b(3, 5);
  (a + b).hien();
  (a * b).hien();
  return 0;
}`,
      code: R`class PhanSo {
private:
  int tu, mau;
public:
  PhanSo(int t = 0, int m = 1) { tu = t;  mau = m; }
  void hien() { cout << tu << "/" << mau << endl; }
  PhanSo operator+(PhanSo p) {
    return PhanSo(tu * p.mau + p.tu * mau, mau * p.mau);
  }
  PhanSo operator*(PhanSo p) {
    return PhanSo(tu * p.tu, mau * p.mau);
  }
};

int main() {
  PhanSo a(1, 2), b(3, 5);
  (a + b).hien();
  (a * b).hien();
  return 0;
}`, out: "11/10\n3/10\n",
      tests: [{ want: ["11/10", "3/10"] }, { want: ["13/21", "2/21"], main: "int main() { PhanSo a(1, 3), b(2, 7); (a + b).hien(); (a * b).hien(); }" }],
      why: "«a + b» chỉ là cách viết gọn của «a.operator+(b)»."
    },
    {
      id: "t2.2", after: "k2.3", title: "Máy đếm ++x và x++", sub: "Khởi động: tiền tố, hậu tố",
      de: "Lớp «Dem» có số n. Viết «++d» (tăng rồi trả về giá trị mới) và «d++» (trả về giá trị cũ rồi mới tăng).",
      hints: ["Hậu tố có thêm tham số «int» giả để phân biệt: «Dem operator++(int)».", "Hậu tố: chép chính mình ra «Dem cu = *this;», tăng n, rồi «return cu;»."],
      start: R`class Dem {
private:
  int n;
public:
  Dem(int k = 0) { n = k; }
  int xem() { return n; }
  // Viết ++d và d++ ở đây

};

int main() {
  Dem d(5);
  cout << (++d).xem() << endl;
  cout << (d++).xem() << endl;
  cout << d.xem() << endl;
  return 0;
}`,
      code: R`class Dem {
private:
  int n;
public:
  Dem(int k = 0) { n = k; }
  int xem() { return n; }
  Dem operator++() {
    n++;
    return *this;
  }
  Dem operator++(int) {
    Dem cu = *this;
    n++;
    return cu;
  }
};

int main() {
  Dem d(5);
  cout << (++d).xem() << endl;
  cout << (d++).xem() << endl;
  cout << d.xem() << endl;
  return 0;
}`, out: "6\n6\n7\n",
      tests: [{ want: ["6", "6", "7"] }, { want: ["10|11|12"], main: "int main() { Dem d(10); cout << (d++).xem() << \"|\"; cout << d.xem() << \"|\"; cout << (++d).xem() << endl; }" }],
      why: "«d++» trả về bản chép lúc chưa tăng, nên in ra 6 dù d đã thành 7."
    },
    {
      id: "t2.3", after: "k2.6", title: "Nhập xuất một điểm", sub: "Khởi động: >> và <<",
      de: "Lớp «Diem» có x, y (int, private). Viết hai hàm bạn để «cin >> d» đọc hai số và «cout << d» in dạng «(3, 4)».",
      hints: ["Khai báo trong lớp: «friend ostream &operator<<(ostream &os, const Diem &d);».", "Trong hàm dùng «os» thay cho «cout», cuối hàm nhớ «return os;».", "Hàm nhập: tham số «Diem &d» không có «const», vì phải sửa d."],
      code: R`class Diem {
private:
  int x, y;
public:
  friend istream &operator>>(istream &is, Diem &d);
  friend ostream &operator<<(ostream &os, const Diem &d);
};

istream &operator>>(istream &is, Diem &d) {
  is >> d.x >> d.y;
  return is;
}
ostream &operator<<(ostream &os, const Diem &d) {
  os << "(" << d.x << ", " << d.y << ")";
  return os;
}

int main() {
  Diem a, b;
  cin >> a >> b;
  cout << a << " " << b << endl;
  return 0;
}`, in: "3 4\n-1 7\n", out: "(3, 4) (-1, 7)\n",
      tests: [{ in: "3 4\n-1 7\n", want: ["(3,4)", "(-1,7)"] }, { in: "0 0\n12 5\n", want: ["(0,0)", "(12,5)"] }],
      why: "Trả về «os» thì mới viết nối «cout << a << b» được."
    },
    {
      id: "t2.4", after: "k2.7", title: "Con vật và con chó", sub: "Khởi động: kế thừa",
      de: "Viết lớp «ConVat» có «ten» (string, protected), hàm tạo nhận tên, phương thức «an()» in «Milu dang an». Lớp «Cho» <b>kế thừa public</b> từ ConVat, hàm tạo nhận tên, thêm phương thức «sua()» in «Milu: gau gau». Mỗi câu một dòng.",
      inc: "#include <string>\n",
      hints: ["«class Cho : public ConVat { ... };»", "Hàm tạo của con chuyển tên lên cho cha: «Cho(string t) : ConVat(t) {}».", "Con dùng được «ten» vì nó là protected."],
      code: R`class ConVat {
protected:
  string ten;
public:
  ConVat(string t) { ten = t; }
  void an() { cout << ten << " dang an" << endl; }
};

class Cho : public ConVat {
public:
  Cho(string t) : ConVat(t) {}
  void sua() { cout << ten << ": gau gau" << endl; }
};

int main() {
  Cho c("Milu");
  c.an();
  c.sua();
  return 0;
}`, out: "Milu dang an\nMilu: gau gau\n",
      tests: [{ want: ["Milu dang an", "Milu: gau gau"] }, { want: ["Ki dang an", "Vang: gau gau"], main: "int main() { ConVat v(\"Ki\"); v.an(); Cho d(\"Vang\"); d.sua(); }" }],
      why: "Lớp «Cho» không viết «an()» mà vẫn gọi được, vì nó thừa hưởng từ cha."
    }
  );
  day(3).labs.unshift(
    {
      id: "t3.1", after: "k3.2", title: "Lương nhân viên", sub: "Khởi động: ghi đè hàm của cha",
      de: "Lớp «NhanVien» đã có sẵn. Viết lớp «QuanLy» kế thừa public, thêm «phuCap» (int). Hàm tạo nhận lương và phụ cấp. Ghi đè «tinhLuong()» trả về lương của cha <b>cộng</b> phụ cấp, bằng cách gọi lại hàm của cha.",
      hints: ["Gọi hàm của cha: «NhanVien::tinhLuong()».", "«luong» là private của cha nên con không đụng thẳng được. Hàm tạo phải viết «: NhanVien(l)»."],
      start: R`class NhanVien {
private:
  int luong;
public:
  NhanVien(int l) { luong = l; }
  int tinhLuong() { return luong; }
};

// Viết lớp QuanLy ở đây


int main() {
  NhanVien a(1000);
  QuanLy b(1000, 300);
  cout << a.tinhLuong() << " " << b.tinhLuong() << endl;
  return 0;
}`,
      code: R`class NhanVien {
private:
  int luong;
public:
  NhanVien(int l) { luong = l; }
  int tinhLuong() { return luong; }
};

class QuanLy : public NhanVien {
private:
  int phuCap;
public:
  QuanLy(int l, int p) : NhanVien(l) { phuCap = p; }
  int tinhLuong() { return NhanVien::tinhLuong() + phuCap; }
};

int main() {
  NhanVien a(1000);
  QuanLy b(1000, 300);
  cout << a.tinhLuong() << " " << b.tinhLuong() << endl;
  return 0;
}`, out: "1000 1300\n",
      tests: [{ want: ["1000 1300"] }, { want: ["2500 2000"], main: "int main() { QuanLy q(2000, 500); cout << q.tinhLuong() << \" \" << q.NhanVien::tinhLuong() << endl; }" }],
      why: "Quên «NhanVien::» thì hàm tự gọi chính nó mãi mãi, chương trình treo."
    },
    {
      id: "t3.2", after: "k3.4", title: "Lớp trừu tượng Hình", sub: "Khởi động: virtual và đa hình",
      de: "Viết lớp trừu tượng «Hinh» có phương thức ảo thuần túy «dienTich()» (double). Hai lớp con «HinhVuong» (nhận cạnh) và «HinhTron» (nhận bán kính, dùng 3.14) cài đặt nó.",
      hints: ["Ảo thuần túy: «virtual double dienTich() = 0;».", "Thêm «virtual ~Hinh() {}» để «delete» qua con trỏ lớp cha cho đúng.", "Lớp con viết lại «double dienTich()» của riêng nó."],
      code: R`class Hinh {
public:
  virtual double dienTich() = 0;
  virtual ~Hinh() {}
};

class HinhVuong : public Hinh {
private:
  double c;
public:
  HinhVuong(double canh) { c = canh; }
  double dienTich() { return c * c; }
};

class HinhTron : public Hinh {
private:
  double r;
public:
  HinhTron(double bk) { r = bk; }
  double dienTich() { return 3.14 * r * r; }
};

int main() {
  Hinh *h[2];
  h[0] = new HinhVuong(3);
  h[1] = new HinhTron(2);
  for (int i = 0; i < 2; i++) {
    cout << h[i]->dienTich() << endl;
    delete h[i];
  }
  return 0;
}`, out: "9\n12.56\n",
      tests: [{ want: ["9", "12.56"] }, { want: ["3.14", "25"], main: "int main() { Hinh *a = new HinhTron(1); Hinh *b = new HinhVuong(5); cout << a->dienTich() << endl << b->dienTich() << endl; delete a; delete b; }" }],
      why: "Cùng viết «h[i]->dienTich()» mà mỗi hình tính một kiểu. Đó là đa hình."
    },
    {
      id: "t3.3", after: "k3.5", title: "Đảo ngược và đếm nguyên âm", sub: "Khởi động: duyệt string",
      de: "Viết hàm «string dao(string s)» trả về xâu viết ngược, và «int nguyenAm(string s)» đếm số chữ a, e, i, o, u (cả hoa lẫn thường).",
      inc: "#include <string>\n#include <cctype>\n",
      hints: ["Đảo: đi từ cuối về đầu, «kq += s[i]». Bắt đầu ở «s.length() - 1».", "Đổi từng chữ sang thường bằng «tolower» rồi so với năm nguyên âm."],
      code: R`string dao(string s) {
  string kq = "";
  for (int i = (int)s.length() - 1; i >= 0; i--) kq += s[i];
  return kq;
}
int nguyenAm(string s) {
  int dem = 0;
  for (int i = 0; i < (int)s.length(); i++) {
    char c = tolower(s[i]);
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') dem++;
  }
  return dem;
}

int main() {
  string s;
  getline(cin, s);
  cout << dao(s) << endl;
  cout << nguyenAm(s) << endl;
  return 0;
}`, in: "Hoc OOP\n", out: "POO coH\n3\n",
      tests: [{ in: "Hoc OOP\n", want: ["POO coH", "3"] }, { in: "Uyen An\n", want: ["nA neyU", "3"] }],
      why: "«s.length()» trả về số không dấu, nên đổi sang «int» trước khi trừ để khỏi lỗi với xâu rỗng."
    },
    {
      id: "t3.4", after: "k3.6", title: "Tìm và thay thế", sub: "Khởi động: find, replace",
      de: "Viết hàm «string thay(string s, string cu, string moi)» thay <b>mọi</b> chỗ xuất hiện của «cu» trong s bằng «moi».",
      inc: "#include <string>\n",
      hints: ["«s.find(cu, vt)» tìm từ vị trí vt. Không thấy thì trả về «string::npos».", "Thay xong phải nhảy qua đoạn vừa thay: «vt += moi.length()». Không thì thay a bằng aa sẽ lặp mãi."],
      code: R`string thay(string s, string cu, string moi) {
  size_t vt = s.find(cu);
  while (vt != string::npos) {
    s.replace(vt, cu.length(), moi);
    vt = s.find(cu, vt + moi.length());
  }
  return s;
}

int main() {
  cout << thay("toi hoc C, ban hoc C", "hoc", "thich") << endl;
  cout << thay("banana", "a", "aa") << endl;
  return 0;
}`, out: "toi thich C, ban thich C\nbaanaanaa\n",
      tests: [{ want: ["toi thich C, ban thich C", "baanaanaa"] }, { want: ["x-y-z", "abc"], main: "int main() { cout << thay(\"x y z\", \" \", \"-\") << endl; cout << thay(\"abc\", \"q\", \"w\") << endl; }" }],
      why: "«find» có tham số thứ hai là chỗ bắt đầu tìm. Nhờ nó mà không thay lại phần vừa thay."
    }
  );

  /* ---------- cách chấm các bài của thầy ---------- */
  const add = (id, x) => Object.assign(window.KTLT.flatMap((d) => d.labs).find((l) => l.id === id), x);
  add("b9.1", { tests: [{ in: "Thanh Huyen\n8 9 7\n", want: ["Thanh Huyen", "8", "Gioi"] }, { in: "An\n5 6 7\n", want: ["An", "6", "TB"] }, { in: "Binh\n2 3 4\n", want: ["Binh", "3", "Yeu"] }] });
  add("b9.2t", { tests: [{ want: ["23:59:59", "00:00:00"] }, { want: ["09:05:59", "09:06:00", "0"], main: "int main() { Time t(9, 5, 59); t.print(); t.nextSecond(); t.print(); Time z; cout << z.getHour() << endl; }" }] });
  add("b9.2c", { note: "Hàm hủy in gì cũng được, máy chỉ chấm diện tích và màu.", tests: [{ want: ["3.14", "12.56", "12.56"] }, { want: ["28.26", "do", "xanh"], main: "int main() { HinhTron a(3, \"do\"); HinhTron b(a); b.setMau(\"xanh\"); cout << a.dienTich() << endl << a.getMau() << endl << b.getMau() << endl; }" }] });
  add("b10.2", { note: "Máy tìm đúng các chữ «Tiep xuc», «Giao nhau», «Khong giao nhau».", tests: [{ want: ["Tiep xuc"] }, { want: ["[Khong giao nhau", "[Giao nhau"], main: "int main() { TCircle a(0, 0, 1), b(5, 0, 1), c(1, 0, 1); cout << \"[\"; vitrituongdoi(a, b); cout << \"[\"; vitrituongdoi(a, c); }" }] });
  add("b10.t", { tests: [{ in: "31 12 2024\n", want: ["01/03/2024", "01/01/2025", "28/02/2024", "31/12/2024"] }, { in: "28 2 2023\n", want: ["01/03/2024", "01/03/2023"] }] });
  const b11 = window.KTLT.flatMap((d) => d.labs).find((l) => l.id === "b11.2");
  add("b11.2", { note: "Giữ thứ tự nhập như phần nhập thử: CMT, họ tên, quê, năm sinh, giới tính, mã SV, hai điểm.", tests: [{ in: b11.in, want: ["Quynh Hoa", "Van An", "Thanh Huyen"] }] });
  add("b12.1", { tests: [{ in: "toi hoc c++.  ban thi sao?\n", want: ["TOI HOC C++. BAN THI SAO?", "toi hoc c++. ban thi sao?", "Toi hoc c++. Ban thi sao?", "Toi Hoc C++. Ban Thi Sao?", "tOI hOC c++. bAN tHI sAO?", "6"], exact: true }, { in: "mot hai\n", want: ["MOT HAI", "mot hai", "Mot hai", "Mot Hai", "mOT hAI", "2"], exact: true }] });
  add("b12.3", { tests: [{ in: "CNTT - DHSPHN\n", want: ["2688-347746"] }, { in: "hello world\n", want: ["4355696753"] }] });
})();
