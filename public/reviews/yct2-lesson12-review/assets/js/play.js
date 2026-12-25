/* YCT 2 Lesson 12, games of this unit: the bingo board (book page 58), the picture that is wrong (page 60), the look back at eleven lessons, and the certificate */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 3l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 18l14-2z"/><circle class="c" cx="24" cy="25" r="5"/></svg>';
  const ROWS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  PcaYct.widget("bingo", { zh: "宾果", vi: "Bingo chín hình", cls: "on-pale", note: "Bấm Gọi từ, nghe, rồi chạm đúng hình. Ba hình thẳng hàng là bingo!",
    mount(el, { K, U, rich, src, shuffle, zh }) { let grid, call, hit, msg, win, said;
      const start = () => { grid = shuffle(U.bingo.map((_, i) => i)); call = shuffle(U.bingo.map((_, i) => i)); hit = new Set(); win = null; said = false; msg = "Bấm Gọi từ để bắt đầu."; draw(); };
      const draw = () => { el.innerHTML = `<div class="bg"><ol class="bg-g">${grid.map((w, i) => `<li><button type="button" data-g="${i}" aria-label="${U.bingo[w][1]}" class="${hit.has(i) ? "is-hit" : ""}${win && win.includes(i) ? " is-win" : ""}"><img src="${src(U.bingo[w][2])}" alt=""></button></li>`).join("")}</ol><div class="bg-s"><p aria-live="polite">${msg}</p>${win ? `<button type="button" class="btn btn-a yk" data-new>Chơi ván mới</button>` : `<button type="button" class="btn btn-a yk" data-call>${said ? "Nghe lại" : "Gọi từ"}</button>`}</div></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) { start(); return; }
        if (e.target.closest("[data-call]")) { said = true; msg = "Hình nào nhỉ?"; draw(); K.say(U.bingo[call[0]][0]); el.querySelector("[data-call]").focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-g]"); if (!b || win) return; const i = +b.dataset.g; if (!said) { msg = "Bấm Gọi từ trước đã."; draw(); return; }
        if (grid[i] !== call[0]) { msg = "Chưa đúng. Nghe lại nhé!"; draw(); K.say(U.bingo[call[0]][0]); return; }
        hit.add(i); const w = U.bingo[call.shift()]; said = false; win = ROWS.find((r) => r.every((x) => hit.has(x))) || null; msg = `${rich(w[0])} ${w[1]}.${win ? " <b>Bingo! Ba hình thẳng hàng!</b>" : " Đúng rồi!"}`; draw(); K.say(win ? [[w[0]], ["你真棒！"]] : w[0]); });
      start();
    } });
  PcaYct.widget("wrong", { zh: "哪个不对？", vi: "Tranh nào vẽ sai?", cls: "on-main", note: "Đọc lại bài về Tiểu Hoàng. Ba tranh vẽ đúng, một tranh vẽ sai.",
    mount(el, { K, U, rich, src }) { const C = U.cats, seen = new Set(); let msg = "Chạm bức tranh vẽ sai.";
      const draw = () => { el.innerHTML = `<div class="wr"><ol>${C.map(([p, v, , ok], i) => `<li><button type="button" data-w="${i}" class="${seen.has(i) ? (ok ? "is-ok" : "is-bad") : ""}"><img src="${src(p)}" alt="${v}"><b>${"ABCD"[i]}</b></button></li>`).join("")}</ol><p aria-live="polite">${msg}</p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-w]"); if (!b) return; const i = +b.dataset.w, [, v, s, ok] = C[i]; seen.add(i); msg = ok ? `Tranh này vẽ đúng rồi: ${rich(s)} Tìm tranh khác nhé!` : `Tìm ra rồi! ${v} là sai: ${rich(s)}`; draw(); K.say(s); el.querySelector(`[data-w="${i}"]`).focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("lookback", { zh: "十一课", vi: "Mười một bài đã học", cls: "on-pale", note: "Chạm một câu để nghe. Nhớ được thì đánh dấu, quên thì mở lại bài đó.",
    mount(el, { K, U, rich, slide }) { const L = U.lookback, ok = new Set(slide ? [] : K.store.get("lookback", []));
      const draw = () => { el.innerHTML = `<div class="lk"><ol>${L.map(([z, v, u], i) => `<li class="${ok.has(i) ? "is-ok" : ""}"><button type="button" class="lk-z" data-say="${z}">${rich(z)}</button><span>${v}</span><div><button type="button" class="yk" data-k="${i}" aria-pressed="${ok.has(i)}">${ok.has(i) ? "Nhớ rồi ✓" : "Tớ nhớ!"}</button>${slide ? "" : `<a href="../${u}/index.html">Mở lại</a>`}</div></li>`).join("")}</ol><p aria-live="polite">${ok.size === L.length ? "Bạn nhớ cả mười một bài!" : `Bạn nhớ ${ok.size} trên ${L.length} bài.`}</p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const i = +b.dataset.k; ok.has(i) ? ok.delete(i) : ok.add(i); if (!slide) K.store.set("lookback", [...ok]); draw(); el.querySelector(`[data-k="${i}"]`).focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("award", { zh: "你真棒！", vi: "Giấy khen YCT 2", cls: "on-white", note: "Điền tên rồi bấm In. Nhờ thầy cô ký vào giấy khen.",
    mount(el, { K, slide, rich, src, esc }) { const v = slide ? "" : K.store.get("award", ""); el.innerHTML = `<div class="aw"><div class="aw-c"><img src="${src("award")}" alt=""><div>${rich("你真棒！")}<h4>Giấy khen</h4><p>Khen bạn</p><input type="text" maxlength="40" value="${esc(v)}" aria-label="Tên của bạn" placeholder="Tên của bạn"><p>đã học xong 12 bài của sách YCT 2.</p><p class="aw-s"><span>Ngày</span><span>Thầy cô ký tên</span></p></div></div>${slide ? "" : '<button type="button" class="btn btn-a yk" data-print>In giấy khen</button>'}</div>`;
      el.addEventListener("input", (e) => { if (!slide) K.store.set("award", e.target.value); });
      el.addEventListener("click", (e) => { if (!e.target.closest("[data-print]")) return; document.body.classList.add("print-award"); addEventListener("afterprint", () => document.body.classList.remove("print-award"), { once: true }); print(); });
    } });
})();
