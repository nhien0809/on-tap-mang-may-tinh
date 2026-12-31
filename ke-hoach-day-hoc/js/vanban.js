/* Bảng văn bản: tìm theo chữ, lọc theo chủ đề. */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s), V = window.VANBAN;
  const TT = { hl: "Đang áp dụng", sap: "Chưa tới ngày hiệu lực", moi: "Đã ban hành", du: "Dự thảo", cu: "Không dùng nữa" };
  const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const vn = (d) => d.split("-").reverse().join("/");
  const now = new Date(), today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  const state = (v) => (v.tt === "sap" && v.hieuluc <= today ? "hl" : v.tt);
  const groups = ["Tất cả", ...new Set(V.map((v) => v.nhom))];
  let g = "Tất cả";
  groups.forEach((n) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "vb-chip"; b.textContent = n; b.setAttribute("aria-pressed", String(n === g));
    b.addEventListener("click", () => { g = n; document.querySelectorAll(".vb-chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); render(); });
    $("#vbChips").appendChild(b);
  });
  function render() {
    const f = plain($("#vbFind").value.trim());
    const hit = V.filter((v) => (g === "Tất cả" || v.nhom === g) && (!f || plain([v.so, v.ten, v.y, v.ngay].join(" ")).includes(f)));
    $("#vbCount").textContent = hit.length ? `${hit.length} văn bản` : "Không thấy văn bản nào. Thử gõ mỗi phần số, ví dụ 5512.";
    $("#vbList").innerHTML = groups.slice(1).map((n) => {
      const rows = hit.filter((v) => v.nhom === n);
      return rows.length ? `<section><h2 class="ln-sec">${n}</h2>${rows.map((v) => { const s = state(v); return `<article class="vb">
        <div class="vb-head"><h3>${v.so}</h3><span class="vb-tt is-${s}">${TT[s]}</span></div>
        <p class="vb-ngay">${/^\d/.test(v.ngay) ? "Ngày " : ""}${v.ngay}${v.hieuluc ? `, hiệu lực từ ${vn(v.hieuluc)}` : ""}</p>
        <p class="vb-ten">${v.ten}</p><p>${v.y}</p><p class="vb-dung"><b>Dùng khi:</b> ${v.dung}</p>
        ${v.url ? `<a href="${v.url}" target="_blank" rel="noopener">Nguồn: ${v.nguon}</a>` : `<span class="vb-ngay">Nguồn: tài liệu học phần</span>`}</article>`; }).join("")}</section>` : "";
    }).join("");
  }
  $("#vbFind").addEventListener("input", render);
  render();
})();
