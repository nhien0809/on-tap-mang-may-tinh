/* Trang học C++: đoán → chuyện + chạy từng dòng → móc nhớ → che lại → điền code → làm thử.
   Dữ liệu: window.KTLT (cpp/data/). Trong chữ, «...» là đoạn code. */
(function () {
  "use strict";
  const KEY = "onktlt.v1", DAY = 86400000, LETTERS = "ABCDEF";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const DAYS = window.KTLT || [];
  const ALL = DAYS.flatMap((d) => d.lessons);
  const LABS = DAYS.flatMap((d) => d.labs);
  const EVERY = DAYS.flatMap((d) => [...d.lessons, ...d.labs]);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const T = (s) => s.replace(/«([^»]*)»/g, (_, c) => `<code>${esc(c)}</code>`);
  const TX = (s) => esc(s).replace(/«([^»]*)»/g, "<code>$1</code>");

  /* ---------- tiến độ ---------- */
  let mem = {};
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return mem; } };
  const save = (v) => { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* chế độ riêng tư */ } };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const isDue = (r) => !!r && r.due && r.due <= today();
  function mark(id, clean, lab) {
    const all = load(), r = all[id];
    if (lab) { all[id] = { step: 1 }; save(all); return all[id]; }
    if (r && clean && !isDue(r)) return r;
    const step = clean && r ? r.step + 1 : 0, d = new Date(today());
    d.setDate(d.getDate() + (step ? 2 : 1));
    all[id] = { step, due: d.getTime() };
    save(all);
    return all[id];
  }
  const dueText = (r) => { const n = Math.round((r.due - today()) / DAY); return n <= 0 ? "Ôn lại hôm nay" : n === 1 ? "Ôn lại ngày mai" : `Ôn lại sau ${n} ngày`; };

  const trail = window.Trail(KEY);
  trail.seed(EVERY.filter((l) => load()[l.id]).map((l) => l.id));

  /* ---------- code ---------- */
  const RE = /(\/\/.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(class|public|private|protected|friend|virtual|operator|this|return|if|else|for|while|using|namespace|int|double|float|bool|void|char|string|const|true|false|istream|ostream)\b|\b(\d+(?:\.\d+)?)\b/g;
  const paint = (s) => {
    let out = "", at = 0;
    s.replace(RE, (m, cm, st, kw, nu, i) => { out += esc(s.slice(at, i)) + `<span class="${cm ? "cm" : st ? "st" : kw ? "kw" : "nu"}">${esc(m)}</span>`; at = i + m.length; return m; });
    return out + esc(s.slice(at));
  };
  const codeBox = (src) => `<div class="k-code" tabindex="0" role="group" aria-label="Đoạn code"><div>${src.trim().split("\n").map((l, i) => `<span class="ln" data-n="${i + 1}">${paint(l) || " "}</span>`).join("")}</div></div>`;
  const outBox = (o, label = "Màn hình") => `<div class="k-out"><span>${label}</span><pre>${esc(o)}</pre></div>`;

  // trạng thái bộ nhớ viết gọn: "p1 x=1 y=2; p2 x=4" (dấu ~ là khoảng trắng)
  const parse = (m) => m.split(";").map((s) => s.trim()).filter(Boolean).map((s) => { const [n, ...kv] = s.split(" "); return [n.replace(/~/g, " "), kv.map((x) => { const i = x.indexOf("="); return [x.slice(0, i), x.slice(i + 1).replace(/~/g, " ")]; })]; });
  function memBox(m, old) {
    const was = {};
    parse(old || "").forEach(([n, kv]) => kv.forEach(([k, v]) => { was[n + k] = v; }));
    return parse(m).map(([n, kv]) => `<div class="k-obj"><b>${esc(n)}</b>${kv.length ? `<div>${kv.map(([k, v]) => `<span class="${was[n + k] !== v ? "new" : ""}"><i>${esc(k)}</i> ${esc(v)}</span>`).join("")}</div>` : ""}</div>`).join("");
  }
  function trace(box, t) {
    const lines = t.code.trim().split("\n");
    box.className = "k-trace";
    box.innerHTML = `<div class="k-ctl"><button type="button" class="btn btn-primary" data-d="1">Chạy dòng tiếp</button><button type="button" class="btn btn-ghost" data-d="-1">Lùi</button><span></span></div>
      <p class="k-say" role="status"></p><div class="k-mem"></div>${codeBox(t.code)}${outBox("")}`;
    let i = 0;
    const draw = (move) => {
      const [at, m, o, say] = t.steps[i];
      const n = lines.findIndex((l) => l.includes(at));
      $$(".ln", box).forEach((l, k) => l.classList.toggle("on", k === n));
      $(".k-say", box).innerHTML = T(say);
      $(".k-mem", box).innerHTML = memBox(m, i ? t.steps[i - 1][1] : "");
      $(".k-out pre", box).textContent = o;
      $(".k-ctl span", box).textContent = `${i + 1}/${t.steps.length}`;
      $("[data-d='1']", box).disabled = i === t.steps.length - 1;
      $("[data-d='-1']", box).disabled = i === 0;
      if (move) { const c = $(".k-code", box), l = $(".ln.on", box); if (l) c.scrollLeft = 0; }
    };
    $$("[data-d]", box).forEach((b) => b.addEventListener("click", () => { i = Math.max(0, Math.min(t.steps.length - 1, i + +b.dataset.d)); draw(true); }));
    draw();
  }

  /* ---------- trang chính ---------- */
  function renderHome() {
    const st = load(), pos = trail.read().pos, half = trail.half(EVERY), nextUp = half || trail.after(EVERY, st), due = ALL.filter((l) => isDue(st[l.id]));
    const done = EVERY.filter((l) => st[l.id]).length;
    $("#kDone").textContent = `${done}/${EVERY.length} mục đã xong`;
    $("#kBar").style.transform = `scaleX(${done / EVERY.length})`;
    $("#goNext").textContent = !done && !half ? "Bắt đầu ngày 1" : half ? `Đang dở: ${half.title}` : nextUp ? `Học tiếp: ${nextUp.title}` : "Làm đề tổng hợp";
    $("#goNext").onclick = () => (nextUp ? open(nextUp, isDue(st[nextUp.id])) : exam());
    trail.draw($("#kTrail"), { list: EVERY });
    const labUp = trail.half(LABS) || trail.after(LABS, st);
    $("#goLab").textContent = `Thực hành gõ code (${LABS.filter((l) => st[l.id]).length}/${LABS.length})`;
    $("#goLab").onclick = () => open(labUp || LABS[0]);
    $("#kDue").hidden = !due.length;
    $("#kDueText").textContent = `${due.length} bài tới hẹn ôn. Ôn trước rồi hãy học bài mới.`;
    $("#kDueBtn").onclick = () => open(due[0], true);
    const row = (l, i, lab) => { const r = st[l.id]; return `<li><button type="button" class="k-item ${r ? "is-done" : ""} ${isDue(r) ? "is-due" : ""} ${l === nextUp ? "is-next" : ""}" data-id="${l.id}"><span class="k-no">${r ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${pos[l.id] ? (lab ? "Đang viết dở" : "Đang học dở") : r ? (lab ? "Đã làm" : dueText(r)) : esc(l.sub)}</small></span></button></li>`; };
    $("#kList").innerHTML = DAYS.map((d) => `<section class="k-day"><h2>Ngày ${d.id}: ${esc(d.title)}</h2><p>${T(d.story)}</p>
      <ol class="k-list">${d.lessons.map((l, i) => row(l, i)).join("")}</ol>
      <h3>Thực hành ngày ${d.id}: gõ code, chạy và chấm ngay tại đây</h3><ol class="k-list">${d.labs.map((l, i) => row(l, i, true)).join("")}</ol></section>`).join("");
    $$("[data-id]").forEach((b) => b.addEventListener("click", () => { const l = EVERY.find((x) => x.id === b.dataset.id); open(l, isDue(st[l.id])); }));
    $("#kSum").innerHTML = DAYS.map((d) => `<dl>${d.lessons.map((l) => `<dt>${esc(l.title)}</dt><dd>${T(l.hook.big)}</dd>`).join("")}</dl>`).join("");
  }

  /* ---------- chạy một bài ---------- */
  let P = null;
  const NAMES = { guess: "Đoán thử", idea: "Hiểu", hook: "Móc nhớ", recall: "Tự nhớ", fill: "Điền code", quiz: "Làm thử", lab: "Thực hành", end: "Xong" };
  function run(o, steps) {
    steps = [...steps, { k: "end" }];
    steps.forEach((s, n) => { s.n = n; });
    P = { ...o, steps, i: 0, missed: new Set(), right: 0, asked: steps.filter((s) => s.k === "quiz").length, size: steps.length };
    // học dở thì dựng lại đúng chỗ, gồm cả các thẻ đang chờ hỏi lại
    const old = o.lesson && !o.fresh && trail.read().pos[o.lesson.id];
    if (old && old.size === P.size && old.review === o.review && old.i < old.q.length) {
      Object.assign(P, { steps: old.q.map((n) => steps[n]), i: old.i, right: old.right, missed: new Set(old.miss), resumed: true });
    }
    $("#kHome").hidden = true; $("#kPlay").hidden = false;
    document.body.classList.add("is-quiz");
    $("#kTitle").textContent = o.title;
    show();
  }
  function open(l, review, fresh) {
    if (l.code) return run({ title: l.title, lab: l }, [{ k: "lab", l }]);
    const tail = [...l.recall.map((c) => ({ k: "recall", c })), ...(l.fill ? [{ k: "fill", f: l.fill }] : []), ...l.quiz.map((q) => ({ k: "quiz", q }))];
    run({ title: l.title, lesson: l, review: !!review, fresh }, review ? tail : [{ k: "guess", g: l.guess }, ...l.ideas.map((d) => ({ k: "idea", d })), { k: "hook", h: l.hook }, ...tail]);
  }
  const mix = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function exam() { run({ title: "Đề tổng hợp", exam: true }, mix(ALL.flatMap((l) => l.quiz.map((q) => ({ k: "quiz", q, from: l })))).slice(0, 20)); }
  function quit() {
    P = null;
    $("#kPlay").hidden = true; $("#kHome").hidden = false;
    document.body.classList.remove("is-quiz");
    renderHome(); window.scrollTo(0, 0);
  }
  function next(on, label) { const b = $("#kNext"); b.hidden = !on; if (label) b.textContent = label; }
  function show() {
    const s = P.steps[P.i], card = $("#kCard");
    $("#kPBar").style.transform = `scaleX(${P.i / (P.steps.length - 1)})`;
    $("#kStep").textContent = P.exam && s.k === "quiz" ? `Câu ${P.i + 1}/${P.asked}` : NAMES[s.k];
    $("#kPrev").hidden = P.i === 0 || !["idea", "hook"].includes(s.k);
    card.innerHTML = "";
    next(true, "Tiếp");
    ({ guess, idea, hook, recall, fill, quiz, lab, end })[s.k](card, s);
    if (P.resumed) {
      P.resumed = false;
      card.insertAdjacentHTML("afterbegin", `<p class="tr-back">Tiếp từ chỗ bạn dừng lần trước. <button type="button">Học lại từ đầu</button></p>`);
      $(".tr-back button", card).addEventListener("click", () => open(P.lesson, P.review, true));
    }
    if (P.lesson && s.k !== "end") {
      if (P.i) trail.keep(P.lesson.id, { q: P.steps.map((x) => x.n), i: P.i, right: P.right, miss: [...P.missed], review: P.review, size: P.size });
      else trail.drop(P.lesson.id);
    }
    window.scrollTo(0, 0);
    card.focus({ preventScroll: true });
  }
  function go(d) {
    if (!P) return;
    if (P.steps[P.i].k === "end") return quit();
    P.i = Math.max(0, Math.min(P.steps.length - 1, P.i + d));
    show();
  }
  function options(box, list) {
    box.innerHTML = list.map((t, k) => `<button type="button" class="opt"><span class="opt-key">${LETTERS[k]}</span><span class="opt-text">${TX(t).replace(/\n/g, "<br>")}</span></button>`).join("");
    return $$(".opt", box);
  }
  function feedback(card, ok, title, body) {
    const d = document.createElement("div");
    d.className = "feedback " + (ok ? "ok" : "bad");
    d.setAttribute("role", "status");
    d.innerHTML = `<p class="feedback-title">${title}</p><p>${T(body || "")}</p>`;
    card.appendChild(d);
    d.scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  }
  function ask(card, q, done) {
    const order = mix(q.o.map((_, i) => i));
    const bs = options($(".opts", card), order.map((i) => q.o[i]));
    next(false);
    bs.forEach((b, k) => b.addEventListener("click", () => {
      bs.forEach((x, j) => { x.disabled = true; x.classList.add(order[j] === q.a ? "is-correct" : j === k ? "is-wrong" : "is-dim"); });
      done(order[k] === q.a);
    }));
  }
  function guess(card, s) {
    card.innerHTML = `<p class="k-tip">Chưa học cũng cứ đoán. Đoán sai rồi mới biết đáp án thì nhớ lâu hơn.</p><h2 class="qtext">${T(s.g.q)}</h2>${s.g.code ? codeBox(s.g.code) : ""}<div class="opts"></div>`;
    ask(card, s.g, (ok) => { feedback(card, ok, ok ? "Đoán trúng rồi!" : "Sai cũng tốt, giờ sẽ nhớ hơn", s.g.e); next(true, "Tìm hiểu vì sao"); });
  }
  function idea(card, s) {
    const d = s.d;
    card.innerHTML = `<h2 class="k-h">${T(d.t)}</h2><p class="k-text">${T(d.h)}</p>${d.html ? T(d.html) : ""}${d.code && !d.steps ? codeBox(d.code) : ""}${d.out && !d.steps ? outBox(d.out) : ""}<div data-trace></div>${d.after ? `<p class="k-text">${T(d.after)}</p>` : ""}${d.note ? `<p class="k-note"><b>Lưu ý về slide:</b> ${T(d.note)}</p>` : ""}`;
    const box = $("[data-trace]", card);
    if (d.steps) trace(box, d); else box.remove();
  }
  function hook(card, s) {
    card.innerHTML = `<p class="k-tip">Nếu chỉ nhớ một thứ của bài này, hãy nhớ câu này.</p><p class="k-big">${T(s.h.big)}</p><p class="k-text">${T(s.h.h)}</p>`;
    next(true, "Che lại, thử nhớ");
  }
  function recall(card, s) {
    card.innerHTML = `<p class="k-tip">Nói to thành lời hoặc gõ ra rồi mới lật.</p><h2 class="qtext">${T(s.c.q)}</h2>
      <textarea class="k-ta" id="kAns" rows="3" aria-label="Câu trả lời của bạn" placeholder="Gõ những gì bạn nhớ (không bắt buộc)"></textarea>
      <button type="button" class="btn btn-primary btn-block" id="kFlip">Lật đáp án</button>
      <div class="k-ans" hidden><p>${T(s.c.a)}</p><div class="k-two"><button type="button" class="btn btn-ghost" data-ok="0">Chưa nhớ</button><button type="button" class="btn btn-soft" data-ok="1">Nhớ rồi</button></div></div>`;
    next(false);
    $("#kFlip").addEventListener("click", (e) => { e.target.hidden = true; $(".k-ans", card).hidden = false; $(".k-ans", card).scrollIntoView({ block: "nearest" }); });
    $$("[data-ok]", card).forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.ok === "0") {
        P.missed.add(s.c.q);
        let at = P.i + 1;
        while (P.steps[at].k === "recall") at++;
        P.steps.splice(at, 0, s);
      }
      go(1);
    }));
  }
  // so đáp án điền: bỏ khoảng trắng thừa, giữ phân biệt hoa thường như C++
  const norm = (s) => s.trim().replace(/\s+/g, " ").replace(/\s*([^\w\s])\s*/g, "$1");
  function fill(card, s) {
    const f = s.f;
    card.innerHTML = `<h2 class="qtext">${T(f.q)}</h2>${codeBox(f.code)}<button type="button" class="btn btn-primary btn-block" id="kCheck">Kiểm tra</button>`;
    let n = 0;
    $$(".ln", card).forEach((l) => { l.innerHTML = l.innerHTML.replace(/§/g, () => { const w = Math.max(...f.ans[n].map((a) => a.length)) + 3; return `<input id="kf${n}" size="${w}" style="width:${w + 1}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Chỗ trống ${++n}">`; }); });
    next(false);
    const ins = $$("input", card), check = $("#kCheck");
    let tries = 0;
    const grade = () => {
      if (check.hidden) return;
      const oks = ins.map((el, i) => f.ans[i].some((a) => norm(a) === norm(el.value)));
      ins.forEach((el, i) => { el.className = oks[i] ? "ok" : "bad"; });
      const all = oks.every(Boolean);
      tries++;
      $$(".feedback", card).forEach((x) => x.remove());
      if (!all && tries < 2) return feedback(card, false, "Chỗ viền đỏ chưa đúng", "Thử lại một lần nữa rồi mình đưa đáp án.");
      check.hidden = true;
      ins.forEach((el) => { el.readOnly = true; });
      if (!all) P.missed.add(f.q);
      feedback(card, all, all ? "Chính xác!" : "Đáp án: " + f.ans.map((a) => `<code>${esc(a[0])}</code>`).join(" , "), f.e);
      next(true, "Tiếp");
    };
    check.addEventListener("click", grade);
    ins.forEach((el) => el.addEventListener("keydown", (e) => { if (e.key === "Enter") grade(); }));
  }
  function quiz(card, s) {
    const q = s.q;
    card.innerHTML = `<h2 class="qtext">${T(q.q)}</h2>${q.code ? codeBox(q.code) : ""}<div class="opts"></div>`;
    ask(card, q, (ok) => {
      if (ok) P.right++; else if (s.from) P.missed.add(s.from.title);
      feedback(card, ok, ok ? "Chính xác!" : "Chưa đúng", q.e);
      next(true, "Tiếp");
    });
  }
  /* ---------- thực hành: gõ, chạy, chấm ngay trên web ---------- */
  const CODE_KEY = "onktlt.code.v1";
  const drafts = () => { try { return JSON.parse(localStorage.getItem(CODE_KEY)) || {}; } catch (e) { return {}; } };
  const keep = (id, v) => { const all = drafts(); if (v == null) delete all[id]; else all[id] = v; try { localStorage.setItem(CODE_KEY, JSON.stringify(all)); } catch (e) { /* chế độ riêng tư */ } };
  const MAIN = /\bint\s+main\s*\([^)]*\)[\s\S]*$/;
  const flat = (t) => t.toLowerCase().replace(/\s+/g, "");
  // các mẩu cần có phải xuất hiện đúng thứ tự trong màn hình kết quả
  function hasAll(out, t) {
    const f = t.exact ? (x) => x.replace(/\s+/g, "") : flat, o = f(out);
    let at = 0;
    return t.want.every((w) => { const i = o.indexOf(f(w), at); at = i + f(w).length; return i >= 0; });
  }
  function editor(box, text, change) {
    box.innerHTML = `<div class="k-ed"><pre aria-hidden="true"></pre><textarea wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Code C++ của bạn"></textarea></div>`;
    const ta = $("textarea", box), nums = $("pre", box);
    const draw = () => {
      const n = ta.value.split("\n").length;
      nums.textContent = Array.from({ length: n }, (_, i) => i + 1).join("\n");
      ta.style.height = Math.min(Math.max(n, 12) * 22 + 40, 560) + "px";
      nums.scrollTop = ta.scrollTop;
    };
    const put = (v) => { ta.setRangeText(v, ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); };
    ta.value = text;
    ta.addEventListener("input", () => { draw(); change(ta.value); });
    ta.addEventListener("scroll", () => { nums.scrollTop = ta.scrollTop; });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); put("  "); }
      else if (e.key === "Enter" && !e.ctrlKey && !e.isComposing) {
        // xuống dòng giữ lề, sau { thì thụt thêm
        const line = ta.value.slice(0, ta.selectionStart).split("\n").pop();
        e.preventDefault();
        put("\n" + line.match(/^ */)[0] + (/[{:]\s*$/.test(line) ? "  " : ""));
      } else if (e.key === "}" && /(^|\n) +$/.test(ta.value.slice(0, ta.selectionStart))) {
        const at = ta.selectionStart;
        if (ta.selectionEnd === at) ta.setSelectionRange(at - Math.min(2, ta.value.slice(0, at).match(/ *$/)[0].length), at);
      }
    });
    draw();
    return { get: () => ta.value, set: (v) => { ta.value = v; draw(); change(v); }, line: (n) => { const ls = ta.value.split("\n"), at = ls.slice(0, n - 1).join("\n").length + (n > 1 ? 1 : 0); ta.focus(); ta.setSelectionRange(at, at + (ls[n - 1] || "").length); ta.scrollTop = Math.max(0, (n - 5) * 22); } };
  }
  function lab(card, s) {
    const l = s.l, wasDone = !!load()[l.id];
    card.innerHTML = `<h2 class="k-h">${esc(l.title)}</h2><p class="k-text">${T(l.de)}</p>${l.note ? `<p class="k-tip">${T(l.note)}</p>` : ""}
      <div id="kEd"></div>
      ${l.in ? `<label class="k-in"><span>Dữ liệu nhập khi chạy thử</span><textarea class="k-ta" id="kIn" rows="${Math.min(6, l.in.trim().split("\n").length + 1)}" spellcheck="false">${esc(l.in)}</textarea></label>` : ""}
      <div class="k-act"><button type="button" class="btn btn-primary" id="kRun">Chạy thử</button><button type="button" class="btn btn-soft" id="kTest">Chấm bài</button></div>
      <div id="kRes" role="status"></div>
      <ol class="k-hints"></ol>
      <div class="k-act"><button type="button" class="btn btn-ghost" id="kHint">Gợi ý 1/${l.hints.length}</button><button type="button" class="btn btn-ghost" id="kSol">Xem lời giải</button><button type="button" class="btn btn-ghost" id="kReset">Viết lại từ đầu</button></div>
      <div id="kSolBox"></div>
      <p class="k-tip">Code được gửi tới Compiler Explorer hoặc Wandbox (máy biên dịch miễn phí trên mạng) để chạy, nên đừng ghi thông tin riêng tư vào đó. Bài gõ dở tự lưu trên máy này.</p>`;
    next(wasDone, "Tiếp");
    const res = $("#kRes"), bRun = $("#kRun"), bTest = $("#kTest");
    const ed = editor($("#kEd"), drafts()[l.id] || l.begin, (v) => {
      keep(l.id, v === l.begin ? null : v);
      if (load()[l.id]) return;
      if (v === l.begin) trail.drop(l.id); else trail.keep(l.id, {});
    });
    const alive = () => P && P.lab === l && res.isConnected;
    const busy = (on, b, label) => { bRun.disabled = bTest.disabled = on; b.textContent = label; };
    const fail = (r) => {
      if (r.err) {
        const es = window.explainCpp(r.err).slice(0, 3);
        res.innerHTML = `<div class="feedback bad"><p class="feedback-title">Code chưa biên dịch được</p>${es.length ? `<p>Sửa lỗi đầu tiên trước, các lỗi sau thường tự hết.</p><ul class="k-errs">${es.map((e) => `<li>${e.line ? `<button type="button" data-line="${e.line}">Dòng ${e.line}</button> ` : ""}${TX(e.vi)}<code>${esc(e.raw)}</code></li>`).join("")}</ul>` : `<pre>${esc(r.err.slice(0, 600))}</pre>`}</div>`;
        $$("[data-line]", res).forEach((b) => b.addEventListener("click", () => ed.line(+b.dataset.line)));
        return true;
      }
      if (r.crash) {
        res.innerHTML = `<div class="feedback bad"><p class="feedback-title">Chương trình dừng giữa chừng</p><p>${/kill|xcpu|time/i.test(r.crash) ? "Chạy quá lâu, thường do vòng lặp không dừng hoặc hàm tự gọi chính nó." : "Thường do truy cập ngoài mảng, con trỏ sai hoặc hàm tự gọi chính nó mãi."} (${esc(r.crash)})</p></div>${r.out ? outBox(r.out.slice(0, 2000)) : ""}`;
        return true;
      }
      return false;
    };
    const offline = () => { res.innerHTML = `<div class="feedback bad"><p class="feedback-title">Không gọi được máy biên dịch</p><p>Kiểm tra mạng rồi thử lại, hoặc chép code sang Dev-C++ để chạy.</p></div>`; };
    bRun.addEventListener("click", async () => {
      busy(true, bRun, "Đang chạy...");
      try {
        const r = await window.runCpp(ed.get(), $("#kIn") ? $("#kIn").value : "");
        if (alive() && !fail(r)) res.innerHTML = outBox(r.out.slice(0, 4000) || "(không in gì ra màn hình)");
      } catch (e) { if (alive()) offline(); }
      if (alive()) { busy(false, bRun, "Chạy thử"); res.scrollIntoView({ block: "nearest" }); }
    });
    bTest.addEventListener("click", async () => {
      busy(true, bTest, "Đang chấm...");
      try {
        const src = ed.get();
        let ok = 0;
        for (const t of l.tests) {
          const r = await window.runCpp(t.main && MAIN.test(src) ? src.replace(MAIN, () => t.main) : src, t.in || "");
          if (!alive()) return;
          if (fail(r)) break;
          if (!hasAll(r.out, t)) {
            res.innerHTML = `<div class="feedback bad"><p class="feedback-title">Đúng ${ok}/${l.tests.length} lần thử, chưa đạt</p><p>${ok ? "Bài chạy đúng với số trong đề nhưng sai khi đổi số khác." : "Chạy được rồi nhưng kết quả chưa đúng."}</p></div>${t.main ? codeBox(t.main) : ""}${t.in ? outBox(t.in, "Dữ liệu nhập") : ""}${outBox(t.want.join("\n"), "Cần có")}${outBox(r.out.slice(0, 2000) || "(không in gì)", "Bạn in ra")}`;
            break;
          }
          ok++;
        }
        if (ok === l.tests.length) {
          res.innerHTML = `<div class="feedback ok"><p class="feedback-title">Đạt ${ok}/${ok} lần thử</p><p>${T(l.why)}</p></div>`;
          mark(l.id, true, true);
          trail.log(l.id, { note: "Thực hành, chấm đạt" });
          next(true, "Tiếp");
        }
      } catch (e) { if (alive()) offline(); }
      if (alive()) { busy(false, bTest, "Chấm bài"); res.scrollIntoView({ block: "nearest" }); }
    });
    $("#kReset").addEventListener("click", (e) => {
      if (e.target.dataset.sure) { ed.set(l.begin); res.innerHTML = ""; delete e.target.dataset.sure; e.target.textContent = "Viết lại từ đầu"; } else { e.target.dataset.sure = 1; e.target.textContent = "Bấm lần nữa để xóa code"; }
    });
    let n = 0;
    $("#kHint").addEventListener("click", (e) => {
      $(".k-hints", card).insertAdjacentHTML("beforeend", `<li>${T(l.hints[n++])}</li>`);
      if (n < l.hints.length) e.target.textContent = `Gợi ý ${n + 1}/${l.hints.length}`; else e.target.disabled = true;
    });
    $("#kSol").addEventListener("click", (e) => {
      e.target.disabled = true;
      $("#kSolBox").innerHTML = `<p></p>${codeBox(l.full)}${outBox(l.out, "Kết quả")}<p class="k-text">${T(l.why)}</p><p class="k-tip">Đọc hiểu rồi tự gõ lại vào ô trên và bấm Chấm bài. Đạt thì bài mới được tính là xong.</p>`;
    });
  }
  function end(card) {
    const miss = [...P.missed];
    if (P.lab) {
      card.innerHTML = `<p class="k-big">Xong một bài thực hành</p><p class="k-text">Mai gõ lại bài này từ trang trắng, không nhìn lời giải. Gõ được là chắc.</p>`;
    } else {
      const r = P.lesson && mark(P.lesson.id, !miss.length), note = `Đúng ${P.right}/${P.asked} câu`;
      if (P.lesson) trail.log(P.lesson.id, { note: P.review ? "Ôn lại, " + note.toLowerCase() : note });
      else trail.log("exam", { name: "Đề tổng hợp", note });
      card.innerHTML = `<p class="k-big">${P.lesson ? T(P.lesson.hook.big) : `Đúng ${P.right}/${P.asked} câu`}</p>
        ${P.lesson ? `<p class="k-text">Trắc nghiệm đúng <b>${P.right}/${P.asked}</b> câu.</p>` : ""}
        ${miss.length ? `<p class="k-text">${P.exam ? "Nên xem lại các bài:" : "Ý cần nhớ thêm:"}</p><ul>${miss.map((q) => `<li>${T(q)}</li>`).join("")}</ul>` : `<p class="k-text">${P.exam ? "Bạn trả lời đúng hết." : "Bạn nhớ được hết các ý."}</p>`}
        ${r ? `<p class="k-when">${dueText(r)}</p>` : ""}`;
      const lb = P.lesson && LABS.find((x) => x.after === P.lesson.id);
      if (lb) {
        card.insertAdjacentHTML("beforeend", `<p class="k-text k-now">Vừa học xong, gõ thử luôn cho nhớ.</p><button type="button" class="btn btn-primary btn-block" id="kNow">Thực hành: ${esc(lb.title)}</button>`);
        $("#kNow").addEventListener("click", () => open(lb));
      }
    }
    next(true, "Về danh sách bài");
  }

  LABS.forEach((l) => {
    const head = "#include <iostream>\n" + (l.inc || "") + "using namespace std;\n\n";
    l.full = head + l.code.trim() + "\n";
    // khung cho người học: giữ main, để trống phần phải viết
    l.begin = head + (l.start || "// Viết code của bạn ở đây\n\n\n" + l.code.match(MAIN)[0]).trim() + "\n";
  });
  $("#kNext").addEventListener("click", () => go(1));
  $("#kPrev").addEventListener("click", () => go(-1));
  $("#kQuit").addEventListener("click", quit);
  $("#examTop").addEventListener("click", exam);
  renderHome();
})();
