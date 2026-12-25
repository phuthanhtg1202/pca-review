/* YCT 3 Lesson 10, games of this unit: guess which of four tigers wins and watch them race (book page 49: 你觉得谁能跑第一？),
   and the guessing cards for the book's Guesswork game (page 48) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="c" d="M15 2h8l3 14h-8zM33 2h-8l-3 14h8z"/><circle class="o" cx="24" cy="31" r="14"/><path class="c" d="M24 22l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>';
  const T = [["胖的", "béo", "t-pang"], ["瘦的", "gầy", "t-shou"], ["大的", "to", "t-da"], ["小的", "nhỏ", "t-xiao"]], PL = ["第一", "第二", "第三", "第四"];
  PcaYct.widget("race", { zh: "谁能跑第一？", vi: "Đoán xem ai về nhất", cls: "on-main", note: "Chạm vào chú hổ bạn đoán sẽ về nhất. Bốn chú hổ chạy ngay!",
    mount(el, { K, rich, vi, src, shuffle, $, $$ }) { let guess = -1, order = null, timer = 0;
      const ask = () => `${rich("你觉得谁能跑第一？")}${vi("Cậu đoán con nào về nhất? Chạm vào một chú hổ.")}`;
      const draw = () => { el.innerHTML = `<div class="rc"><ol class="rc-lanes">${T.map(([z, v, p], i) => `<li><i class="rc-n" aria-hidden="true">${i + 1}</i><button type="button" data-t="${i}" aria-label="Hổ ${v}"><img src="${src(p)}" alt=""><span>${rich(z)}</span></button></li>`).join("")}</ol><div class="rc-say" aria-live="polite">${ask()}</div></div>`; };
      const run = (i) => { guess = i; order = shuffle(T.map((_, k) => k)); const out = $(".rc-say", el);
        $$("[data-t]", el).forEach((b) => { const k = +b.dataset.t, r = order.indexOf(k); b.disabled = true; b.classList.toggle("is-me", k === i); b.style.transition = `left ${2 + r * 0.55 + Math.random() * 0.2}s cubic-bezier(.35,.05,.45,1)`; });
        out.innerHTML = rich("跑！"); K.say("跑！");
        requestAnimationFrame(() => requestAnimationFrame(() => $$("[data-t]", el).forEach((b) => b.classList.add("is-run"))));
        clearTimeout(timer); timer = setTimeout(() => { if (!el.isConnected) return; const a = `${T[order[0]][0]}第一！`, b = `${T[order[3]][0]}跑得最慢。`;
          $$("[data-t]", el).forEach((x) => x.insertAdjacentHTML("beforeend", `<b class="rc-place is-${order.indexOf(+x.dataset.t) + 1}">${rich(PL[order.indexOf(+x.dataset.t)])}</b>`));
          out.innerHTML = `<p>${rich(a)}${vi(`Chú hổ ${T[order[0]][1]} về nhất!`)}</p><p>${rich(b)}${vi(`Chú hổ ${T[order[3]][1]} chạy chậm nhất.`)}</p><p class="rc-end">${guess === order[0] ? "Bạn đoán đúng rồi!" : "Chưa đúng. Đoán lại nhé!"} <button type="button" class="yk" data-again>Chạy lại</button></p>`;
          K.say([[a], [b]]); }, 3900); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { draw(); K.say("你觉得谁能跑第一？"); $("[data-t]", el).focus({ preventScroll: true }); return; } const b = e.target.closest("[data-t]"); if (b && !b.disabled) run(+b.dataset.t); });
      draw();
    } });
  const C = [["老虎", "con hổ"], ["第一", "về nhất"], ["胖", "béo"], ["瘦", "gầy"], ["跑得快", "chạy nhanh"], ["跑得慢", "chạy chậm"], ["吃得多", "ăn nhiều"], ["不知道", "không biết"], ["熊猫", "gấu trúc"], ["猴子", "con khỉ"], ["飞机", "máy bay"], ["运动鞋", "giày thể thao"]];
  PcaYct.widget("guess", { zh: "猜一猜", vi: "Thẻ đoán từ", cls: "on-pale", note: "Một bạn bấm “Xem thẻ” rồi diễn tả bằng động tác, không nói. Cả đội đoán. Đoán đúng thì cộng điểm cho đội.",
    mount(el, { K, rich, vi, shuffle, $ }) { let deck = shuffle(C.map((_, i) => i)), at = 0, open = false; const pts = [0, 0], TM = ["Đội Hổ", "Đội Gấu trúc"];
      const draw = () => { const [z, v] = C[deck[at]]; el.innerHTML = `<div class="gs"><div class="gs-card${open ? " is-open" : ""}">${open ? `<button type="button" class="gs-word" data-say="${z}">${rich(z)}</button>${vi(v)}` : `<b aria-hidden="true">?</b><button type="button" class="btn btn-a" data-open>Xem thẻ</button>`}<small>Thẻ ${at + 1}/${C.length}</small></div><div class="gs-side">${TM.map((t, i) => `<div class="gs-team"><span>${t}</span><output>${pts[i]}</output><button type="button" class="yk" data-pt="${i}"${open ? "" : " disabled"}>Đoán đúng +1</button></div>`).join("")}<button type="button" class="yk" data-next>Thẻ mới</button></div></div>`; };
      el.addEventListener("click", (e) => { const t = e.target;
        if (t.closest("[data-open]")) { open = true; draw(); K.say(C[deck[at]][0]); $(".gs-word", el).focus({ preventScroll: true }); return; }
        const p = t.closest("[data-pt]"); if (p) { pts[+p.dataset.pt]++; K.say("对了！"); }
        if (p || t.closest("[data-next]")) { at++; if (at >= C.length) { deck = shuffle(deck); at = 0; } open = false; draw(); $("[data-open]", el).focus({ preventScroll: true }); } });
      draw();
    } });
})();
