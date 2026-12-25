/* YCT 3 Lesson 6, games of this unit: the four morning jobs on the clothesline, and trying on everybody's shoes (book pages 28–29) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M17 6l-11 7 5 9 4-2v22h18V20l4 2 5-9-11-7c-1 4-4 6-7 6s-6-2-7-6z"/><circle class="c" cx="24" cy="26" r="2.4"/></svg>';
  PcaYct.widget("morning", { zh: "早上", vi: "Bốn việc buổi sáng", cls: "on-main", note: "Chạm từng việc trên dây phơi. Chị gái muốn giúp, em nói gì?",
    mount(el, { K, U, rich, vi, src, $ }) {
      const M = U.morning, done = new Set(); let at = -1;
      const draw = () => { const m = M[at]; el.innerHTML = `<div class="mo"><ol class="mo-line">${M.map(([p, z, v], i) => `<li><button type="button" data-job="${i}" class="${done.has(i) ? "is-done" : ""}" aria-pressed="${i === at}"><img src="${src(p)}" alt=""><span>${rich(z)}<small>${v}</small></span><b>${i + 1}</b></button></li>`).join("")}</ol>
        <div class="mo-talk" aria-live="polite">${at < 0 ? `<p class="mo-hint">Chạm vào việc số 1 để bắt đầu.</p>` : `<p class="mo-b is-jie"><img src="${U.cast.jiejie.image}" alt="">${rich(m[3])}${vi(m[4])}</p><p class="mo-b is-mei"><img src="${U.cast.yueyue.image}" alt="">${rich(m[5])}${vi(m[6])}</p>`}${done.size === M.length ? `<p class="mo-all">${rich("太好了！")} ${vi("Em tự làm hết rồi!")}</p>` : ""}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-job]"); if (!b) return; at = +b.dataset.job; draw(); const m = M[at];
        K.say([[m[3], "jiejie"], [m[5], "yueyue"]], { onEnd: () => { const was = done.size; done.add(at); if (el.isConnected) { draw(); if (done.size === M.length && was < M.length) K.say([["太好了！", "jiejie"]]); } } }); const f = $(`[data-job="${at}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("shoes", { zh: "试鞋", vi: "Thử giày của cả nhà", cls: "on-pale", note: "Nguyệt Nguyệt muốn thử giày. Chạm một đôi giày để hỏi: 我能穿你的鞋吗？ Ai trả lời 能?",
    mount(el, { K, U, rich, vi, src, $ }) {
      const S = U.shoes; let at = -1, got = false;
      const draw = () => { const s = S[at]; el.innerHTML = `<div class="sh"><ol class="sh-row">${S.map(([p, k, z, v, size], i) => `<li><button type="button" data-shoe="${i}" aria-pressed="${i === at}" style="--s:${size}"><img src="${src(p)}" alt=""><span>${rich(`${z}的鞋`)}<small>Giày của ${v.toLowerCase()}</small></span></button></li>`).join("")}</ol>
        <div class="sh-talk" aria-live="polite">${at < 0 ? `<p class="mo-hint">Chọn một đôi giày.</p>` : `<p class="mo-b is-mei"><img src="${U.cast.yueyue.image}" alt="">${rich("我能穿你的鞋吗？")}${vi("Em đi giày của bạn được không?")}</p>${got ? `<p class="mo-b is-${s[5].startsWith("能") ? "yes" : "no"}"><img src="${U.cast[s[1]].image}" alt="">${rich(s[5])}${vi(s[6])}</p>` : ""}`}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-shoe]"); if (!b) return; at = +b.dataset.shoe; got = false; draw(); const s = S[at];
        K.say([["我能穿你的鞋吗？", "yueyue"], [s[5], s[1]]], { each: (i) => { if (i && el.isConnected) { got = true; draw(); } } }); const f = $(`[data-shoe="${at}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
})();
