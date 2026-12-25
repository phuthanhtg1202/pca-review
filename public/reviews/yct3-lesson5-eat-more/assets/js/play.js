/* YCT 3 Lesson 5, games of this unit: the dumpling train that fills Tinh Tinh's tummy, the bingo of book page 23, and the class food survey of book page 25 */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 30c0-11 8-19 18-19s18 8 18 19z"/><path class="c" d="M12 28c2-3 4-3 6 0s4 3 6 0 4-3 6 0 4 3 6 0"/></svg>';

  /* the train: six carriages of food. Tap one: grandma hands it over, the tummy fills. Four bites, then 再吃几个 meets 不吃了，太饱了。 */
  PcaYct.widget("train", { zh: "小火车", vi: "Đoàn tàu bánh chẻo", cls: "on-main", note: "Chạm một toa tàu để bà đưa món ăn cho Tinh Tinh. Ăn đủ bốn món thì bụng no căng!",
    mount(el, { K, U, rich, src, vi }) {
      const T = U.train, FULL = 4, eaten = new Set(); let said = ["奶奶，我饿了。", "Bà ơi, cháu đói rồi."], done = false;
      const draw = () => { const n = eaten.size;
        el.innerHTML = `<div class="tr"><div class="tr-kid"><img src="${src("kid-tummy")}" alt=""><div class="tr-belly" role="meter" aria-valuemin="0" aria-valuemax="${FULL}" aria-valuenow="${n}" aria-label="Bụng no"><span class="lo">${rich("饿")}</span><i style="--n:${n / FULL}"></i><span class="hi">${rich("饱")}</span></div></div>
          <div class="tr-say" aria-live="polite"><p>${rich(said[0])} ${vi(said[1])}</p>${done ? '<button type="button" class="yk" data-again>Chơi lại</button>' : ""}</div>
          <ol class="tr-cars"><li class="tr-engine" aria-hidden="true"><img src="${src("p-engine")}" alt=""></li>${T.map(([z, v, p], i) => `<li><button type="button" data-car="${i}"${eaten.has(i) ? ' class="is-eaten"' : ""} aria-label="${v}"><img src="${src(eaten.has(i) ? "p-plate" : p)}" alt=""><span>${rich(z)}</span></button></li>`).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-again]")) { eaten.clear(); done = false; said = ["奶奶，我饿了。", "Bà ơi, cháu đói rồi."]; draw(); K.say([[said[0], "xingxing"]]); return; }
        const b = e.target.closest("[data-car]"); if (!b || done) return; const i = +b.dataset.car;
        if (eaten.has(i) && eaten.size < FULL) return;
        if (eaten.size >= FULL) { done = true; said = ["不吃了，太饱了。", "Cháu không ăn nữa đâu, no quá rồi."]; draw(); K.say([["再吃几个。", "nainai"], ["不吃了，太饱了。", "xingxing"]]); return; }
        const [z, v] = T[i]; eaten.add(i); said = [`谢谢奶奶！${z}太好吃了！`, `Cháu cảm ơn bà! ${v[0].toUpperCase()}${v.slice(1)} ngon quá!`]; draw();
        K.say([[`给你，${z}。`, "nainai"], [said[0], "xingxing"]]);
        if (eaten.size === FULL) said = ["再吃几个。", "Bà: Ăn thêm mấy cái nữa đi. Chạm một toa nữa xem sao!"], setTimeout(() => { if (el.isConnected && !done) draw(); }, 2600);
      });
      draw();
    } });

  /* bingo: nine words in a 3×3 grid. The teacher (or the button) calls a word; find it and circle it. Three in a row: Bingo! */
  PcaYct.widget("bingo", { zh: "听一听，圈一圈", vi: "Bingo từ mới", cls: "on-pale", note: "Bấm “Đọc từ” rồi nghe, tìm đúng chữ để khoanh. Được ba ô thẳng hàng là Bingo!",
    mount(el, { K, U, rich, shuffle }) {
      const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
      let G, got, call, msg, win;
      const reset = () => { G = shuffle(U.bingo.slice()); got = new Set(); call = -1; win = false; msg = "Bấm “Đọc từ” để bắt đầu."; };
      const draw = () => { el.innerHTML = `<div class="bg"><ol class="bg-grid">${G.map(([z, v], i) => `<li><button type="button" data-cell="${i}" class="${got.has(i) ? "is-got" : ""}"><span>${rich(z)}</span><small>${v}</small></button></li>`).join("")}</ol>
        <div class="bg-side"><button type="button" class="go" data-call>${win ? "Chơi lại" : "Đọc từ"}</button>${call >= 0 && !win ? `<button type="button" class="yk" data-again-say>Nghe lại</button>` : ""}<p class="bg-msg" aria-live="polite">${msg}</p></div></div>`; };
      const next = () => { const left = G.map((_, i) => i).filter((i) => !got.has(i)); call = left[Math.floor(Math.random() * left.length)]; msg = "Chữ nào vừa được đọc?"; draw(); K.say(G[call][0]); };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-call]")) { if (win) reset(); return next(); }
        if (e.target.closest("[data-again-say]")) return K.say(G[call][0]);
        const b = e.target.closest("[data-cell]"); if (!b || win || call < 0) return; const i = +b.dataset.cell;
        if (i !== call) { msg = "Chưa đúng, nghe lại rồi tìm nhé!"; draw(); K.say(G[call][0]); return; }
        got.add(i); win = LINES.some((L) => L.every((j) => got.has(j))); msg = win ? "Bingo! Ba ô thẳng hàng rồi!" : "Đúng rồi! Bấm “Đọc từ” để nghe chữ tiếp theo."; call = win ? -1 : call; draw(); K.say(G[i][0]);
      });
      reset(); draw();
    } });

  /* the survey: each child taps the food and the drink they like best; the bars grow, then the class's favourites are read out */
  PcaYct.widget("survey", { zh: "做调查", vi: "Cả lớp thích món gì nhất?", cls: "on-pale", note: "Mỗi bạn nói 我最爱吃… và 我最爱喝…, rồi chạm vào hình đó. Cuối cùng xem cả lớp thích món nào nhất.",
    mount(el, { K, U, rich, src, vi }) {
      const S = U.survey, n = S.map(() => 0); let msg = ["你最爱吃什么？", "Bạn thích ăn gì nhất?"];
      const best = (verb) => { const ids = S.map((_, i) => i).filter((i) => S[i][3] === verb); const top = Math.max(...ids.map((i) => n[i])); return top ? ids.find((i) => n[i] === top) : -1; };
      const draw = () => { const max = Math.max(1, ...n);
        el.innerHTML = `<div class="sv"><div class="sv-cols">${["吃", "喝"].map((verb) => `<div class="sv-col"><h4>${rich(`我最爱${verb}`)}</h4><ol>${S.map((s, i) => [s, i]).filter(([s]) => s[3] === verb).map(([[z, v, p], i]) => `<li><button type="button" data-vote="${i}" aria-label="${v}: ${n[i]}"><img src="${src(p)}" alt=""><span>${rich(z)}</span></button><div class="sv-bar"><i style="--n:${n[i] / max}"></i><b>${n[i]}</b></div></li>`).join("")}</ol></div>`).join("")}</div>
          <div class="sv-foot"><p aria-live="polite">${rich(msg[0])} ${vi(msg[1])}</p><span><button type="button" class="go" data-sum>Cả lớp thích nhất</button><button type="button" class="yk" data-clear>Làm lại</button></span></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-vote]");
        if (b) { const i = +b.dataset.vote, [z, v, , verb] = S[i]; n[i]++; msg = [`我最爱${verb}${z}。`, `Tớ thích ${verb === "吃" ? "ăn" : "uống"} ${v} nhất.`]; draw(); K.say(msg[0]); el.querySelector(`[data-vote="${i}"]`).focus({ preventScroll: true }); return; }
        if (e.target.closest("[data-clear]")) { n.fill(0); msg = ["你最爱吃什么？", "Bạn thích ăn gì nhất?"]; draw(); return; }
        if (e.target.closest("[data-sum]")) { const a = best("吃"), d = best("喝"); if (a < 0 || d < 0) { msg = ["你最爱喝什么？", "Bạn thích uống gì nhất? Chọn cả món ăn và đồ uống nhé."]; draw(); return; }
          msg = [`我们最爱吃${S[a][0]}，最爱喝${S[d][0]}。`, `Cả lớp thích ăn ${S[a][1]} và uống ${S[d][1]} nhất.`]; draw(); K.say([[`我们最爱吃${S[a][0]}。`], [`我们最爱喝${S[d][0]}。`]]); } });
      draw();
    } });
})();
