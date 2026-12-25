/* YCT 3 Lesson 2, games of this unit: the sports wheel (book page 8, Let's learn) and the guessing game (the book's Guesswork, page 8) */
(() => {
  PcaYct.badge = '<svg class="medal" viewBox="0 0 48 48" aria-hidden="true"><path class="r" d="M14 3h8l4 14h-8zM34 3h-8l-4 14h8z"/><circle class="o" cx="24" cy="31" r="13"/><path class="s" d="M24 23l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>';
  /* the wheel: 运动 in the middle, the sports round it; a tap says the sentence and shows the picture */
  PcaYct.widget("wheel", { zh: "运动", vi: "Bánh xe thể thao", cls: "on-pale", note: "Chạm vào giữa để nghe câu hỏi, chạm vào một môn để trả lời. Ba môn có dấu sao là môn thêm cho các nan còn trống trong sách.",
    mount(el, { K, U, rich, zh, vi, src, hear, $, $$ }) {
      const S = U.sports, Q = "你喜欢什么运动？";
      el.innerHTML = `<div class="wh"><div class="wh-ring">${S.map(([z, p, v, pic, book], i) => `<button type="button" class="wh-k" style="--i:${i}" data-k="${i}"${book ? "" : ' data-extra="1"'}><img src="${src(pic)}" alt=""><span>${zh(z)}<small>${v}</small></span>${book ? "" : '<em aria-label="môn thêm">★</em>'}</button>`).join("")}<button type="button" class="wh-c" data-c><span>${zh("运动")}</span><small>thể thao</small></button></div>
        <div class="wh-say" aria-live="polite"></div></div>`;
      const box = $(".wh-say", el), show = (i, talk) => { $$("[data-k]", el).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.k === i)));
        if (i < 0) { box.innerHTML = `<p class="wh-q">${rich(Q)}</p>${vi("Bạn thích môn thể thao nào?")}<p class="wh-tip">Chạm vào một môn để trả lời.</p>`; if (talk) K.say(Q); return; }
        const [z, , v, pic] = S[i], t = `我喜欢${z}。`; box.innerHTML = `<img src="${src(pic)}" alt=""><div><p class="wh-a">${rich(t)}</p>${vi(`Tớ thích ${v}.`)} ${hear(t)}</div>`; if (talk) K.say([[Q], [t]]); };
      el.addEventListener("click", (e) => { const k = e.target.closest("[data-k]"); if (k) return show(+k.dataset.k, true); if (e.target.closest("[data-c]")) show(-1, true); });
      show(-1, false);
    } });
  /* Guesswork: one child draws a card and acts the sport out, the team guesses 是……吗？, a right guess scores for that team */
  PcaYct.widget("guess", { zh: "猜一猜", vi: "Đoán môn qua động tác", cls: "", note: "Chia lớp thành hai đội. Một bạn rút thẻ, xem lén rồi úp lại và diễn động tác. Đội mình đoán bằng câu 是……吗？. Đoán đúng được một điểm, rồi đến lượt đội kia.",
    mount(el, { K, U, rich, zh, esc, src, $, shuffle }) {
      const S = U.sports, T = ["Đội Bóng rổ", "Đội Bóng đá"], pts = [0, 0]; let deck = shuffle(S.map((_, i) => i)), card = -1, open = false, turn = 0, said = "", wrong = new Set();
      const draw = () => { const c = S[card];
        el.innerHTML = `<div class="gs"><div class="gs-score">${T.map((t, i) => `<p class="${i === turn ? "is-turn" : ""}"><b>${esc(t)}</b><output>${pts[i]}</output></p>`).join("")}</div>
          <div class="gs-card${card < 0 ? " is-none" : open ? " is-open" : " is-down"}">${card < 0 ? `<p>Đến lượt <b>${esc(T[turn])}</b>. Một bạn lên rút thẻ.</p>` : open ? `<img src="${src(c[3])}" alt=""><p>${zh(c[0])}<small>${esc(c[2])}</small></p><span>Chỉ bạn diễn được xem!</span>` : `<p>Thẻ đã úp. Bạn diễn làm động tác, ${esc(T[turn])} đoán nhé!</p>`}</div>
          <div class="gs-go">${card < 0 || !open ? `<button type="button" class="btn btn-a" data-draw>${card < 0 ? "Rút thẻ" : "Xem lại thẻ"}</button>` : '<button type="button" class="btn btn-a" data-hide>Úp thẻ, bắt đầu diễn</button>'}</div>
          ${card >= 0 && !open ? `<div class="gs-opts">${S.map(([z, , v], i) => `<button type="button" class="yk${wrong.has(i) ? " is-wrong" : ""}" data-g="${i}"${wrong.has(i) ? " disabled" : ""}>${zh(`是${z}吗？`)}<small>${esc(v)}?</small></button>`).join("")}</div>` : ""}
          <p class="gs-say" aria-live="polite">${said}</p></div>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-draw]")) { if (card < 0) { if (!deck.length) deck = shuffle(S.map((_, i) => i)); card = deck.pop(); wrong = new Set(); said = ""; } open = true; draw(); return; }
        if (e.target.closest("[data-hide]")) { open = false; draw(); return; }
        const g = e.target.closest("[data-g]"); if (!g) return; const i = +g.dataset.g, z = S[i][0];
        if (i === card) { pts[turn]++; said = `${rich(`对，是${z}！`)} <span class="vi">Đúng rồi! ${esc(T[turn])} được một điểm.</span>`; K.say([[`是${z}吗？`], [`对，是${z}！`]]); card = -1; turn = 1 - turn; }
        else { wrong.add(i); said = `<span class="vi">Chưa đúng, đoán tiếp nào!</span>`; K.say(`是${z}吗？`); }
        draw(); });
      draw();
    } });
})();
