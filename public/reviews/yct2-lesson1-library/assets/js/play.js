/* YCT 2 Lesson 1, this unit's game: six chairs in the library. Ask for a seat, hear the answer, sit down. */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M9 8h13a4 4 0 0 1 4 4v29a5 5 0 0 0-5-4H9z"/><path class="o" d="M39 8H28a4 4 0 0 0-4 4v29a5 5 0 0 1 5-4h10z"/></svg>';
  PcaYct.widget("seats", { zh: "坐哪儿？", vi: "Tìm chỗ ngồi", cls: "on-main", note: "Chạm một chiếc ghế để hỏi. Nghe câu trả lời: ngồi được hay không?",
    mount(el, { K, U, rich, src, vi }) {
      const S = U.seats; let at = -1, got = false;
      const draw = () => { el.innerHTML = `<ol class="seats">${S.map(([p], i) => `<li><button type="button" data-seat="${i}" class="${i === at ? "is-at" : ""}" aria-label="Ghế ${i + 1}"><img src="${src(p)}" alt=""><b>${i + 1}</b></button></li>`).join("")}</ol><p class="seat-say" aria-live="polite">${at < 0 ? "Chọn một chiếc ghế." : got ? `${rich(S[at][1])} ${vi(S[at][2])}` : `${rich("我可以坐这儿吗？")} ${vi("Tớ ngồi đây được không?")}`}</p>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-seat]"); if (!b) return; at = +b.dataset.seat; got = false; draw(); K.say([["我可以坐这儿吗？"], [S[at][1]]], { each: (i) => { if (i && el.isConnected) { got = true; draw(); } } }); });
      draw();
    } });
})();
