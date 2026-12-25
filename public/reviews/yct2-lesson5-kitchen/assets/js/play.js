/* YCT 2 Lesson 5, games of this unit: the four pots (guess, then lift the lid) and the dice game of book page 25 for two teams */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="19"/><circle class="c" cx="24" cy="24" r="11"/></svg>';
  PcaYct.widget("pots", { zh: "猜一猜", vi: "Đoán rồi mở nắp", cls: "on-pale", note: "Chọn một chiếc nồi để hỏi. Đoán 会 hay 不会, rồi xem bếp trưởng trả lời.",
    mount(el, { K, U, rich, src, vi, zh }) {
      const P = U.pots, open = {}; let at = -1;
      const ans = (i) => `${P[i][3] ? "会，我会做" : "不会，我不会做"}${P[i][0]}。`;
      const draw = () => { const done = Object.keys(open).length, hit = Object.values(open).filter(Boolean).length;
        el.innerHTML = `<div class="pots"><ol>${P.map(([, v, p], i) => `<li><button type="button" data-pot="${i}" class="${i === at ? "is-at" : ""}" aria-label="${i in open ? v : `Nồi ${i + 1}`}"><img src="${src(i in open ? p : "p-pot")}" alt="">${i in open ? "" : `<b>${i + 1}</b>`}</button></li>`).join("")}</ol><div class="pot-say" aria-live="polite">${at < 0 ? "<p>Chọn một chiếc nồi.</p>" : at in open ? `<p>${rich(ans(at))} ${vi(open[at] ? "Bạn đoán đúng!" : "Chưa đúng, thử nồi khác nhé.")}</p>` : `<p>${rich(`你会不会做${P[at][0]}？`)} ${vi(`Có biết làm ${P[at][1]} không?`)}</p><span><button type="button" class="yk" data-g="1">${zh("会")}</button><button type="button" class="yk" data-g="0">${zh("不会")}</button></span>`}${done === P.length ? `<p><b>Đoán đúng ${hit} trên ${P.length} nồi.</b> <button type="button" class="yk" data-again>Chơi lại</button></p>` : ""}</div></div>`; };
      el.addEventListener("click", (e) => { const p = e.target.closest("[data-pot]"), g = e.target.closest("[data-g]");
        if (e.target.closest("[data-again]")) { for (const k in open) delete open[k]; at = -1; return draw(); }
        if (p) { at = +p.dataset.pot; draw(); K.say(at in open ? ans(at) : `你会不会做${P[at][0]}？`); el.querySelector(`[data-pot="${at}"]`).focus({ preventScroll: true }); }
        else if (g) { open[at] = +g.dataset.g === P[at][3]; draw(); K.say(ans(at)); el.querySelector(`[data-pot="${at}"]`).focus({ preventScroll: true }); } });
      draw();
    } });
  PcaYct.widget("dice", { zh: "掷骰子", vi: "Cờ xúc xắc hai đội", cls: "on-main", note: "Gieo xúc xắc rồi đi. Đến ô nào thì hỏi đáp theo hình ô đó, xong được cộng hoặc trừ bước.",
    mount(el, { K, U, rich, src, vi, $ }) {
      const B = U.board, pos = [-1, -1]; let turn = 0, die = 0, step = "roll", msg = "Đội Đỏ gieo trước.";
      const NAME = ["Đội Đỏ", "Đội Vàng"], end = B.length - 1;
      const draw = () => { const at = pos[turn], t = at >= 0 && step !== "roll" ? B[at] : null; el.innerHTML = `<div class="dc"><ol class="dc-b">${B.map(([p, , , n], i) => `<li class="${i === at && t ? "is-at" : ""}"><img src="${src(p)}" alt=""><b>${i === end ? "Đích" : i + 1}</b>${n ? `<i>${n > 0 ? "+" : "−"}${Math.abs(n)}</i>` : ""}<span>${pos.map((q, k) => (q === i ? `<u class="t${k}"></u>` : "")).join("")}</span></li>`).join("")}</ol><div class="dc-p"><output class="dc-die">${die || "?"}</output><div class="dc-say" aria-live="polite">${t ? `<p>${rich(step === "ask" ? t[1] : `${t[1]}${t[2]}`)}</p>` : ""}<p>${msg}</p></div>${step === "ask" ? '<button type="button" class="dc-go" data-ans>Xem câu trả lời</button>' : step === "ans" ? '<button type="button" class="dc-go" data-next>Xong lượt</button>' : `<button type="button" class="dc-go" data-roll>${step === "over" ? "Chơi lại" : "Gieo xúc xắc"}</button>`}</div></div>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-roll]")) { if (step === "over") { pos[0] = pos[1] = -1; turn = 0; } die = 1 + Math.floor(Math.random() * 6); pos[turn] = Math.min(end, pos[turn] + die); step = "ask"; msg = `${NAME[turn]} đi ${die} bước. Một bạn hỏi, một bạn trả lời.`; draw(); K.say(B[pos[turn]][1]); $("[data-ans]", el).focus({ preventScroll: true }); }
        else if (e.target.closest("[data-ans]")) { const n = B[pos[turn]][3]; step = "ans"; msg = n ? `Câu này ${n > 0 ? `được thêm ${n}` : `phải lùi ${-n}`} bước.` : "Đến đích rồi!"; draw(); K.say(B[pos[turn]][2]); $("[data-next]", el).focus({ preventScroll: true }); }
        else if (e.target.closest("[data-next]")) { const n = B[pos[turn]][3], won = pos[turn] === end || pos[turn] + n >= end; pos[turn] = Math.max(-1, Math.min(end, pos[turn] + n)); if (won) { msg = `${NAME[turn]} về đích trước!`; step = "over"; } else { turn = 1 - turn; step = "roll"; die = 0; msg = `Đến lượt ${NAME[turn]}.`; } draw(); $("[data-roll]", el).focus({ preventScroll: true }); } });
      draw();
    } });
})();
