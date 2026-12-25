/* YCT 2 Lesson 6, games of this unit: the stall with the till, and the six notes of book page 30 */
(() => {
  const TXT = { 1: "一", 2: "两", 6: "六", 15: "十五", 50: "五十", 80: "八十" };
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 18h36l-5 22H11z"/><path class="c" d="M14 18a10 10 0 0 1 20 0"/></svg>';
  const note = ([n, z], zh, on) => `<button type="button" class="nt n${n}" data-note="${n}"${on ? "" : ""} aria-label="${n} 块"><b>${n}</b>${zh(z)}</button>`;
  PcaYct.widget("shop", { zh: "买东西", vi: "Mua hàng, trả tiền", cls: "on-pale", note: "Chạm món hàng để hỏi giá. Nghe giá rồi đưa các tờ tiền cho đủ, không thiếu, không thừa.",
    mount(el, { K, U, rich, src, vi, zh }) {
      const S = U.shop, N = U.notes; let at = -1, sum = 0, bag = [], msg = "";
      const price = (s) => `${TXT[s[4]]}块钱${s[2]}。`;
      const draw = () => { const s = S[at]; el.innerHTML = `<div class="shop"><ol class="shop-l">${S.map(([, v, , p], i) => `<li><button type="button" data-buy="${i}" class="${i === at ? "is-at" : ""}" aria-label="${v}"><img src="${src(p)}" alt="">${bag.includes(i) ? "<b>✓</b>" : ""}</button></li>`).join("")}</ol><div class="till"><div class="till-t" aria-live="polite">${s ? `<p>${rich(`${s[0]}多少钱${s[2]}？`)}</p><p>${rich(price(s))} ${vi(`${s[1]}, ${s[4]} đồng.`)}</p>` : "<p>Chọn một món trên quầy.</p>"}</div><p class="till-n"><b>${sum}</b> ${zh("块")} <span>${msg}</span></p><div class="till-b">${N.map((n) => note(n, zh)).join("")}</div>${sum ? '<button type="button" class="yk" data-clear>Lấy lại tiền</button>' : ""}</div></div>`; };
      const back = (q) => { const b = el.querySelector(q); if (b) b.focus({ preventScroll: true }); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-buy]"), n = e.target.closest("[data-note]");
        if (b) { at = +b.dataset.buy; sum = 0; msg = ""; draw(); K.say([[`${S[at][0]}多少钱${S[at][2]}？`], [price(S[at])]]); back(`[data-buy="${at}"]`); }
        else if (e.target.closest("[data-clear]")) { sum = 0; msg = ""; draw(); back("[data-note]"); }
        else if (n) { const v = +n.dataset.note, z = U.notes.find((x) => x[0] === v)[1]; if (at < 0 || msg === "Đủ tiền, mua được rồi!") return K.say(z); sum += v; const p = S[at][4]; let end = null; if (sum === p) { msg = "Đủ tiền, mua được rồi!"; if (!bag.includes(at)) bag.push(at); end = "谢谢！"; } else if (sum > p) { msg = "Nhiều quá, lấy lại nhé."; end = "太多了！"; } else msg = `Còn thiếu ${p - sum}.`; draw(); K.say(end ? [[z], [end]] : z); back(`[data-note="${v}"]`); } });
      draw();
    } });
  PcaYct.widget("money", { zh: "人民币", vi: "Sáu tờ tiền", cls: "on-main", note: "Chạm từng tờ để nghe. Rồi nghe và tìm: tờ nào vừa được đọc?",
    mount(el, { K, U, zh, shuffle }) {
      const N = U.notes; let q = null, left = [], ok = 0, msg = "Chạm từng tờ để nghe.";
      const draw = () => { el.innerHTML = `<div class="money"><div class="money-l">${N.map((n) => note(n, zh)).join("")}</div><p aria-live="polite">${msg}</p><button type="button" class="money-go" data-find>${q ? "Nghe lại" : "Nghe và tìm"}</button></div>`; };
      const ask = () => { q = left.pop() || null; if (!q) { msg = `Tìm đúng ngay ${ok} trên ${N.length} tờ.`; return draw(); } msg = "Tờ nào nhỉ?"; draw(); K.say(q[1]); q.miss = false; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-find]")) { if (q) return K.say(q[1]); ok = 0; left = shuffle([...N]); ask(); el.querySelector("[data-find]").focus({ preventScroll: true }); return; } const b = e.target.closest("[data-note]"); if (!b) return; const n = N.find((x) => x[0] === +b.dataset.note); if (!q) return K.say(n[1]);
        if (n === q) { if (!q.miss) ok++; msg = "Đúng rồi!"; const p = el.querySelector("p"); p.textContent = msg; setTimeout(() => el.isConnected && ask(), 700); } else { q.miss = true; el.querySelector("p").textContent = `Đó là tờ ${n[0]}. Nghe lại nhé.`; K.say(q[1]); } });
      draw();
    } });
})();
