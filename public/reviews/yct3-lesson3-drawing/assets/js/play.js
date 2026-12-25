/* YCT 3 Lesson 3, games of this unit: six covered easels (ask what is being drawn, the cloth slides off),
   and the little detective: six friends say what they were doing, until the real cake thief turns up. */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 5C12 5 4 13 4 23c0 9 7 16 15 16 3 0 4-2 4-4s-2-3-2-5 2-4 5-4h6c6 0 12-4 12-11C44 10 35 5 24 5z"/><circle class="c" cx="14" cy="21" r="3"/><circle class="c" cx="21" cy="13" r="3"/><circle class="c" cx="31" cy="13" r="3"/><circle class="c" cx="37" cy="21" r="3"/></svg>';
  PcaYct.widget("easels", { zh: "你在画什么呢？", vi: "Đoán tranh trên giá vẽ", cls: "on-main", note: "Chạm một giá vẽ để hỏi bạn đang vẽ gì. Nghe câu trả lời, tấm khăn sẽ mở ra.",
    mount(el, { K, U, rich, src, vi }) {
      const E = U.easels, open = new Set(); let at = -1;
      const draw = () => { el.innerHTML = `<ol class="easels">${E.map(([p, , v], i) => `<li><button type="button" data-ea="${i}" class="${open.has(i) ? "is-open" : ""}${i === at ? " is-at" : ""}" aria-label="Giá vẽ ${i + 1}${open.has(i) ? `: ${v}` : ""}"><span class="ea-pic"><img src="${src(p)}" alt=""><span class="cloth" aria-hidden="true"></span></span><b>${i + 1}</b></button></li>`).join("")}</ol>
        <p class="ea-say" aria-live="polite">${at < 0 ? "Chọn một giá vẽ." : open.has(at) ? `${rich(`我在画${E[at][1]}呢。`)} ${vi(`Tớ đang vẽ ${E[at][2]}.`)}` : `${rich("你在画什么呢？")} ${vi("Bạn đang vẽ gì thế?")}`}</p>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-ea]"); if (!b) return; const i = +b.dataset.ea; at = i; draw();
        K.say([["你在画什么呢？"], [`我在画${E[i][1]}呢。`]], { each: (k) => { if (k && el.isConnected && at === i) { open.add(i); draw(); } } }); });
      draw();
    } });
  PcaYct.widget("alibi", { zh: "谁吃了蛋糕？", vi: "Thám tử nhí", cls: "on-pale", note: "8 giờ sáng hôm qua, chiếc bánh kem biến mất! Chạm từng bạn để hỏi lúc đó bạn đang làm gì.",
    mount(el, { K, U, rich, src, vi }) {
      const A = U.alibi, asked = new Set(); let at = -1;
      const done = () => asked.size === A.length;
      const draw = () => { el.innerHTML = `<div class="ab"><ol class="ab-row">${A.map(([c, , v, p], i) => { const P = U.cast[c]; return `<li><button type="button" data-ab="${i}" class="${asked.has(i) ? "is-asked" : ""}${i === at ? " is-at" : ""}" aria-label="${P.vi}${asked.has(i) ? `: ${v}` : ""}"><img class="ab-face" src="${P.image}" alt=""><span class="ab-pic">${asked.has(i) ? `<img src="${src(p)}" alt="">` : "?"}</span><small>${P.vi}</small></button></li>`; }).join("")}</ol>
        <div class="ab-say" aria-live="polite">${at < 0 ? "<p>Hỏi đủ sáu bạn để tìm ra thủ phạm.</p>" : `<p>${rich("你在做什么呢？")} ${vi("Bạn đang làm gì thế?")}</p>${asked.has(at) ? `<p>${rich(`我在${A[at][1]}呢。`)} ${vi(`Tớ đang ${A[at][2]}.`)}</p>` : ""}`}</div>
        ${done() ? `<button type="button" class="ab-end" data-thief><img src="${src("a-cat-cake")}" alt=""><span>${rich("小猫在吃蛋糕呢！")} ${vi("Mèo con đang ăn bánh kìa! Thủ phạm là mèo con!")}</span></button>` : `<p class="ab-left">Còn ${A.length - asked.size} bạn chưa hỏi.</p>`}</div>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-thief]")) return K.say("小猫在吃蛋糕呢！");
        const b = e.target.closest("[data-ab]"); if (!b) return; const i = +b.dataset.ab; at = i; draw();
        K.say([["你在做什么呢？"], [`我在${A[i][1]}呢。`]], { each: (k) => { if (k && el.isConnected && at === i) { const last = !done(); asked.add(i); draw(); if (last && done()) setTimeout(() => el.isConnected && K.say("小猫在吃蛋糕呢！"), 1600); } } });
      });
      draw();
    } });
})();
