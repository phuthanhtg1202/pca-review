/* YCT 3 Lesson 1, this unit's games: the six grade doors of the school, listen and tap twelve pictures, put the words in order. */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M10 44V10a3 3 0 0 1 3-3h22a3 3 0 0 1 3 3v34z"/><circle class="o" cx="31" cy="27" r="2.4"/></svg>';

  /* six classroom doors, one for each grade: tap a door, it opens and the children inside say their line */
  PcaYct.widget("doors", { zh: "六个年级", vi: "Sáu cửa lớp", cls: "on-main", note: "Chạm một cánh cửa lớp. Cửa mở ra, các bạn trong lớp nói một câu.",
    mount(el, { K, U, rich, zh, src, vi, hear }) {
      const D = U.doors; let at = -1;
      const draw = () => { el.innerHTML = `<ol class="doors">${D.map(([p, g], i) => `<li><button type="button" data-door="${i}" class="${i === at ? "is-open" : ""}" aria-label="${g}"><span class="door-in"><img src="${src(p)}" alt=""></span><span class="door-leaf"></span><b>${zh(g)}</b></button></li>`).join("")}</ol><p class="door-say" aria-live="polite">${at < 0 ? "Chọn một cửa lớp." : `${hear(D[at][2])} ${rich(D[at][2])} ${vi(D[at][3])}`}</p>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-door]"); if (!b) return; at = +b.dataset.door; draw(); K.say(D[at][2]); });
      draw();
    } });

  /* the warm-up listening of the book: a word is said, tap its picture */
  PcaYct.widget("hear", { zh: "听一听", vi: "Nghe và chạm hình", note: "Bấm Nghe, rồi chạm vào hình đúng. Đúng thì sang từ khác.",
    mount(el, { K, x, rich, zh, src, vi, shuffle }) {
      const H = x.hear.items; let order = shuffle(H.map((_, i) => i)), k = 0, done = new Set(), miss = -1;
      const now = () => H[order[k]];
      const draw = (msg = "") => { el.innerHTML = `<div class="hear-top"><button type="button" class="btn btn-a" data-again>Nghe</button><span class="hear-n">${done.size} / ${H.length}</span><span class="hear-msg" aria-live="polite">${msg}</span></div><ol class="hear-grid">${H.map(([p, w, v], i) => `<li><button type="button" data-pic="${i}" class="${done.has(i) ? "is-done" : i === miss ? "is-miss" : ""}"${done.has(i) ? " disabled" : ""}><img src="${src(p)}" alt="${done.has(i) ? v : ""}">${done.has(i) ? `<span>${zh(w)}</span>` : ""}</button></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-again]")) { if (k < H.length) K.say(now()[1]); return; }
        const b = e.target.closest("[data-pic]"); if (!b || k >= H.length) return; const i = +b.dataset.pic;
        if (i !== order[k]) { miss = i; draw("Chưa đúng, nghe lại nhé!"); K.say(now()[1]); return; }
        miss = -1; done.add(i); const [, w, v] = H[i]; k += 1;
        if (k >= H.length) { draw(`Giỏi quá! Đủ cả mười hai hình.`); return; }
        draw(`Đúng rồi: ${rich(w)} ${vi(v)}`); K.say([[w], [now()[1]]]);
      });
      draw("Bấm Nghe để bắt đầu.");
    } });

  /* the warm-up arranging task: tap the words in order */
  PcaYct.widget("arrange", { zh: "排一排", vi: "Xếp từ thành câu", note: "Chạm các từ theo đúng thứ tự để thành câu. Làm cùng bạn bên cạnh: một bạn xếp, một bạn đọc.",
    mount(el, { K, U, rich, zh, vi, hear, shuffle }) {
      const A = U.arrange; let n = 0, got = [], bag = [];
      const deal = () => { got = []; bag = shuffle(A[n][2].map((_, i) => i)); };
      const strip = (s) => s.replace(/[。？！，]/g, ""), sents = () => [A[n][0], ...(A[n][3] || [])], match = (whole) => sents().find((s) => strip(s) === whole);
      const draw = (msg = "") => { const [, v, parts] = A[n], whole = got.map((i) => parts[i]).join(""), s = match(whole), ok = !!s;
        el.innerHTML = `<p class="ar-n">Câu ${n + 1} / ${A.length}</p><p class="ar-line">${got.length ? got.map((i) => `<span>${zh(parts[i])}</span>`).join("") : "<em>…</em>"}</p>
          <div class="ar-bag">${bag.map((i) => `<button type="button" class="yk" data-w="${i}"${got.includes(i) ? " disabled" : ""}>${zh(parts[i])}</button>`).join("")}</div>
          <p class="ar-msg" aria-live="polite">${ok ? `${hear(s)} ${rich(s)} ${vi(v)}` : msg}</p>
          <div class="ar-go"><button type="button" class="btn btn-m" data-undo>Xếp lại</button><button type="button" class="btn btn-a" data-next>${ok ? "Câu tiếp" : "Bỏ qua"}</button></div>`; };
      el.addEventListener("click", (e) => {
        const b = e.target.closest("[data-w]");
        if (b) { got.push(+b.dataset.w); const parts = A[n][2], whole = got.map((i) => parts[i]).join("");
          if (got.length === parts.length) { const s = match(whole); if (s) { draw(); K.say(s); } else { got = []; draw("Chưa đúng thứ tự, thử lại nhé!"); } } else draw(); return; }
        if (e.target.closest("[data-undo]")) { got = []; draw(); return; }
        if (e.target.closest("[data-next]")) { n = (n + 1) % A.length; deal(); draw(); }
      });
      deal(); draw();
    } });
})();
