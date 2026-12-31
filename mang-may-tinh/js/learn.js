/* Trang học lý thuyết: đoán → kể chuyện → móc nhớ → che lại → trắc nghiệm → hẹn ôn lại.
   Dữ liệu: window.LESSONS (data/lythuyet/), câu trắc nghiệm lấy theo mã từ window.CHAPTERS (data/tailieu/). */
(function () {
  "use strict";
  const KEY = "onmang.learn.v1";
  const GAPS = [1, 3, 7, 14, 30]; // số ngày tới lần ôn kế tiếp
  const DAY = 86400000;
  const LETTERS = "ABCDEFGH";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const CHAPTERS = window.LESSONS || [];
  const ALL = CHAPTERS.flatMap((c) => c.lessons);
  // ôn tập cuối chương: không tính vào số bài, không hẹn ngày, chỉ ghi vào trình tự đã học
  const REVIEWS = CHAPTERS.map((c) => c.review).filter(Boolean);
  const LIST = [...ALL, ...REVIEWS];
  const BANK = {};
  (window.CHAPTERS || []).forEach((c) => c.questions.forEach((q) => { BANK[q.id] = q; }));
  CHAPTERS.filter((c) => c.review).forEach(({ review: r, lessons }) => {
    const extra = r.extra || [], more = r.more || {}, twice = r.twice || [];
    extra.forEach((q) => { BANK[q.id] = q; });
    // không ghi sẵn pools: mỗi bài bốc 1 câu (bài trong twice thì 2) từ quiz của bài + more + extra
    r.pools = r.pools || lessons.flatMap((l) => {
      const own = l.quiz.map((q, i) => { if (typeof q === "string") return q; q.id = q.id || `L${l.id}-${i}`; BANK[q.id] = q; return q.id; });
      const ids = [...own, ...(more[l.id] || []), ...extra.filter((q) => q.from === l.id).map((q) => q.id)];
      return Array(twice.includes(l.id) ? 2 : 1).fill([l.id, ids]);
    });
  });
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  // bốc 1 câu ở mỗi dòng, không trùng nhau, rồi trộn thứ tự
  function draw(pools) {
    const used = new Set();
    return shuffle(pools.map(([from, ids]) => {
      const id = shuffle(ids.filter((x) => !used.has(x)))[0];
      used.add(id);
      return { from, id };
    }));
  }

  /* ---------- lưu tiến độ ---------- */
  let mem = {};
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return mem; } };
  const save = (v) => { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* chế độ riêng tư */ } };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (n) => { const d = new Date(today()); d.setDate(d.getDate() + n); return d.getTime(); };
  const daysLeft = (r) => Math.round((r.due - today()) / DAY);
  const isDue = (r) => r && r.due <= today();
  function schedule(id, clean) {
    const all = load(), r = all[id];
    // quên thì quay về mốc 1 ngày; ôn sớm hơn hẹn thì giữ nguyên lịch cũ
    if (r && clean && !isDue(r)) return r;
    const step = clean ? (r ? Math.min(r.step + 1, GAPS.length - 1) : 0) : 0;
    all[id] = { step, due: addDays(GAPS[step]) };
    save(all);
    return all[id];
  }
  const dueText = (r) => { const n = daysLeft(r); return n <= 0 ? "Ôn hôm nay" : n === 1 ? "Ôn lại ngày mai" : `Ôn lại sau ${n} ngày`; };

  const trail = window.Trail(KEY);
  trail.seed(ALL.filter((l) => load()[l.id]).map((l) => l.id));

  /* ---------- trang chính ---------- */
  function renderHome() {
    const st = load();
    const due = ALL.filter((l) => isDue(st[l.id]));
    const done = ALL.filter((l) => st[l.id]).length;
    $("#lnDone").textContent = `${done}/${ALL.length}`;
    const banner = $("#dueBox");
    banner.hidden = !due.length;
    if (due.length) $("#dueText").textContent = `${due.length} bài tới hẹn ôn: ${due.map((l) => l.title).join(", ")}`;
    const half = trail.half(LIST), pos = trail.read().pos;
    const nextUp = half || trail.after(ALL, st);
    trail.draw($("#lnTrail"), { list: LIST, half, next: nextUp, step: half && pos[half.id].at, go: (l) => start(l, isDue(st[l.id])) });
    const box = $("#lnList");
    // lần đầu mở sẵn chương đang học; về sau giữ nguyên chương người học đã mở
    const open = $$("details[open]", box).map((d) => +d.dataset.ch);
    const first = !box.children.length;
    box.innerHTML = "";
    CHAPTERS.forEach((c) => {
      const n = c.lessons.filter((l) => st[l.id]).length, again = c.lessons.filter((l) => isDue(st[l.id])).length;
      const count = ((window.CHAPTERS || []).find((x) => x.id === c.id) || { questions: [] }).questions.length;
      const sec = document.createElement("details");
      sec.className = "ln-ch";
      sec.dataset.ch = c.id;
      sec.open = first ? [...c.lessons, c.review].includes(nextUp || ALL[0]) : open.includes(c.id);
      sec.innerHTML = `<summary><span class="ln-no">${c.id}</span><span class="ln-name"><strong>${c.title}</strong><small>Đã học ${n}/${c.lessons.length} bài${again ? `, ${again} bài tới hẹn ôn` : ""}</small></span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
        <div class="ln-chin"><p class="ln-story">${c.story}</p><ol class="ln-path"></ol>
          <h3>Luyện trắc nghiệm chương ${c.id}</h3>
          <div class="ln-quiz"><a class="btn btn-soft" href="trac-nghiem.html#chuong-${c.id}">Theo bài giảng, 80 câu</a><a class="btn btn-soft" href="tai-lieu.html#chuong-${c.id}">Từ đề cũ, ${count} câu</a></div>
          ${c.review ? reviewBox(c) : ""}</div>`;
      if (c.review) {
        $("[data-rv=test]", sec).addEventListener("click", () => start(c.review));
        $("[data-rv=sheet]", sec).addEventListener("click", () => openSheet(c.review));
      }
      c.lessons.forEach((l, i) => {
        const r = st[l.id];
        const li = document.createElement("li");
        li.innerHTML = `<button type="button" class="ln-item ${r ? "is-done" : ""} ${isDue(r) ? "is-due" : ""} ${l === nextUp ? "is-next" : ""}">
          <span class="ln-no">${r ? "✓" : i + 1}</span><span class="ln-name"><strong>${l.title}</strong><small>${pos[l.id] ? "Đang học dở" : r ? dueText(r) : l === nextUp ? "Học bài này tiếp" : "Khoảng 5 phút"}</small></span></button>`;
        $("button", li).addEventListener("click", () => start(l, isDue(r)));
        $(".ln-path", sec).appendChild(li);
      });
      box.appendChild(sec);
    });
  }

  function reviewBox(c) {
    const v = trail.read(), last = v.seq.filter((x) => x.id === c.review.id).pop(), p = v.pos[c.review.id];
    return `<section class="ln-rv"><h3>${c.review.title}</h3>
      <p>Nhớ lại cả ${c.lessons.length} bài: ${c.review.recall.length} câu tự gõ và ${c.review.pools.length} câu trắc nghiệm, mỗi lượt bốc câu khác nhau. Làm xong sẽ biết bài nào cần xem lại.</p>
      <div class="ln-quiz"><button type="button" class="btn btn-primary" data-rv="test">${p ? "Làm tiếp" : last ? "Kiểm tra lại" : "Tự kiểm tra"}</button><button type="button" class="btn btn-soft" data-rv="sheet">Xem bảng tóm tắt</button></div>
      ${p ? `<small>Đang dở: ${p.at}</small>` : last ? `<small>Lần gần nhất: ${last.note}. ${trail.when(last.t)}</small>` : ""}</section>`;
  }

  /* ---------- chạy một bài ---------- */
  let P = null; // { lesson, steps, i, missed, right, asked }
  function start(lesson, reviewOnly, fresh) {
    const recall = lesson.recall.map((c) => ({ k: "recall", c }));
    const old = !fresh && trail.read().pos[lesson.id];
    // ôn tập chương: bốc câu cho lượt mới, đang dở thì dùng lại đúng các câu đã bốc
    const picks = lesson.review ? (old && old.picks) || draw(lesson.pools) : null;
    const quiz = picks ? picks.filter((x) => BANK[x.id]).map((x) => ({ k: "quiz", q: BANK[x.id], from: x.from }))
      : lesson.quiz.map((q) => (typeof q === "string" ? BANK[q] : q)).filter(Boolean).map((q) => ({ k: "quiz", q }));
    const steps = reviewOnly || lesson.review ? [...recall, ...quiz]
      : [{ k: "guess" }, ...lesson.ideas.map((d) => ({ k: "idea", d })), { k: "hook" }, ...recall, ...quiz];
    steps.push({ k: "end" });
    steps.forEach((s, n) => { s.n = n; });
    P = { lesson, steps, i: 0, missed: new Set(), right: 0, asked: quiz.length, review: !!reviewOnly, size: steps.length, picks, weak: new Set() };
    // học dở thì dựng lại đúng chỗ, gồm cả các thẻ đang chờ hỏi lại
    if (old && old.size === P.size && old.review === P.review && old.i < old.q.length) {
      P.steps = old.q.map((n) => steps[n]);
      P.i = old.i;
      P.right = old.right;
      lesson.recall.filter((c) => old.miss.includes(c.q)).forEach((c) => P.missed.add(c));
      (old.weak || []).forEach((id) => P.weak.add(id));
      P.resumed = true;
    }
    open(lesson.title, lesson.review ? "Tự kiểm tra" : (reviewOnly ? "Ôn lại · " : "") + "Bài " + lesson.id);
  }
  function openSheet(rv) {
    P = { lesson: rv, steps: [{ k: "sheet" }], i: 0 };
    open(rv.title, "Bảng tóm tắt");
  }
  function open(title, eyebrow) {
    $("#lnHome").hidden = true;
    $("#lnPlay").hidden = false;
    document.body.classList.add("is-quiz");
    $("#plTitle").textContent = title;
    $("#plEyebrow").textContent = eyebrow;
    show();
  }
  function quit() {
    P = null;
    $("#lnPlay").hidden = true;
    $("#lnHome").hidden = false;
    document.body.classList.remove("is-quiz");
    renderHome();
    window.scrollTo(0, 0);
  }
  const NAMES = { guess: "Đoán thử", idea: "Câu chuyện", hook: "Móc nhớ", recall: "Che lại, tự nhớ", quiz: "Làm thử", end: "Xong bài", sheet: "Tóm tắt" };

  function show() {
    const s = P.steps[P.i], card = $("#plCard");
    $("#plBar").style.transform = `scaleX(${P.i / (P.steps.length - 1 || 1)})`;
    $("#plStep").textContent = NAMES[s.k] + (P.lesson.review && P.steps.length > 1 && s.k !== "end" ? ` ${P.i + 1}/${P.steps.length - 1}` : "");
    $("#plPrev").hidden = P.i === 0 || s.k === "end" || !["guess", "idea", "hook"].includes(P.steps[P.i - 1].k);
    card.innerHTML = "";
    card.className = "ln-card k-" + s.k;
    next(true, "Tiếp");
    ({ guess, idea, hook, recall, quiz, end: P.lesson.review ? endReview : end, sheet })[s.k](card, s);
    if (P.resumed) {
      P.resumed = false;
      card.insertAdjacentHTML("afterbegin", `<p class="tr-back">Tiếp từ chỗ bạn dừng lần trước. <button type="button">Học lại từ đầu</button></p>`);
      $(".tr-back button", card).addEventListener("click", () => start(P.lesson, P.review, true));
    }
    if (s.k !== "end" && s.k !== "sheet") {
      if (P.i) trail.keep(P.lesson.id, { q: P.steps.map((x) => x.n), i: P.i, right: P.right, miss: [...P.missed].map((c) => c.q), review: P.review, size: P.size, picks: P.picks || undefined, weak: [...P.weak], at: `Bước ${NAMES[s.k]}, ${P.i + 1}/${P.steps.length - 1}` });
      else trail.drop(P.lesson.id);
    }
    if (calm.matches) $$("svg.fig", card).forEach((f) => { f.setCurrentTime(1); f.pauseAnimations(); });
    window.scrollTo(0, 0);
    card.focus({ preventScroll: true });
  }
  function next(on, label) {
    const b = $("#plNext");
    b.hidden = !on;
    if (label) b.textContent = label;
  }
  function go(d) {
    if (!P) return;
    if (P.steps[P.i].k === "end") return quit();
    if (P.steps[P.i].k === "sheet") return start(P.lesson);
    P.i = Math.max(0, Math.min(P.steps.length - 1, P.i + d));
    show();
  }

  function options(box, list) {
    list.forEach((t, k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.innerHTML = `<span class="opt-key">${LETTERS[k]}</span><span class="opt-text"></span>`;
      $(".opt-text", b).textContent = t;
      box.appendChild(b);
    });
    return $$(".opt", box);
  }
  function feedback(card, ok, title, body) {
    const d = document.createElement("div");
    d.className = "feedback " + (ok ? "ok" : "bad");
    d.setAttribute("role", "status");
    d.innerHTML = `<p class="feedback-title">${title}</p>${body ? `<p>${body}</p>` : ""}`;
    card.appendChild(d);
    d.scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  }

  function guess(card) {
    const g = P.lesson.guess;
    card.innerHTML = `<p class="ln-tip">Chưa học cũng cứ đoán. Đoán sai rồi mới biết đáp án thì nhớ lâu hơn.</p><h2 class="qtext">${g.q}</h2><div class="opts"></div>`;
    next(false);
    const bs = options($(".opts", card), g.o);
    bs.forEach((b, k) => b.addEventListener("click", () => {
      bs.forEach((x, j) => { x.disabled = true; x.classList.add(j === g.a ? "is-correct" : j === k ? "is-wrong" : "is-dim"); });
      feedback(card, k === g.a, k === g.a ? "Đoán trúng rồi!" : "Sai cũng tốt, giờ sẽ nhớ hơn", g.e);
      next(true, "Nghe câu chuyện");
    }));
  }
  function idea(card, s) {
    card.innerHTML = `<h2 class="ln-h">${s.d.t}</h2>${s.d.fig ? `<div class="ln-fig">${s.d.fig}</div>` : ""}<p class="ln-text">${s.d.h}</p>`;
  }
  function hook(card) {
    const h = P.lesson.hook;
    card.innerHTML = `<p class="ln-tip">Nếu chỉ nhớ một thứ của bài này, hãy nhớ câu này.</p><p class="ln-big">${h.big}</p><p class="ln-text">${h.h}</p>`;
    next(true, "Che lại, thử nhớ");
  }
  /* ---------- chấm câu tự gõ: dò ý theo từ khóa, bỏ dấu và viết hoa ---------- */
  const plain = (s) => " " + s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d")
    .replace(/[^a-z0-9.]+/g, " ").replace(/\.(?!\d)/g, " ").replace(/\s+/g, " ").trim() + " ";
  const at = (text, word, from = 0) => text.indexOf(plain(word), from);
  // vị trí sớm nhất của một từ khóa (các cách nói đồng nghĩa ngăn bằng |)
  function pos(text, key, from) {
    const p = key.split("|").map((w) => at(text, w, from)).filter((x) => x >= 0);
    return p.length ? Math.min(...p) : -1;
  }
  // cắt câu trả lời thành từng phần theo chủ đề, ví dụ "phần cứng" và "phần mềm"
  function split(text, sub) {
    const marks = [];
    sub.forEach((names, i) => names.forEach((w) => {
      for (let p = at(text, w); p >= 0; p = at(text, w, p + 1)) marks.push({ p, i, end: p + plain(w).length - 1 });
    }));
    marks.sort((x, y) => x.p - y.p || y.end - x.end);
    const use = marks.filter((m, j) => !marks.slice(0, j).some((o) => o.end > m.p + 1 && o.p <= m.p));
    if (!sub.every((_, i) => use.some((m) => m.i === i))) return null; // không ghi rõ đủ các phần: chấm cả câu
    const parts = sub.map(() => " ");
    // nói ngược "khác loại thì thẳng, cùng loại thì chéo": chủ đề đứng cuối nên lấy phần chữ phía trước
    const tail = use[0].p > 0 && use[use.length - 1].end >= text.length - 1;
    use.forEach((m, j) => {
      // chữ đứng trước chủ đề đầu tiên cũng thuộc về nó
      const from = tail ? (j ? use[j - 1].end : 0) : j ? m.p : 0;
      const to = tail ? m.end + 1 : j + 1 < use.length ? use[j + 1].p + 1 : text.length;
      parts[m.i] += text.slice(from, to);
    });
    return parts.map((t) => t.replace(/ +/g, " "));
  }
  function mark(c, raw) {
    const text = plain(raw), parts = c.sub ? split(text, c.sub) : null;
    return c.ck.map((g, gi) => {
      const hit = (t) => g.k.filter((k) => pos(t, k) >= 0).length;
      const own = parts && g.s != null ? parts[g.s] : text;
      const n = hit(own);
      if (n < g.need) {
        const other = parts && g.s != null && !n && parts.some((t, i) => i !== g.s && hit(t) >= g.need);
        return { ok: false, n: g.n, why: other ? "hình như đặt nhầm chỗ" : n ? `mới có ${n}/${g.need}` : "chưa thấy" };
      }
      if (c.order && gi === 0) {
        let from = 0;
        for (const k of g.k) { const p = pos(text, k, from); if (p < 0) return { ok: false, n: g.n, why: "đủ rồi nhưng sai thứ tự" }; from = p + 1; }
      }
      return { ok: true, n: g.n };
    });
  }

  function recall(card, s) {
    const c = s.c;
    card.innerHTML = `<p class="ln-tip">Gõ những gì bạn nhớ rồi bấm Kiểm tra. Gõ tắt, không dấu đều được.</p>
      <h2 class="qtext">${c.q}</h2>
      <textarea class="ln-note" rows="3" spellcheck="false" aria-label="Câu trả lời của bạn" placeholder="Câu trả lời của bạn"></textarea>
      <div class="ln-marks" role="status"></div>
      <div class="ln-try"><button type="button" class="btn btn-ghost" id="flip">Xem đáp án</button><button type="button" class="btn btn-primary" id="chk" disabled>Kiểm tra</button></div>
      <div class="ln-ans" hidden><p>${c.a}</p><div class="ln-rate">
        <button type="button" class="btn" data-ok="0">Chưa nhớ, hỏi lại</button><button type="button" class="btn" data-ok="1">Nhớ rồi</button></div>
        <p class="ln-tip ln-own"></p></div>`;
    next(false);
    const note = $(".ln-note", card), chk = $("#chk", card), box = $(".ln-marks", card);
    let passed = false, tried = false;
    note.addEventListener("input", () => { chk.disabled = !note.value.trim(); });
    note.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !chk.disabled) chk.click(); });
    const reveal = () => {
      $(".ln-try", card).hidden = true;
      note.readOnly = true;
      $(".ln-ans", card).hidden = false;
      $$("[data-ok]", card).forEach((b) => b.classList.add((b.dataset.ok === "1") === passed ? "btn-primary" : "btn-ghost"));
      $(".ln-own", card).textContent = passed || tried ? "Máy chỉ dò ý chính nên có thể sót. So lại với đáp án, thấy khác thì tự chọn nút kia." : "";
      $(".ln-ans", card).scrollIntoView({ block: "nearest" });
    };
    chk.addEventListener("click", () => {
      const res = mark(c, note.value);
      passed = res.every((r) => r.ok);
      tried = true;
      box.innerHTML = `<p class="ln-verdict ${passed ? "ok" : "bad"}">${passed ? "Đủ ý rồi!" : `Có ${res.filter((r) => r.ok).length}/${res.length} ý. Nghĩ thêm chút nữa nhé.`}</p>
        <ul>${res.map((r) => `<li class="${r.ok ? "ok" : "bad"}"><b>${r.ok ? "✓" : "✗"}</b><span>${r.n}${r.ok ? "" : ": " + r.why}</span></li>`).join("")}</ul>`;
      chk.textContent = "Kiểm tra lại";
      if (passed) reveal(); else note.focus();
    });
    $("#flip", card).addEventListener("click", reveal);
    $$("[data-ok]", card).forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.ok === "0") {
        P.missed.add(c);
        // hỏi lại thẻ này sau các thẻ còn lại, trước phần trắc nghiệm
        let i = P.i + 1;
        while (P.steps[i].k === "recall") i++;
        P.steps.splice(i, 0, s);
      }
      go(1);
    }));
  }
  function quiz(card, s) {
    const q = s.q, multi = !q.s;
    const order = q.o.map((_, i) => i);
    if (!q.f) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    card.innerHTML = `${multi ? '<p class="ln-tip">Câu này có thể có nhiều đáp án đúng. Chọn hết rồi bấm Kiểm tra.</p>' : ""}<div class="qtext">${q.q}</div><div class="opts"></div>`;
    const bs = options($(".opts", card), order.map((i) => q.o[i]));
    const picked = new Set();
    next(false);
    const grade = () => {
      const ok = picked.size === q.m.length && [...picked].every((k) => q.m.includes(order[k]));
      if (ok) P.right++; else if (s.from) P.weak.add(s.from);
      bs.forEach((b, k) => {
        b.disabled = true;
        b.classList.remove("is-selected");
        b.classList.add(q.m.includes(order[k]) ? "is-correct" : picked.has(k) ? "is-wrong" : "is-dim");
      });
      const letters = order.map((i, k) => (q.m.includes(i) ? LETTERS[k] : "")).filter(Boolean).join(", ");
      feedback(card, ok, ok ? "Chính xác!" : "Chưa đúng, đáp án là " + letters, q.e || "");
      next(true, "Tiếp");
    };
    let check = null;
    if (multi) {
      check = document.createElement("button");
      check.type = "button";
      check.className = "btn btn-soft btn-block ln-check";
      check.textContent = "Kiểm tra";
      check.disabled = true;
      check.addEventListener("click", () => { check.remove(); grade(); });
      card.appendChild(check);
    }
    bs.forEach((b, k) => b.addEventListener("click", () => {
      if (!multi) { picked.add(k); grade(); return; }
      if (picked.has(k)) picked.delete(k); else picked.add(k);
      b.classList.toggle("is-selected", picked.has(k));
      b.setAttribute("aria-pressed", String(picked.has(k)));
      check.disabled = !picked.size;
    }));
  }
  function end(card) {
    const r = schedule(P.lesson.id, P.missed.size === 0);
    const miss = [...P.missed];
    trail.log(P.lesson.id, { note: `${P.review ? "Ôn lại, đúng" : "Đúng"} ${P.right}/${P.asked} câu` });
    card.innerHTML = `<p class="ln-big">${P.lesson.hook.big}</p>
      <p class="ln-text">Trắc nghiệm đúng <b>${P.right}/${P.asked}</b> câu. ${miss.length ? `Có <b>${miss.length}</b> ý chưa nhớ ngay lần đầu:` : "Bạn tự nhớ được hết các ý."}</p>
      ${miss.length ? `<ul class="ln-miss">${miss.map((c) => `<li>${c.q}</li>`).join("")}</ul>` : ""}
      <p class="ln-when">${dueText(r)}</p>`;
    next(true, "Về danh sách bài");
  }

  function endReview(card) {
    const miss = [...P.missed], weak = new Set([...P.weak, ...miss.flatMap((c) => c.from)]);
    const list = ALL.filter((l) => weak.has(l.id)), st = load(), n = P.lesson.recall.length;
    trail.log(P.lesson.id, { note: `Tự nhớ ${n - miss.length}/${n}, trắc nghiệm ${P.right}/${P.asked}` });
    card.innerHTML = `<p class="ln-big">${list.length ? `Còn ${list.length} bài nên xem lại` : "Bạn nắm được cả chương rồi!"}</p>
      <p class="ln-text">Tự nhớ được ngay <b>${n - miss.length}/${n}</b> câu, trắc nghiệm đúng <b>${P.right}/${P.asked}</b> câu.</p>
      <div class="ln-weak">${list.map((l) => `<button type="button" class="ln-item" data-id="${l.id}"><span class="ln-no">${l.id.split(".")[1]}</span><span class="ln-name"><strong>${l.title}</strong><small>${st[l.id] ? "Ôn lại bài này" : "Bài này bạn chưa học"}</small></span></button>`).join("")}</div>`;
    $$("[data-id]", card).forEach((b) => b.addEventListener("click", () => start(ALL.find((l) => l.id === b.dataset.id), !!st[b.dataset.id])));
    next(true, "Về danh sách bài");
  }
  function sheet(card) {
    card.innerHTML = `<div class="sh-top"><p>Che đáp án, tự trả lời trong đầu rồi bấm vào từng dòng để xem.</p><button type="button" class="btn btn-soft" aria-pressed="false">Che đáp án</button></div>
      ${P.lesson.sheet.map((b) => { const l = ALL.find((x) => x.id === b.from); return `<section class="sh"><h2>${l.id} ${l.title}</h2><p class="sh-hook">${l.hook.big}</p>${b.rows.map(([q, a]) => `<details open><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>`; }).join("")}`;
    const b = $(".sh-top button", card);
    b.addEventListener("click", () => {
      const hide = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(hide));
      b.textContent = hide ? "Hiện tất cả" : "Che đáp án";
      $$("details", card).forEach((d) => { d.open = !hide; });
      card.classList.toggle("is-cover", hide);
    });
    next(true, "Tự kiểm tra");
  }

  $("#plNext").addEventListener("click", () => go(1));
  $("#plPrev").addEventListener("click", () => go(-1));
  $("#plQuit").addEventListener("click", quit);
  $("#dueBtn").addEventListener("click", () => { const st = load(); const l = ALL.find((x) => isDue(st[x.id])); if (l) start(l, true); });
  renderHome();
})();
