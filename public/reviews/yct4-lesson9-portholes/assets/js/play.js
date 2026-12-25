/* YCT 4 Lesson 9, the game of this unit: four portholes, four trips, eight clues */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="21"/><path class="c" d="M8 27l32-13-9 22-6-8z"/></svg>';
  PcaYct.widget("trips", { zh: "哪次旅行？", vi: "Bốn ô cửa, bốn chuyến đi", cls: "on-pale", note: "Nghe câu kể. Đó là chuyến đi nào? Nhìn thời gian và cách đi ghi dưới ô cửa.",
    mount(el, { K, U, rich, zh, src, shuffle, $, $$ }) { const T = U.trips, Q = T.flatMap((t, i) => t[5].map((s) => [s, i])); let q = shuffle(Q), at = null, n = 0;
      el.innerHTML = `<div class="po"><ul>${T.map(([z, v, p, a, b], i) => `<li><button type="button" data-po="${i}"><span class="po-w"><img src="${src(p)}" alt=""><i></i></span><b>${zh(z)}</b><small>${a}<br>${b}</small></button></li>`).join("")}</ul><div class="po-c"><button type="button" class="btn btn-a yk" data-clue>Nghe câu kể</button><p aria-live="polite">Bốn ô cửa đang kéo màn. Nghe rồi mở!</p></div></div>`;
      const msg = (t) => { $(".po-c p", el).innerHTML = t; }, btn = $("[data-clue]", el), B = $$("[data-po]", el);
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if (b === btn) { if (!at) { if (!q.length) { q = shuffle(Q); n = 0; } at = q.pop(); B.forEach((x) => x.classList.remove("is-open")); btn.textContent = "Nghe lại"; msg("Chuyến đi nào vậy?"); } K.say(at[0]); return; }
        const i = +b.dataset.po; if (!at) { b.classList.toggle("is-open"); K.say(T[i][0]); return; }
        if (i === at[1]) { n++; b.classList.add("is-open"); msg(`${rich(at[0])} Đúng rồi, chuyến đi ${T[i][1]}! ${n === Q.length ? "Bạn mở hết tám câu." : `${n} trên ${Q.length}.`}`); K.say(at[0]); at = null; btn.textContent = n === Q.length ? "Chơi lại" : "Câu tiếp theo"; } else msg(`Chuyến này đi ${T[i][3].toLowerCase()}, ${T[i][4].toLowerCase()}. Nghe lại nhé.`); }); } });
})();
