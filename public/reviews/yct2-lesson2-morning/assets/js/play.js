/* YCT 2 Lesson 2, games of this unit: the sun that moves through the day, and My Schedule (book page 10) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z"/></svg>';
  PcaYct.widget("sun", { zh: "我的一天", vi: "Kéo mặt trời đi qua một ngày", cls: "sunny", note: "Kéo thanh hoặc chạm vào giờ. Nghe xem lúc ấy Tinh Tinh làm gì.",
    mount(el, { K, U, rich, src, vi, $, $$ }) {
      const D = U.day; let at = 0;
      el.innerHTML = `<div class="sun"><div class="sun-sky"><i class="sun-ball"></i><img alt=""><p class="sun-say" aria-live="polite"></p></div><input type="range" min="0" max="${D.length - 1}" step="1" value="0" aria-label="Giờ trong ngày"><div class="sun-h">${D.map(([h], i) => `<button type="button" class="yk" data-h="${i}">${h}:00</button>`).join("")}</div></div>`;
      const box = $(".sun", el), set = (i, talk) => { at = i; const [h, p, z, v, up, night] = D[i]; box.style.setProperty("--x", i / (D.length - 1)); box.style.setProperty("--up", up); box.dataset.sky = night === 1 ? "night" : night ? "dusk" : i ? "day" : "dawn"; $("img", box).src = src(p); $(".sun-say", box).innerHTML = `${rich(z)}${vi(v)}`; $("input", box).value = i; $("input", box).setAttribute("aria-valuetext", `${h} giờ`); $$("[data-h]", box).forEach((b, j) => b.setAttribute("aria-pressed", j === i)); if (talk) K.say(z); };
      $("input", box).addEventListener("input", (e) => { if (+e.target.value !== at) set(+e.target.value, true); }); el.addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (b) set(+b.dataset.h, true); }); set(0, false);
    } });
  PcaYct.widget("schedule", { zh: "时间表", vi: "Thời gian biểu của tớ", cls: "on-pale", note: "Chạm vào một ô để đổi giờ cho đúng với mình. Rồi nghe cả ngày và kể lại cho cả lớp.",
    mount(el, { K, U, zh, esc, src, slide }) {
      const P = U.plan, T = slide ? P.days.map((d) => [...d[2]]) : K.store.get("plan", P.days.map((d) => [...d[2]])), text = (j, h) => (h ? `我${h}点${P.acts[j][0]}。` : `我不${P.acts[j][0]}。`); let hot = "", said = "";
      const draw = () => { el.innerHTML = `<div class="tb2" data-clip><table><tr><th></th>${P.acts.map(([z, v, p]) => `<th><img src="${src(p)}" alt="">${zh(z)}<small>${v}</small></th>`).join("")}</tr>${P.days.map(([z, v], i) => `<tr><th><button type="button" class="yk" data-day="${i}">${zh(z)}<small>${esc(v)}</small></button></th>${P.acts.map((_, j) => `<td><button type="button" class="tb2-h${hot === `${i}:${j}` ? " is-hot" : ""}" data-cell="${i}:${j}">${T[i][j] ? `${T[i][j]}:00` : "không"}</button></td>`).join("")}</tr>`).join("")}</table></div><p class="tb2-say" aria-live="polite">${said || "Chạm tên ngày để nghe cả ngày đó."}</p>`; };
      el.addEventListener("click", (e) => { const c = e.target.closest("[data-cell]"), d = e.target.closest("[data-day]");
        if (c) { const [i, j] = c.dataset.cell.split(":").map(Number), H = P.acts[j][3]; T[i][j] = H[(H.indexOf(T[i][j]) + 1) % H.length]; if (!slide) K.store.set("plan", T); hot = c.dataset.cell; said = `${zh(P.days[i][0])}${zh(text(j, T[i][j]))}`; draw(); K.say([[P.days[i][0]], [text(j, T[i][j])]]); const f = el.querySelector(`[data-cell="${hot}"]`); f.focus({ preventScroll: true }); }
        else if (d) { const i = +d.dataset.day, L = P.acts.map((_, j) => text(j, T[i][j])); K.say([[P.days[i][0]], ...L.map((t) => [t])], { each: (k) => { hot = k ? `${i}:${k - 1}` : ""; said = zh(k ? L[k - 1] : P.days[i][0]); if (el.isConnected) draw(); } }); } });
      draw();
    } });
})();
