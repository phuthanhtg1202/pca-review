/* YCT 1 Lesson 5, games of this unit: the number board (book page 19) and the age survey (book page 21) */
(() => {
  const N = window.PCA_UNIT.numbers, zhOf = (n) => N[n - 1];
  PcaYct.widget("numboard", { zh: "数一数", vi: "Bảng số 1 đến 100", cls: "on-main", note: "Trong sách, giữa bảng còn trống. Chạm từng ô để điền, đếm to từ 1 đến 100, tìm số cô đọc, rồi chỉ cho bạn thấy tuổi của mình.",
    mount(el, { K, rich, fit }) {
      const edge = (n) => n <= 20 || n % 10 < 2; let mode = "fill", open = new Set(), want = 0, note = "", mine = 0, bad = 0;
      const say = { fill: "Chạm ô trống để điền số.", find: "Nghe rồi tìm số.", me: "Chạm vào tuổi của mình." };
      const draw = () => { el.innerHTML = `<div class="nb-top"><div class="nb-modes">${[["fill", "Điền số"], ["find", "Nghe và tìm"], ["me", "Tuổi của tớ"]].map(([m, t]) => `<button type="button" class="yk" data-mode="${m}" aria-pressed="${m === mode}">${t}</button>`).join("")}${mode === "fill" ? '<button type="button" class="yk" data-count>Đếm mười số</button>' : mode === "find" ? '<button type="button" class="yk" data-again>Nghe lại</button>' : ""}</div><p class="nb-say" aria-live="polite">${note || say[mode]}</p></div>
        <div class="nb-grid">${N.map((_, i) => { const n = i + 1, on = mode !== "fill" || edge(n) || open.has(n); return `<button type="button" data-n="${n}" class="${edge(n) ? "is-edge" : ""}${on ? "" : " is-empty"}${n === mine && mode === "me" ? " is-me" : ""}${n === bad ? " is-bad" : ""}" aria-label="${n}">${on ? n : ""}</button>`; }).join("")}</div>`; };
      const ask = () => { want = 1 + Math.floor(Math.random() * 100); note = "Nghe rồi tìm số."; bad = 0; draw(); K.say(zhOf(want)); };
      el.addEventListener("click", (e) => { const m = e.target.closest("[data-mode]"), b = e.target.closest("[data-n]");
        if (m) { mode = m.dataset.mode; note = ""; bad = 0; if (mode === "find") return ask(); return draw(); }
        if (e.target.closest("[data-again]")) return K.say(zhOf(want));
        if (e.target.closest("[data-count]")) { const from = N.findIndex((_, i) => !edge(i + 1) && !open.has(i + 1)), s = from < 0 ? 0 : from - (from % 10), L = N.slice(s, s + 10); L.forEach((_, i) => open.add(s + i + 1)); draw(); return K.say(L.map((x) => [x]), { each: (i) => el.querySelectorAll("[data-n]").forEach((x) => x.classList.toggle("is-on", +x.dataset.n === s + i + 1)) }); }
        if (!b) return; const n = +b.dataset.n;
        if (mode === "fill") { open.add(n); note = `${n}: ${rich(zhOf(n))}`; draw(); K.say(zhOf(n)); }
        else if (mode === "me") { mine = n; note = rich(`我${n}岁。`); draw(); K.say(n <= 20 ? `我${n}岁。` : [["我"], [zhOf(n)], ["岁"]]); }
        else if (n === want) { note = `Đúng rồi, ${n}: ${rich(zhOf(n))}`; bad = 0; draw(); K.say(zhOf(n), { onEnd: () => { if (el.isConnected && mode === "find") setTimeout(ask, 700); } }); } else { bad = n; note = "Chưa phải số đó. Nghe lại nhé!"; draw(); K.say(zhOf(want)); } });
      draw(); fit();
    } });
  const WHO = [["爸爸", "bố"], ["妈妈", "mẹ"], ["哥哥", "anh"], ["姐姐", "chị"], ["弟弟", "em trai"], ["妹妹", "em gái"]];
  PcaYct.widget("survey", { zh: "问一问", vi: "Phiếu hỏi tuổi năm bạn", cls: "on-pale", note: "Viết tên năm bạn trong lớp, hỏi 你爸爸多大？ rồi ghi số tuổi. Ai không có thì để trống. Chạm loa để nghe cả hàng, rồi kể cho cả lớp.",
    mount(el, { K, zh, esc, slide }) {
      const T = K.store.get("survey", Array.from({ length: 5 }, () => ["", ...WHO.map(() => "")]));
      el.innerHTML = `<div class="sv" data-clip><table><tr><th>${zh("同学的名字")}<small>tên bạn</small></th>${WHO.map(([z, v]) => `<th>${zh(z)}<small>${v}</small></th>`).join("")}<th></th></tr>${T.map((r, i) => `<tr><td><input data-c="${i}:0" value="${esc(r[0])}" aria-label="Tên bạn ${i + 1}" placeholder="Bạn ${i + 1}"></td>${WHO.map(([, v], j) => `<td><input data-c="${i}:${j + 1}" type="number" min="1" max="100" inputmode="numeric" value="${esc(r[j + 1])}" aria-label="Tuổi ${v} của bạn ${i + 1}"></td>`).join("")}<td><button type="button" class="yk" data-row="${i}" aria-label="Nghe hàng ${i + 1}">Nghe</button></td></tr>`).join("")}</table></div><p class="sv-say" aria-live="polite">${slide ? "Mời một bạn lên ghi tuổi người nhà của mình." : ""}</p>`;
      const say = el.querySelector(".sv-say");
      el.addEventListener("input", (e) => { const c = e.target.dataset.c; if (!c) return; const [i, j] = c.split(":"); T[i][j] = e.target.value; K.store.set("survey", T); });
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-row]"); if (!b) return; const r = T[b.dataset.row], L = WHO.map(([z], j) => [z, +r[j + 1]]).filter(([, n]) => n >= 1 && n <= 100); if (!L.length) { say.textContent = "Hàng này chưa có số tuổi nào."; return; } say.innerHTML = `${esc(r[0] || "Bạn ấy")}: ${L.map(([z, n]) => zh(`${z}${n}岁`)).join("，")}`; K.say(L.flatMap(([z, n]) => [[z], [N[n - 1]], ["岁"]])); });
    } });
})();
