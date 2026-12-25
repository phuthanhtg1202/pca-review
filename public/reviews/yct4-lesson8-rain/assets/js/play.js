/* YCT 4 Lesson 8, games of this unit: the umbrella stand by the door (book page 39), the turtle's car to speed up or slow down,
   and the reading half of the book's test (page 42), where each question has its own three words */
(() => {
  PcaYct.badge = '<svg class="drop" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 5C19 14 11 22 11 30a13 13 0 0 0 26 0c0-8-8-16-13-25z"/></svg>';
  const C = [["红色", "đỏ", "u-red"], ["黄色", "vàng", "u-yellow"], ["绿色", "xanh lá", "u-green"], ["蓝色", "xanh lam", "u-blue"]];
  PcaYct.widget("umbrellas", { zh: "哪把雨伞？", vi: "Cầm ô nào đây?", cls: "on-pale", note: "Trời sắp mưa! Chạm vào một chiếc ô trên giá. Mẹ sẽ nói cho bạn biết có cầm được không.",
    mount(el, { K, rich, vi, zh, src, line, talk, $, $$ }) {
      let pick = -1;
      const said = (i) => (i === 3 ? [["mama", "别拿蓝色的雨伞，那个坏了。", "Đừng cầm cái ô màu xanh lam, cái đó hỏng rồi."]] : [["mingming", `我拿${C[i][0]}的雨伞。`, `Con cầm ô màu ${C[i][1]}.`], ["mama", "好。", "Ừ, được."]]);
      const draw = () => { el.innerHTML = `<div class="um"><button type="button" class="um-ask" data-say="要下雨了，你拿雨伞了吗？" data-who="mama">${rich("要下雨了，你拿雨伞了吗？")}<small>Trời sắp mưa rồi, con cầm ô chưa?</small></button>
        <div class="um-stand" role="group" aria-label="Giá ô">${C.map(([z, v, p], i) => `<button type="button" class="um-u${pick === i ? (i === 3 ? " is-bad" : " is-on") : ""}" data-u="${i}" aria-pressed="${pick === i}"><img src="${src(p)}" alt="Ô màu ${v}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
        <div class="um-say" aria-live="polite">${pick < 0 ? "<p>Chưa cầm ô nào. Chọn một chiếc nhé!</p>" : `<ol class="yb">${said(pick).map((l, j) => line(l, j)).join("")}</ol>${pick === 3 ? "" : `<p class="um-like">${rich(`我喜欢${C[pick][0]}的雨伞。`)} ${vi(`Tớ thích ô màu ${C[pick][1]}. Còn bạn, bạn thích ô màu gì?`)}</p>`}`}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-u]"); if (!b) return; pick = +b.dataset.u; draw(); K.say(talk(said(pick))); const f = $(`[data-u="${pick}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
  const S = [["你开得太慢了，快一点儿吧！", "Cậu lái chậm quá, nhanh lên một chút đi!"], ["不快也不慢，很好！", "Không nhanh cũng không chậm, tốt lắm!"], ["你开得太快了，慢一点儿吧！", "Cậu lái nhanh quá, chậm lại một chút đi!"]];
  PcaYct.widget("speed", { zh: "快一点儿，慢一点儿", vi: "Xe của rùa", cls: "on-main", note: "Kéo thanh trượt hoặc bấm + và − để rùa lái nhanh hơn hay chậm hơn. Thỏ sẽ nói gì?",
    mount(el, { K, rich, vi, src, $ }) {
      let v = 1; const band = () => (v <= 2 ? 0 : v === 3 ? 1 : 2);
      el.innerHTML = `<div class="sp"><div class="sp-road" aria-hidden="true"><img src="${src("p-car")}" alt=""></div><div class="sp-r"><button type="button" data-d="-1" aria-label="Chậm hơn">−</button><input type="range" min="1" max="5" value="${v}" aria-label="Tốc độ xe của rùa"><button type="button" data-d="1" aria-label="Nhanh hơn">+</button></div><div class="sp-say" aria-live="polite"></div></div>`;
      const show = () => { el.style.setProperty("--sp", `${(7 - v) * 1.3}s`); el.dataset.band = band(); $("input", el).value = v; const [t, m] = S[band()]; $(".sp-say", el).innerHTML = `<button type="button" data-say="${t}" data-who="tuzi">${rich(t)}<small>${m}</small></button>`; };
      const go = (n) => { const b = band(); v = Math.max(1, Math.min(5, n)); show(); if (band() !== b) K.say([[S[band()][0], "tuzi"]]); };
      el.addEventListener("input", (e) => { if (e.target.matches("input")) go(+e.target.value); });
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) go(v + +b.dataset.d); });
      show();
    } });
  PcaYct.widget("gaps", { zh: "读一读，选一选", vi: "Đọc rồi chọn từ (câu 5 đến 8)", cls: "on-pale", note: "Đọc hai câu, chọn từ đúng cho chỗ trống. Chọn đúng thì nghe cả hai câu.",
    mount(el, { K, x, rich, vi, talk, $$ }) {
      const G = x.gaps, done = {}, full = (g) => g.lines.map(([w, t]) => [w, t.replace("___", g.a)]);
      const gap = (t, g, i) => rich(t.replace("___", `⟦${done[i] ? g.a : ""}⟧`)).replace(/⟦(.*?)⟧/, (_, y) => `<span class="yt-gap${y ? " is-in" : ""}">${y}</span>`);
      const draw = () => { el.innerHTML = `<ol class="gp">${G.map((g, i) => `<li data-i="${i}"><b class="gp-n">${i + 5}</b><p class="gp-t">${g.lines.map(([, t], j) => `<span><i>${"AB"[j]}</i>${t.includes("___") ? gap(t, g, i) : rich(t)}</span>`).join("")}</p><div class="gp-o">${g.o.map((o, k) => `<button type="button" data-o="${o}"${done[i] ? " disabled" : ""} class="${done[i] && o === g.a ? "is-right" : ""}"><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(g.vi)}` : ""}</p></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const li = b.closest("li"), i = +li.dataset.i, g = G[i];
        if (b.dataset.o !== g.a) { b.disabled = true; b.classList.add("is-wrong"); li.querySelector(".fb").textContent = "Chưa đúng. Đọc lại rồi thử nhé!"; return; }
        done[i] = true; draw(); K.say(talk(full(g))); });
      draw();
    } });
})();
