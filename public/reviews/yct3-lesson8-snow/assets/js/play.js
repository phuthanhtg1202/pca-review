/* YCT 3 Lesson 8, games of this unit: the snow globe (pick the weather, hear what to say and what to do) and the book's penny bank game (book page 38) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="20"/><path class="c" d="M24 9v30M11 16.5l26 15M11 31.5l26-15M24 9l-4 4M24 9l4 4M24 39l-4-4M24 39l4-4"/></svg>';
  const FLAKES = Array.from({ length: 18 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 5) * 0.7}s;--t:${4 + (i % 4)}s"></i>`).join("");
  PcaYct.widget("globe", { zh: "看，下雪了！", vi: "Quả cầu tuyết bốn thời tiết", cls: "on-main", note: "Chọn một thời tiết. Quả cầu đổi theo. Nghe câu nói và lời khuyên nên làm gì.",
    mount(el, { K, U, esc, rich, src, vi }) {
      const G = U.globe; let at = -1;
      const draw = () => { const g = G[at] || null;
        el.innerHTML = `<div class="gl"><div class="gl-ball" data-w="${g ? g[5] : "none"}"><div class="gl-in">${g ? `<img src="${src(g[0])}" alt="">` : ""}<div class="gl-fx" aria-hidden="true">${FLAKES}</div></div><span class="gl-base" aria-hidden="true"></span></div>
          <div class="gl-side"><div class="gl-pick">${G.map((x, i) => `<button type="button" data-g="${i}" aria-pressed="${i === at}"><span class="gl-ico ico-${x[5]}" aria-hidden="true"></span>${esc(x[6])}</button>`).join("")}</div>
          <div class="gl-say" aria-live="polite">${g ? `<p>${rich(g[1])} ${vi(g[2])}</p><p>${rich(g[3])} ${vi(g[4])}</p>` : `<p class="gl-hint">Chạm vào một thời tiết để lắc quả cầu.</p>`}</div></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; at = +b.dataset.g; draw(); K.say([[G[at][1]], [G[at][3]]]); const f = el.querySelector(`[data-g="${at}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("coins", { zh: "存钱罐", vi: "Tô heo đất", cls: "on-pale", note: "Bấm “Nghe một từ”, rồi chạm vào chú heo đất có từ đó. Đúng thì chú heo được tô màu.",
    mount(el, { K, U, zh, shuffle, slide }) {
      const C = U.coins; let order = [], now = -1, got = new Set(), miss = -1;
      const pig = '<svg viewBox="0 0 64 48" aria-hidden="true"><ellipse class="pg" cx="31" cy="27" rx="24" ry="17"/><path class="pg" d="M16 14l-2-9 9 5zM46 12l2-8-8 4z"/><rect class="pg" x="15" y="38" width="7" height="9" rx="2"/><rect class="pg" x="40" y="38" width="7" height="9" rx="2"/><ellipse class="sn" cx="55" cy="27" rx="6" ry="5"/><circle cx="41" cy="20" r="2"/><rect class="sl" x="25" y="10" width="12" height="3" rx="1.5"/></svg>';
      const draw = (msg = "") => { el.innerHTML = `<div class="cn"><div class="cn-top"><button type="button" class="btn btn-a" data-hear>${now < 0 ? "Nghe một từ" : "Nghe lại"}</button><b class="cn-n">${got.size} / ${C.length}</b><button type="button" class="btn btn-m" data-new>Chơi lại</button></div>
        <ol class="cn-pigs">${C.map(([w, v], i) => `<li><button type="button" data-p="${i}" class="${got.has(i) ? "is-got" : ""}${i === miss ? " is-miss" : ""}" aria-label="${got.has(i) ? `Đã tô: ${v}` : "Heo đất"}">${pig}<span>${zh(w)}</span>${got.has(i) ? `<small>${K.esc(v)}</small>` : ""}</button></li>`).join("")}</ol><p class="cn-say" aria-live="polite">${K.esc(msg)}</p></div>`; };
      const next = () => { now = order.find((i) => !got.has(i)) ?? -1; if (now >= 0) K.say(C[now][0]); };
      const reset = () => { order = shuffle(C.map((_, i) => i)); got = new Set(); now = -1; miss = -1; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-new]")) { reset(); return draw("Bấm “Nghe một từ” để bắt đầu."); }
        if (e.target.closest("[data-hear]")) { if (now < 0) next(); else K.say(C[now][0]); return draw(now < 0 ? "Tô hết rồi! Bấm “Chơi lại” nhé." : "Chú heo nào có từ này?"); }
        const b = e.target.closest("[data-p]"); if (!b) return; const i = +b.dataset.p; if (got.has(i)) return K.say(C[i][0]);
        if (now < 0) return draw("Bấm “Nghe một từ” trước nhé.");
        if (i === now) { got.add(i); miss = -1; K.say(C[i][0]); now = -1; draw(got.size === C.length ? "Tô hết tám chú heo rồi! Giỏi quá!" : "Đúng rồi! Bấm “Nghe một từ” để nghe từ tiếp theo."); }
        else { miss = i; draw("Chưa đúng. Nghe lại rồi thử chú heo khác nhé."); K.say(C[now][0]); }
      });
      reset(); draw(slide ? "Cô đọc từ, cả lớp chỉ chú heo đúng." : "Bấm “Nghe một từ” để bắt đầu.");
    } });
})();
