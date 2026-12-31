/* Hình minh họa cho bài học chương 2 đến 7: vài khuôn dùng chung (flow, seq, cols, fields, stack) và hình riêng. */
(function () {
  const F = window.FIG;
  const svg = (h, label, body) => `<svg class="fig" viewBox="0 0 360 ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const tx = (x, y, s, cls = "") => String(s).split("\n").map((t, i, a) => `<text x="${x}" y="${y + (i - (a.length - 1) / 2) * 16}" class="${cls}">${t}</text>`).join("");
  const ln = (x1, y1, x2, y2, cls = "wire") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
  const rc = (x, y, w, h, cls = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="node ${cls}"/>`;
  const box = (x, y, w, h, s, cls = "") => rc(x - w / 2, y - h / 2, w, h, cls) + tx(x, y + 5, s, cls ? "t-" + cls : "");
  const dot = (path, dur = 3) => `<circle r="6" class="pkt"><animateMotion dur="${dur}s" repeatCount="indefinite" path="${path}"/></circle>`;
  const cap = (h, s) => s ? tx(180, h - 9, s, "cap") : "";

  Object.assign(F, {
    // các hộp nối nhau thành hàng, chấm tin chạy qua; o.main = hộp tô đậm, o.back = chạy về
    flow(label, items, c, o = {}) {
      const n = items.length, gap = n > 3 ? 16 : 26, w = (344 - (n - 1) * gap) / n, h = c ? 104 : 78;
      const cx = items.map((_, i) => 8 + w / 2 + i * (w + gap)), end = cx[n - 1];
      return svg(h, label, ln(cx[0], 39, end, 39) + dot(`M${cx[0]} 39 H${end}${o.back ? ` H${cx[0]}` : ""}`, o.back ? 4 : 3) + items.map((s, i) => box(cx[i], 39, w, 50, s, (o.main || []).includes(i) ? "main" : "")).join("") + cap(h, c));
    },
    // hai bên gửi thư qua lại: msgs = [">" hoặc "<", chữ]
    seq(label, a, b, msgs, c) {
      const h = 62 + msgs.length * 40 + (c ? 26 : 0), y = (i) => 78 + i * 40;
      const path = msgs.map(([d], i) => (d === ">" ? `${i ? "L" : "M"}58 ${y(i)} L302 ${y(i)}` : `${i ? "L" : "M"}302 ${y(i)} L58 ${y(i)}`)).join(" ");
      return svg(h, label, ln(58, 40, 58, y(msgs.length - 1) + 10, "wire dash") + ln(302, 40, 302, y(msgs.length - 1) + 10, "wire dash") + box(58, 24, 100, 34, a, "main") + box(302, 24, 100, 34, b, "main")
        + msgs.map(([d, s], i) => ln(62, y(i), 298, y(i)) + `<path d="${d === ">" ? `M290 ${y(i) - 6}l8 6-8 6` : `M70 ${y(i) - 6}l-8 6 8 6`}" class="arrow"/>` + tx(180, y(i) - 8, s)).join("") + dot(path, 1.6 * msgs.length) + cap(h, c));
    },
    // các cột so sánh: [tiêu đề, [dòng...]]
    cols(label, list, c) {
      const n = list.length, w = (344 - (n - 1) * 10) / n, rows = Math.max(...list.map((l) => l[1].length)), h = 54 + rows * 25 + (c ? 28 : 8);
      return svg(h, label, list.map(([t, ls], i) => { const x = 8 + i * (w + 10); return rc(x, 6, w, 44 + rows * 25) + rc(x, 6, w, 32, "main") + tx(x + w / 2, 27, t, "t-main") + ls.map((s, k) => tx(x + w / 2, 60 + k * 25, s, "cap")).join(""); }).join("") + cap(h, c));
    },
    // các ô của một gói tin: mỗi hàng là [[tên, phần rộng, đậm?]...]
    fields(label, rows, c) {
      const h = rows.length * 38 + 10 + (c ? 28 : 0);
      return svg(h, label, rows.map((r, j) => { const sum = r.reduce((a, b) => a + b[1], 0); let x = 6; return r.map(([s, n, m]) => { const w = n / sum * 348, o = rc(x + 1, 6 + j * 38, w - 2, 34, m ? "main" : "") + tx(x + w / 2, 28 + j * 38, s, m ? "t-main" : ""); x += w; return o; }).join(""); }).join("") + cap(h, c));
    },
    // chồng tầng, main = các tầng tô đậm
    stack(label, rows, main = [], c) {
      const h = rows.length * 38 + 10 + (c ? 28 : 0);
      return svg(h, label, rows.map((s, i) => rc(50, 6 + i * 38, 260, 33, main.includes(i) ? "main" : "") + tx(180, 28 + i * 38, s, main.includes(i) ? "t-main" : "")).join("") + cap(h, c));
    },
    dnsTree: () => svg(226, "Cây tên miền: gốc, vn, edu, hnue, fit", ln(180, 24, 90, 78) + ln(180, 24, 180, 78) + ln(180, 24, 280, 78) + ln(280, 78, 280, 132) + ln(280, 132, 280, 186) + ln(280, 186, 180, 186) + ln(280, 186, 80, 186) + box(180, 24, 90, 32, "gốc", "main") + box(90, 78, 66, 32, ".com") + box(180, 78, 66, 32, ".org") + box(280, 78, 66, 32, ".vn", "main") + box(280, 132, 66, 32, ".edu", "main") + box(280, 186, 76, 32, "hnue", "main") + box(180, 186, 60, 32, "fit") + box(85, 186, 66, 32, "math")),
    dnsAsk: () => svg(216, "Local Name Server hỏi gốc rồi hỏi máy chủ vn, sau đó trả lời trình duyệt", ln(58, 98, 180, 98) + ln(180, 98, 300, 34) + ln(180, 98, 300, 160) + dot("M58 98 H180 L300 34 L180 98 L300 160 L180 98 H58", 7) + box(50, 98, 84, 40, "Bạn") + box(180, 98, 104, 44, "Local\nName Server", "main") + box(300, 34, 100, 40, "Gốc (root)") + box(300, 160, 100, 40, "Máy chủ .vn") + tx(180, 206, "một người chạy hỏi giùm bạn", "cap")),
    mail: () => svg(140, "Thư từ máy A qua hai mail server tới máy B", ln(40, 45, 320, 45) + dot("M40 45 H320", 4) + box(38, 45, 62, 42, "Máy A") + box(132, 45, 82, 42, "Mail\nserver A", "main") + box(228, 45, 82, 42, "Mail\nserver B", "main") + box(322, 45, 62, 42, "Máy B") + tx(80, 92, "SMTP đẩy", "cap") + tx(180, 112, "SMTP đẩy", "cap") + tx(278, 92, "POP3/IMAP kéo", "cap")),
    hyper: () => svg(232, "Type 1 chạy thẳng trên phần cứng, Type 2 chạy trên hệ điều hành", [[92, ["Máy ảo", "Hypervisor", "Phần cứng"], "Type 1"], [268, ["Máy ảo", "Hypervisor", "Host OS", "Phần cứng"], "Type 2"]].map(([x, l, t]) => l.map((s, i) => box(x, 184 - (l.length - 1 - i) * 42, 150, 36, s, s === "Hypervisor" ? "main" : "")).join("") + tx(x, 222, t, "b")).join("")),
    edge: () => svg(200, "Dữ liệu cảm biến xử lý một phần ở biên, phần còn lại gửi lên mây", [60, 140, 220, 300].map((x) => ln(x, 160, 180, 98)).join("") + ln(180, 98, 180, 28) + [60, 140, 220, 300].map((x, i) => dot(`M${x} 160 L180 98`, 1.6 + i * 0.3)).join("") + dot("M180 98 V28", 4) + box(180, 28, 190, 38, "Đám mây (Data Center)") + box(180, 98, 150, 38, "Biên: xử lý tại chỗ", "main") + [60, 140, 220, 300].map((x) => box(x, 162, 72, 32, "cảm biến")).join("")),
    sdn: () => svg(170, "Một bộ điều khiển ra lệnh cho mọi thiết bị", [60, 180, 300].map((x, i) => ln(180, 34, x, 122, "wire dash") + dot(`M180 34 L${x} 122`, 2 + i * 0.4)).join("") + ln(60, 126, 300, 126) + box(180, 34, 170, 40, "Controller (bộ não)", "main") + [60, 180, 300].map((x) => box(x, 126, 80, 36, "Switch")).join("")),
    demux: () => svg(190, "Tầng Giao vận nhìn số cổng rồi giao đúng tiến trình", [60, 180, 300].map((x) => ln(180, 128, x, 45)).join("") + ln(180, 182, 180, 128) + [60, 180, 300].map((x, i) => dot(`M180 182 V128 L${x} 45`, 2.4 + i * 0.5)).join("") + box(60, 36, 100, 44, "Web\ncổng 80") + box(180, 36, 100, 44, "FTP\ncổng 21") + box(300, 36, 100, 44, "Telnet\ncổng 23") + box(180, 128, 180, 40, "Giao vận: xem số cổng", "main")),
    storeFwd: () => svg(120, "Gói tin dừng ở từng router rồi mới đi tiếp", ln(35, 42, 325, 42) + `<circle r="6" class="pkt"><animateMotion dur="6s" repeatCount="indefinite" calcMode="linear" keyPoints="0;.33;.33;.66;.66;1" keyTimes="0;.2;.4;.6;.8;1" path="M35 24 H325"/></circle>` + box(35, 48, 58, 34, "Máy 1") + box(131, 48, 76, 34, "Router", "main") + box(229, 48, 76, 34, "Router", "main") + box(325, 48, 58, 34, "Máy 2") + tx(180, 100, "dừng: kiểm tra, tìm đường, rồi mới đi tiếp", "cap")),
    loop: () => svg(146, "A tưởng qua B tới C, B tưởng qua A tới C, gói tin chạy vòng", ln(70, 50, 200, 50) + ln(200, 50, 310, 50, "wire dash") + `<path d="M248 40l16 20m0-20-16 20" class="cut"/>` + dot("M70 50 H200 H70", 2) + box(60, 50, 60, 40, "A") + box(200, 50, 60, 40, "B") + box(316, 50, 60, 40, "C", "bad") + tx(130, 104, "A → B → A → B ...", "b") + tx(180, 132, "B biết đứt nhưng chưa kịp báo cho A", "cap")),
    leaky: () => svg(210, "Xô thủng: vào nhiều ít thất thường, ra đều đặn", `<path d="M110 50 L128 140 H232 L250 50" class="wire thick"/><path d="M118 92 L128 138 H232 L242 92 Z" class="glass"/>` + dot("M150 8 V120", 1.1) + dot("M190 8 V120", 0.7) + dot("M215 8 V120", 1.7) + dot("M180 138 V196", 1.2) + tx(52, 40, "vào: lúc\nnhiều lúc ít", "cap") + tx(296, 176, "ra: luôn đều", "cap") + tx(180, 122, "bộ đệm", "b")),
    nat: () => svg(190, "Nhiều máy trong nhà ra Internet bằng một địa chỉ", [35, 95, 155].map((y, i) => ln(62, y, 190, 95) + dot(`M62 ${y} L190 95 H310`, 2.6 + i * 0.5)).join("") + ln(190, 95, 310, 95) + [35, 95, 155].map((y, i) => box(62, y, 112, 34, "192.168.1." + (i + 2))).join("") + box(196, 95, 92, 44, "Router\nNAT", "main") + box(312, 95, 82, 40, "Internet") + tx(276, 150, "ra ngoài chỉ thấy\n1 địa chỉ public", "cap")),
    gateway: () => svg(190, "Cùng mạng đi thẳng qua switch, khác mạng phải qua router", ln(50, 45, 130, 95) + ln(50, 145, 130, 95) + ln(130, 95, 310, 95) + dot("M50 45 L130 95 L50 145", 2.6) + dot("M50 45 L130 95 H310", 3.6) + box(54, 40, 94, 40, "A\n10.0.0.1") + box(54, 148, 94, 40, "B\n10.0.0.2") + box(140, 95, 72, 36, "Switch") + box(228, 95, 76, 36, "Router", "main") + box(314, 95, 78, 40, "C\n10.1.1.1") + tx(236, 160, "A→B: đi thẳng\nA→C: nhờ router", "cap")),
    parityGrid: () => { const g = [[1, 0, 1, 1, 1], [0, 1, 1, 0, 1], [1, 1, 1, 0, 1], [0, 0, 0, 1, 1]], w = 40; return svg(196, "Giao của hàng sai và cột sai là bit lỗi", g.map((r, i) => r.map((v, j) => { const p = i === 3 || j === 4, bad = i === 1 && j === 2; return `<rect x="${60 + j * w + (j === 4 ? 8 : 0)}" y="${8 + i * 36 + (i === 3 ? 8 : 0)}" width="36" height="32" rx="6" class="node ${bad ? "bad" : p ? "extra" : ""}"/>` + tx(78 + j * w + (j === 4 ? 8 : 0), 29 + i * 36 + (i === 3 ? 8 : 0), v, bad ? "t-bad" : ""); }).join("")).join("") + `<path d="M300 60H270m7-6-7 6 7 6" class="arrow"/>` + tx(326, 58, "hàng\nsai", "cap") + tx(158, 182, "cột sai", "cap")); },
    aloha: () => svg(150, "ALOHA gốc phát tùy ý, Slotted ALOHA chỉ phát đầu mỗi khe", tx(180, 18, "ALOHA gốc: thích là phát", "b") + rc(40, 26, 80, 24, "bad") + rc(95, 34, 80, 24, "bad") + rc(230, 28, 80, 24) + tx(180, 84, "Slotted: chỉ phát đúng vạch", "b") + [40, 120, 200, 280].map((x) => ln(x, 92, x, 128, "wire dash")).join("") + rc(41, 98, 78, 24) + rc(201, 98, 78, 24) + tx(180, 146, "chồng lên nhau = đụng độ", "cap")),
    fdmTdm: () => svg(190, "FDM chia theo tần số, TDM chia theo thời gian", ["A", "B", "C", "D"].map((s, i) => rc(24, 14 + i * 33, 130, 29, i % 2 ? "main" : "") + tx(89, 33 + i * 33, s, i % 2 ? "t-main" : "")).join("") + ["A", "B", "C", "D"].map((s, i) => rc(206 + i * 34, 14, 31, 128, i % 2 ? "main" : "") + tx(221 + i * 34, 83, s, i % 2 ? "t-main" : "")).join("") + tx(89, 162, "FDM", "b") + tx(272, 162, "TDM", "b") + tx(89, 181, "mỗi người một làn", "cap") + tx(272, 181, "mỗi người một lượt", "cap")),
    noise: () => svg(120, "Tín hiệu yếu dần rồi được repeater khuếch đại lại", `<path d="M8 50 q8 -44 16 0 t16 0 q8 -32 16 0 t16 0 q8 -20 16 0 t16 0 q8 -10 16 0 t16 0" class="arrow"/><path d="M222 50 q8 -44 16 0 t16 0 q8 -44 16 0 t16 0 q8 -44 16 0 t16 0 q8 -44 16 0 t16 0" class="arrow"/>` + box(178, 50, 84, 38, "Repeater", "main") + tx(70, 104, "yếu dần", "cap") + tx(290, 104, "khỏe lại", "cap")),
    twisted: () => svg(130, "Hai sợi dây xoắn vào nhau", `<path d="M10 30 q20 -26 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#d14d77" stroke-width="5"/><path d="M10 30 q20 26 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#f0a3bd" stroke-width="5"/>` + tx(180, 84, "nhiễu vào 2 sợi ngược nhau → triệt tiêu", "cap") + tx(180, 108, "xoắn càng đều, càng ít nhiễu", "b")),
    fiber: () => svg(140, "Ánh sáng phản xạ liên tục trong lõi", `<rect x="10" y="22" width="340" height="76" rx="8" class="glass"/><rect x="10" y="38" width="340" height="44" class="core"/><path d="M10 60 L50 40 L110 80 L170 40 L230 80 L290 40 L350 78" class="arrow"/>` + dot("M10 60 L50 40 L110 80 L170 40 L230 80 L290 40 L350 78", 2.2) + tx(180, 122, "ánh sáng nảy trong lõi, không lọt ra ngoài", "cap")),
    manch: () => { const w = 46, bits = [1, 0, 1, 1, 0], x0 = 90; let a = `M${x0} ${bits[0] ? 40 : 70}`, b = ""; bits.forEach((v, i) => { a += ` V${v ? 40 : 70} H${x0 + (i + 1) * w}`; const x = x0 + i * w, hi = 110, lo = 146; b += `${i ? "L" : "M"}${x} ${v ? hi : lo} H${x + w / 2} V${v ? lo : hi} H${x + w}`; }); return svg(184, "Mã thường và mã Manchester", bits.map((v, i) => tx(x0 + (i + .5) * w, 22, v, "b")).join("") + tx(42, 60, "thường", "cap") + tx(42, 132, "Manchester", "cap sm") + `<path d="${a}" class="arrow"/><path d="${b}" class="arrow"/>` + tx(180, 176, "bit nào cũng có một cú nhảy ở giữa", "cap")); },
    switchKinds: () => svg(170, "Chuyển mạch kênh giữ một đường riêng, chuyển mạch gói đi nhiều đường", tx(90, 20, "Kênh", "b") + ln(24, 70, 156, 70, "wire thick") + dot("M24 70 H156", 1.6) + tx(90, 128, "một đường riêng,\ngiữ suốt cuộc gọi", "cap") + tx(270, 20, "Gói", "b") + `<path d="M204 70 Q270 20 336 70 M204 70 H336 M204 70 Q270 120 336 70" class="wire"/>` + dot("M204 70 Q270 20 336 70", 2) + dot("M204 70 H336", 2.6) + dot("M204 70 Q270 120 336 70", 3.1) + tx(270, 136, "mỗi gói tự chọn đường", "cap"))
  });
  /* Khuôn gõ nhanh cho dữ liệu bài học: R = câu tự nhớ, Q = câu trắc nghiệm viết riêng (phương án đầu là đúng, trừ khi ghi m). */
  window.LK = {
    R: (q, a, ck, x) => ({ q, a, ...x, ck: ck.map(([n, k, need = 1, s]) => (s == null ? { n, k, need } : { n, k, need, s })) }),
    Q: (q, o, e, m = [0]) => ({ q, o, m, s: m.length === 1 ? 1 : 0, e })
  };
})();
