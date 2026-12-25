/* YCT 4 Lesson 3, games of this unit: the shop clock (open or closed?), the opposite cards of book page 15, and telling about the shop in the picture */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="c" d="M24 4 12 20h24z" fill="none" stroke-width="3"/><rect class="o" x="6" y="20" width="36" height="22" rx="5"/></svg>';
  PcaYct.widget("clock", { zh: "几点开门？", vi: "Đồng hồ cửa hàng", cls: "on-pale", note: "Cửa hàng mở từ 8 giờ rưỡi sáng đến 3 giờ chiều. Chạm một giờ: cửa hàng mở hay đóng? Nghe rồi nói theo.",
    mount(el, { K, U, rich, vi, src }) { const T = U.hours; let at = 1;
      const draw = () => { const [t, z, v, open] = T[at]; el.innerHTML = `<div class="clk"><figure class="clk-pic"><img src="${src(open ? "p-shop-open" : "p-shop-closed")}" alt="${open ? "Cửa hàng đang mở cửa" : "Cửa hàng đã đóng cửa"}"><figcaption class="clk-sign${open ? " is-open" : ""}">${rich(open ? "开门" : "关门")}</figcaption></figure><div class="clk-side"><p class="clk-time" aria-live="polite"><b>${t}</b></p><button type="button" class="clk-say" data-say="${z}">${rich(z)}${vi(v)}</button><div class="clk-b">${T.map(([t2], i) => `<button type="button" class="yk" data-h="${i}" aria-pressed="${i === at}">${t2}</button>`).join("")}</div></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (!b) return; at = +b.dataset.h; draw(); K.say(T[at][1]); el.querySelector(`[data-h="${at}"]`).focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("opposite", { zh: "找反义词", vi: "Tìm cặp ngược nghĩa", cls: "on-main", note: "Chạm một thẻ, rồi chạm thẻ có nghĩa ngược lại. Ghép đủ bốn cặp nhé!",
    mount(el, { K, U, rich, vi, src, shuffle }) { const P = U.opposites; let cards = [], pick = -1, done = [], msg = "";
      const deal = () => { cards = shuffle(P.flatMap((p, i) => p.map((c) => ({ ...c, pair: i })))); pick = -1; done = []; msg = "Chạm một thẻ để bắt đầu."; };
      const draw = () => { el.innerHTML = `<div class="opp"><ol class="opp-l">${cards.map((c, i) => { const ok = done.includes(c.pair); return `<li><button type="button" data-c="${i}" class="${ok ? "is-done" : i === pick ? "is-pick" : ""}"${ok ? " disabled" : ""} aria-label="${c.zh}, ${c.vi}"><img src="${src(c.pic)}" alt=""><span>${rich(c.zh)}${vi(c.vi)}</span></button></li>`; }).join("")}</ol><p class="opp-msg" aria-live="polite">${msg}</p>${done.length === P.length ? '<button type="button" class="yk" data-again>Chơi lại</button>' : ""}</div>`; };
      const focus = (i) => { const b = el.querySelector(i < 0 ? "[data-again], [data-c]:not([disabled])" : `[data-c="${i}"]`); if (b) b.focus({ preventScroll: true }); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { deal(); draw(); focus(-1); return; } const b = e.target.closest("[data-c]"); if (!b) return; const i = +b.dataset.c, c = cards[i];
        if (pick < 0 || pick === i) { pick = pick === i ? -1 : i; msg = pick < 0 ? "Chạm một thẻ để bắt đầu." : `Thẻ nào ngược nghĩa với “${c.vi}”?`; draw(); K.say(c.zh); focus(i); return; }
        const a = cards[pick]; if (a.pair === c.pair) { const [x, y] = P[c.pair]; done.push(c.pair); pick = -1; msg = done.length === P.length ? "Giỏi quá, ghép đủ bốn cặp rồi!" : `Đúng rồi! ${x.zh} là ${x.vi}, ${y.zh} là ${y.vi}.`; draw(); K.say(`${x.zh}，${y.zh}！`); focus(-1); }
        else { msg = `“${a.vi}” và “${c.vi}” không ngược nghĩa. Thử thẻ khác nhé.`; draw(); K.say(c.zh); focus(pick); } });
      deal(); draw();
    } });
  PcaYct.widget("sayshop", { zh: "说一说", vi: "Kể về cửa hàng trong tranh", cls: "on-pale", note: "Mỗi bạn chọn một từ rồi nói một câu về cửa hàng. Không nói trùng câu của bạn khác!",
    mount(el, { K, U, rich, vi, src }) { const S = U.sayshop; let used = [], at = -1;
      const draw = () => { el.innerHTML = `<div class="ss"><figure class="ss-pic"><img src="${src("p-sayshop")}" alt="Cô bán hàng sau quầy, kệ hàng có hoa quả, bút chì, cặp sách và sách"><span class="ss-sign">${rich("营业时间")}<b>7:00 – 16:30</b></span><span class="ss-clock">12:30</span></figure><div class="ss-side"><div class="ss-b">${S.map(([k], i) => `<button type="button" class="yk${used.includes(i) ? " is-used" : ""}" data-w="${i}" aria-pressed="${i === at}">${rich(k)}</button>`).join("")}</div><div class="ss-say" aria-live="polite">${at < 0 ? "<p>Chọn một từ để nghe một câu mẫu.</p>" : `<button type="button" data-say="${S[at][1]}">${rich(S[at][1])}</button>${vi(S[at][2])}`}</div><p class="ss-n">Đã nói ${used.length}/${S.length} câu</p></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-w]"); if (!b) return; at = +b.dataset.w; if (!used.includes(at)) used.push(at); draw(); K.say(S[at][1]); el.querySelector(`[data-w="${at}"]`).focus({ preventScroll: true }); });
      draw();
    } });
})();
