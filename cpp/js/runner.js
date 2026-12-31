/* Chạy C++ thật từ trình duyệt: gửi code tới Compiler Explorer (khoảng 1 giây), hỏng thì chuyển sang Wandbox (chậm hơn). */
(function () {
  "use strict";
  async function post(url, body) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 30000);
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body), signal: stop.signal });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  }
  // kết quả chung: { err: lỗi biên dịch, out: màn hình, crash: câu báo hỏng lúc chạy }
  async function wandbox(code, stdin) {
    const r = await post("https://wandbox.org/api/compile.json", { compiler: "gcc-13.2.0", code, stdin });
    if (r.status === undefined && !r.signal) throw new Error("Kết quả lạ");
    const err = r.compiler_error || "";
    if (/\berror:|undefined reference|ld returned/.test(err)) return { err, out: "", crash: "" };
    return { err: "", out: r.program_output || "", crash: r.signal || (r.status !== "0" ? "mã " + r.status : "") };
  }
  async function godbolt(code, stdin) {
    const r = await post("https://godbolt.org/api/compiler/g132/compile", { source: code, compiler: "g132", lang: "c++", options: { userArguments: "", executeParameters: { args: "", stdin }, compilerOptions: { executorRequest: true }, filters: { execute: true } } });
    const text = (a) => (a || []).map((x) => x.text).join("\n").replace(/\x1b\[[0-9;]*[mK]/g, "");
    if (!r.didExecute) return { err: text((r.buildResult || {}).stderr) || text(r.stderr) || "error: không biên dịch được", out: "", crash: "" };
    return { err: "", out: text(r.stdout), crash: r.timedOut ? "Killed" : r.code ? "mã " + r.code : "" };
  }
  window.runCpp = async (code, stdin) => {
    try { return await godbolt(code, stdin || ""); } catch (e) { return wandbox(code, stdin || ""); }
  };

  // dịch vài lỗi hay gặp sang tiếng Việt; lỗi lạ thì giữ nguyên chữ của máy
  const VI = [
    [/expected (?:',' or )?';'/, "Thiếu dấu chấm phẩy, thường là ở cuối dòng ngay phía trên."],
    [/expected '?}'?|at end of input/, "Thiếu ngoặc nhọn đóng }."],
    [/expected '?\)'?/, "Thiếu ngoặc tròn đóng )."],
    [/'(.+?)' was not declared|'(.+?)' does not name a type|'(.+?)' has not been declared/, "Máy chưa biết «$» là gì. Kiểm tra chính tả, hoặc bạn chưa viết nó."],
    [/is private within|is protected within/, "Đang đụng vào thành phần private hoặc protected từ bên ngoài lớp."],
    [/has no member named '(.+?)'/, "Lớp này không có «$». Kiểm tra tên thuộc tính hoặc phương thức."],
    [/no matching function for call to '(.+?)'/, "Gọi «$» nhưng không có hàm nào khớp số lượng hoặc kiểu tham số."],
    [/no match for '(.+?)'/, "Chưa có toán tử «$» cho kiểu dữ liệu này."],
    [/invalid new-expression of abstract|cannot declare variable .* abstract/, "Lớp vẫn còn là trừu tượng, lớp con chưa cài đủ phương thức ảo thuần túy."],
    [/undefined reference to '(.+?)'/, "Đã khai báo «$» nhưng chưa viết thân hàm."],
    [/no declaration matches|no '.*' member function declared/, "Hàm viết ngoài lớp không khớp với khai báo trong lớp."],
    [/redefinition of|cannot be overloaded/, "Bị viết hai lần cùng một thứ."],
  ];
  window.explainCpp = (err) => {
    const list = [];
    err.split("\n").forEach((l) => {
      const m = l.match(/:(\d+):\d+: (?:fatal )?error: (.*)/), u = !m && /undefined reference/.test(l);
      if (!m && !u) return;
      const msg = (m ? m[2] : l).replace(/[‘’]/g, "'").replace(/`/g, "'");
      const hit = VI.find(([re]) => re.test(msg)), g = hit && msg.match(hit[0]);
      list.push({ line: m ? +m[1] : 0, vi: hit ? hit[1].replace("$", (g.slice(1).find(Boolean) || "")) : "", raw: msg });
    });
    return list;
  };
})();
