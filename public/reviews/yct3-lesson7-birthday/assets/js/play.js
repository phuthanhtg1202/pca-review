/* YCT 3 Lesson 7, this unit's game: six wrapped presents for mum's birthday. Tap one: the children give it, it opens, mum says thank you. */
(() => {
  PcaYct.badge = '<svg class="gift" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="7" y="19" width="34" height="23" rx="3"/><rect class="o" x="4" y="12" width="40" height="9" rx="2"/><path class="r" d="M24 12v30M24 12c-3-7-12-8-11-2 1 4 11 2 11 2zm0 0c3-7 12-8 11-2-1 4-11 2-11 2z"/></svg>';
  PcaYct.widget("gifts", { zh: "拆礼物", vi: "Mở quà cho mẹ", cls: "on-main", note: "Chạm một hộp quà. Hai chị em đưa quà, mẹ mở ra và cảm ơn.",
    mount(el, { K, U, rich, src, vi, esc }) {
      const G = U.gifts, open = new Set(); let at = -1, said = false;
      const give = (i) => `妈妈，这是我们送您的${G[i][1]}。`;
      const draw = () => { el.innerHTML = `<ol class="gifts">${G.map(([p, z, v], i) => `<li><button type="button" data-gift="${i}" class="${open.has(i) ? "is-open" : ""}${i === at ? " is-at" : ""}" aria-label="${open.has(i) ? esc(v) : `Hộp quà ${i + 1}`}">${open.has(i) ? `<img src="${src(p)}" alt="">` : `<span class="box"><i></i></span>`}<b>${i + 1}</b></button></li>`).join("")}</ol><p class="gift-say" aria-live="polite">${at < 0 ? "Chọn một hộp quà." : said ? `${rich(G[at][3])} ${vi(G[at][4])}` : `${rich(give(at))} ${vi(`Mẹ ơi, đây là ${G[at][2]} chúng con tặng mẹ.`)}`}</p>${open.size === G.length ? `<p class="gift-all">${rich("生日快乐！")} ${vi("Mở hết sáu hộp quà rồi!")}</p>` : ""}`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-gift]"); if (!b) return; at = +b.dataset.gift; said = false; draw(); K.say([[give(at), "jiejie"], [G[at][3], "mama"]], { each: (i) => { if (i && el.isConnected) { open.add(at); said = true; draw(); } } }); });
      draw();
    } });
})();
