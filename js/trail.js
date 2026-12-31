/* Nhớ trình tự học, dùng chung cho mọi môn: đã làm gì, theo thứ tự nào, đang dở ở đâu.
   Lưu trong localStorage "<khóa môn>.trail": { seq: [{ id, t, name?, note? }], pos: { mã bài: chỗ dừng } } */
(function () {
  "use strict";
  const MAX = 500; // số lượt giữ lại
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  window.Trail = function (key) {
    const KEY = key + ".trail";
    let mem = {};
    const read = () => {
      let v;
      try { v = JSON.parse(localStorage.getItem(KEY)); } catch (e) { v = mem; }
      v = v && typeof v === "object" ? v : {};
      return { seq: Array.isArray(v.seq) ? v.seq : [], pos: v.pos || {} };
    };
    const write = (v) => { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* chế độ riêng tư */ } };
    const when = (t) => {
      if (!t) return "Trước khi web ghi giờ";
      const d = new Date(t), a = new Date(), hm = d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
      a.setHours(0, 0, 0, 0);
      const n = Math.ceil((a - d) / 86400000);
      return (n <= 0 ? "Hôm nay" : n === 1 ? "Hôm qua" : d.toLocaleDateString("vi-VN")) + ", " + hm;
    };
    return {
      read, when,
      // bài đã học từ trước khi có sổ này: ghi vào theo thứ tự trong sách, không có giờ
      seed(ids) {
        const v = read(), have = new Set(v.seq.map((x) => x.id)), old = ids.filter((id) => !have.has(id));
        if (old.length) { v.seq = [...old.map((id) => ({ id })), ...v.seq]; write(v); }
      },
      log(id, extra) {
        const v = read(), last = v.seq[v.seq.length - 1], row = { id, t: Date.now(), ...extra };
        if (last && last.id === id && !row.name) v.seq.pop();
        v.seq = [...v.seq, row].slice(-MAX);
        delete v.pos[id];
        write(v);
      },
      keep(id, p) { const v = read(); v.pos[id] = { ...p, t: Date.now() }; write(v); },
      drop(id) { const v = read(); if (v.pos[id]) { delete v.pos[id]; write(v); } },
      // bài đang học dở gần nhất
      half(list) { const p = read().pos; return list.filter((l) => p[l.id]).sort((a, b) => p[b.id].t - p[a.id].t)[0]; },
      // bài kế tiếp: đi tiếp từ bài vừa học xong, hết thì vòng lại những bài đã bỏ qua
      after(list, st) {
        const last = read().seq.map((x) => list.findIndex((l) => l.id === x.id)).filter((i) => i >= 0).pop();
        const from = last === undefined ? 0 : last + 1;
        return [...list.slice(from), ...list.slice(0, from)].find((l) => !st[l.id]);
      },
      // khối "Tiếp tục" và nhật ký, mới nhất ở trên, số thứ tự tính từ lượt đầu tiên
      draw(box, { list, half, next, step, go }) {
        const seq = read().seq, name = (x) => x.name || (list.find((l) => l.id === x.id) || {}).title;
        const rows = seq.filter(name), l = half || next;
        const wasOpen = !!box.querySelector("details[open]");
        box.hidden = !rows.length && !half;
        if (box.hidden) return;
        const last = rows[rows.length - 1];
        box.innerHTML = `${l ? `<div class="tr-now"><p><small>${half ? "Đang học dở" : "Học tiếp"}</small><strong>${esc(l.title)}</strong><span>${half ? esc(step) : "Ngay sau bài bạn vừa học"}</span></p><button type="button" class="btn btn-primary">${half ? "Tiếp tục" : "Học bài này"}</button></div>` : ""}
          ${last ? `<details${wasOpen ? " open" : ""}><summary>Trình tự đã học, ${rows.length} lượt<span>Gần nhất: ${esc(name(last))}</span></summary>
          <ol reversed>${rows.slice().reverse().map((x) => `<li><strong>${esc(name(x))}</strong><small>${[x.note, when(x.t)].filter(Boolean).map(esc).join(" · ")}</small></li>`).join("")}</ol></details>` : ""}`;
        const b = box.querySelector(".tr-now button");
        if (b) b.addEventListener("click", () => go(l));
      },
    };
  };
})();
