/* Luyện vấn đáp: bốc câu, tự trả lời, mở gợi ý, tự đánh dấu. */
(function () {
  "use strict";
  const KEY = "onkhdh.vandap.v1", $ = (s) => document.querySelector(s), Q = window.VANDAP;
  const NAMES = { 1: "Chương trình môn Tin học", 2: "Các loại kế hoạch", 3: "Viết mục tiêu", 4: "Tiến trình dạy học", 5: "Phương pháp và đánh giá", 6: "Năng lực số và AI", 7: "Văn bản mới" };
  let mem = {}, cur = -1, tick = null;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return mem; } };
  const save = (v) => { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* chế độ riêng tư */ } };
  const sel = $("#vdCh"), card = $("#vdCard"), list = $("#vdList"), timer = $("#vdTimer");
  // khoá theo nội dung câu hỏi để thêm bớt câu không làm lệch dấu đã lưu
  const id = (i) => Q[i].q;

  sel.add(new Option(`Tất cả (${Q.length} câu)`, "0"));
  Object.keys(NAMES).forEach((c) => sel.add(new Option(`${c}. ${NAMES[c]} (${Q.filter((q) => q.ch === +c).length} câu)`, c)));

  const pool = () => Q.map((q, i) => i).filter((i) => sel.value === "0" || Q[i].ch === +sel.value);
  function draw() {
    const st = load(), all = pool().filter((i) => i !== cur);
    const todo = all.filter((i) => st[id(i)] !== 1); // ưu tiên câu chưa trả lời được
    const from = todo.length ? todo : all.length ? all : pool();
    open(from[Math.floor(Math.random() * from.length)]);
  }
  function open(i, scroll) {
    cur = i;
    const q = Q[i];
    card.innerHTML = `<p class="ln-tip">Phần ${q.ch}. ${NAMES[q.ch]}</p><h2 class="qtext">${q.q}</h2>
      <textarea class="ln-note" rows="4" aria-label="Gạch ý trả lời" placeholder="Gạch ý ở đây, hoặc cứ nói thành lời"></textarea>
      <div class="ln-try"><button type="button" class="btn btn-ghost" id="vdSkip">Câu khác</button><button type="button" class="btn btn-primary" id="vdShow">Xem gợi ý</button></div>
      <div id="vdAns" hidden><h3>Ý cần có</h3><ul class="vd-check">${q.a.map((t) => `<li><label><input type="checkbox"><span>${t}</span></label></li>`).join("")}</ul>
        <h3>Một cách trả lời</h3><p class="ln-text">${q.mau}</p><p class="ln-tip vd-own">Đổi ví dụ thành bài của chính bạn, đừng học thuộc nguyên câu. <a href="index.html">Mở lí thuyết chương ${q.ch}</a></p>
        <div class="ln-rate"><button type="button" class="btn btn-ghost" data-ok="0">Chưa trả lời được</button><button type="button" class="btn btn-primary" data-ok="1">Trả lời được</button></div></div>`;
    $("#vdSkip").addEventListener("click", draw);
    $("#vdShow").addEventListener("click", () => { $("#vdAns").hidden = false; card.querySelector(".ln-try").hidden = true; });
    card.querySelectorAll("[data-ok]").forEach((b) => b.addEventListener("click", () => {
      const st = load(); st[id(i)] = +b.dataset.ok; save(st); renderList(); draw(); toCard();
    }));
    if (scroll) toCard();
  }
  function toCard() { card.focus({ preventScroll: true }); $("#vdBar").scrollIntoView({ block: "start" }); }
  function renderList() {
    const st = load();
    $("#vdDone").textContent = `${Q.filter((q) => st[q.q] === 1).length}/${Q.length}`;
    list.innerHTML = "";
    pool().forEach((i) => {
      const li = document.createElement("li"), s = st[id(i)];
      li.innerHTML = `<button type="button" class="ln-item ${s === 1 ? "is-done" : s === 0 ? "is-due" : ""}"><span class="ln-no">${s === 1 ? "✓" : i + 1}</span><span class="ln-name"><strong>${Q[i].q}</strong><small>${s === 1 ? "Trả lời được" : s === 0 ? "Cần luyện thêm" : "Chưa luyện"}</small></span></button>`;
      li.firstChild.addEventListener("click", () => open(i, true));
      list.appendChild(li);
    });
  }
  function stop(label) { clearInterval(tick); tick = null; timer.textContent = label; }
  timer.addEventListener("click", () => {
    if (tick) return stop("Bấm giờ 10 phút");
    const end = Date.now() + 600000;
    const show = () => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      if (!s) return stop("Hết giờ, bấm lại");
      timer.textContent = `Còn ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}, bấm để dừng`;
    };
    tick = setInterval(show, 500); show();
  });
  sel.addEventListener("change", () => { renderList(); draw(); });
  function fromHash() {
    const m = location.hash.match(/^#chuong-([1-7])$/);
    if (m) sel.value = m[1];
    renderList(); draw();
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
