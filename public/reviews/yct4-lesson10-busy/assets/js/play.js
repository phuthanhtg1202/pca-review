/* YCT 4 Lesson 10, games of this unit: the film reel of 因为……所以…… (Let's try, page 50), and the four screens of 是在……看的 */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 12h36v8a4 4 0 0 0 0 8v8H6v-8a4 4 0 0 0 0-8z"/><path class="c" d="M30 12h3v24h-3z"/></svg>';
  PcaYct.widget("why", { zh: "为什么？", vi: "Cuộn phim vì sao", cls: "on-main", note: "Chạm một khung phim, rồi chọn lý do 因为 hợp với nó. Ghép đúng là máy chiếu đọc cả câu.",
    mount(el, { K, U, rich, zh, vi, src, $, $$ }) { const Y = U.why, got = new Set(); let at = 0, miss = -1;
      el.innerHTML = `<div class="rl"><ol class="rl-strip">${Y.map(([, , , r, , p], i) => `<li><button type="button" data-f="${i}" aria-pressed="${i === at}"><img src="${src(p)}" alt=""><span lang="zh-CN">${zh(r)}</span></button></li>`).join("")}</ol>
        <div class="rl-screen" aria-live="polite"></div><div class="rl-chips">${Y.map(([l, z, v], i) => ({ l, z, v, i })).sort((a, b) => a.l.localeCompare(b.l)).map((c) => `<button type="button" class="yk" data-r="${c.i}"><b>${c.l}</b>${zh(c.z)}<small>${K.esc(c.v)}</small></button>`).join("")}</div></div>`;
      const full = (i) => `因为${Y[i][1]}，${Y[i][3]}`;
      const show = () => { const [, z, v, r, rv] = Y[at], ok = got.has(at);
        $$("[data-f]", el).forEach((b, i) => { b.setAttribute("aria-pressed", i === at); b.classList.toggle("is-got", got.has(i)); });
        $$("[data-r]", el).forEach((b) => { const i = +b.dataset.r; b.classList.toggle("is-used", got.has(i)); b.classList.toggle("is-wrong", i === miss); });
        $(".rl-screen", el).innerHTML = ok ? `<button type="button" class="rl-say" data-say="${K.esc(full(at))}">${rich(full(at))}${vi(`Vì ${v}, ${rv}`)}</button>` : `<p class="rl-gap"><span lang="zh-CN">${rich("因为")}</span><i>?</i><span lang="zh-CN">${rich(r)}</span></p>${vi(miss >= 0 ? `Chưa khớp. “${Y[miss][2]}” không phải lý do. Thử lý do khác nhé!` : `…, ${rv} Vì sao thế nhỉ?`)}`;
        if (got.size === Y.length) $(".rl-screen", el).insertAdjacentHTML("beforeend", '<p class="rl-done">Cả sáu khung phim đều khớp! <button type="button" class="yk" data-again>Chiếu lại</button></p>'); };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-again]")) { got.clear(); at = 0; miss = -1; show(); return; }
        const f = e.target.closest("[data-f]"); if (f) { at = +f.dataset.f; miss = -1; show(); if (!got.has(at)) K.say(Y[at][3]); return; }
        const r = e.target.closest("[data-r]"); if (!r || got.has(at)) return; const i = +r.dataset.r;
        if (i === at) { got.add(at); miss = -1; show(); K.say(full(at)); const n = Y.findIndex((_, k) => !got.has(k)); if (n >= 0) setTimeout(() => { if (!got.has(n)) { at = n; show(); } }, 3200); }
        else { miss = i; show(); K.say(Y[i][1]); }
      });
      show();
    } });
  PcaYct.widget("screens", { zh: "是在哪儿看的？", vi: "Xem ở đâu?", cls: "on-pale", note: "Bạn xem phim ở đâu? Chạm một màn hình để nói.",
    mount(el, { K, U, rich, zh, vi, src, $, $$ }) { const S = U.screens; let at = -1;
      el.innerHTML = `<div class="sc"><button type="button" class="sc-ask" data-say="你是在哪儿看的？">${rich("你是在哪儿看的？")}${vi("Cậu xem ở đâu?")}</button><ul class="sc-tv">${S.map(([p, v, pic], i) => `<li><button type="button" data-s="${i}" aria-pressed="false"><img src="${src(pic)}" alt="${K.esc(v)}"><span lang="zh-CN">${zh(p)}</span></button></li>`).join("")}</ul><div class="sc-say" aria-live="polite"></div></div>`;
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; at = +b.dataset.s; const [p, v] = S[at], t = `我是在${p}看的。`;
        $$("[data-s]", el).forEach((x, i) => x.setAttribute("aria-pressed", i === at)); $(".sc-say", el).innerHTML = `<button type="button" data-say="${t}">${rich(t)}${vi(`Tớ xem ${v}.`)}</button>`; K.say(t); });
    } });
})();
