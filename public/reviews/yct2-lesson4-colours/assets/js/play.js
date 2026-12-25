/* YCT 2 Lesson 4, games of this unit: the traffic light with the ducklings, and four animals to colour (book page 20) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M7 28c0-4 4-6 9-5 1-9 6-14 12-14 6 0 10 4 10 9l6 2-6 3c0 10-5 17-16 17C13 40 7 35 7 28z"/><circle class="c" cx="30" cy="17" r="2.2"/></svg>';
  PcaYct.widget("light", { zh: "红绿灯", vi: "Đèn giao thông của đàn vịt", cls: "road", note: "Chạm vào một ngọn đèn. Đàn vịt đi, chạy hay đứng lại?",
    mount(el, { K, U, rich, vi, src }) {
      const L = U.light; let on = -1, k = 0;
      const draw = () => { el.innerHTML = `<div class="tl" data-on="${on < 0 ? "" : L[on][3]}"><div class="tl-post">${L.map(([z, , v, c], i) => `<button type="button" class="tl-${c}" data-l="${i}" aria-pressed="${i === on}" aria-label="${v}"></button>`).join("")}</div><div class="tl-road"><div class="tl-ducks" ${k ? `data-k="${k % 2}"` : ""}><img src="${src("p-duckmum")}" alt=""><img src="${src("p-duck")}" alt=""><img src="${src("p-duck")}" alt=""></div><p class="tl-say" aria-live="polite">${on < 0 ? `${rich("现在可以过马路吗？")}${vi("Bây giờ sang đường được chưa?")}` : `${rich(L[on][1])}${vi(L[on][2])}`}</p></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-l]"); if (!b) return; on = +b.dataset.l; k++; draw(); K.say(L[on][1]); el.querySelector(`[data-l="${on}"]`).focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("paint", { zh: "涂颜色", vi: "Tô màu bốn con vật", cls: "on-pale", note: "Chọn một con vật, chọn một màu. Nghe câu hỏi và câu trả lời.",
    mount(el, { K, U, rich, vi, src, zh, esc }) {
      const P = U.paint, col = [1, 0, 2, 3]; let at = 0;
      const draw = () => { const [a, av] = P.animals[at], [c, cv] = P.colours[col[at]]; el.innerHTML = `<div class="pt"><ol>${P.animals.map(([z, v, p], i) => `<li><button type="button" data-a="${i}" aria-pressed="${i === at}" aria-label="${v}"><img src="${src(p)}" alt="" style="filter:${P.colours[col[i]][3]}">${zh(z)}</button></li>`).join("")}</ol><div class="pt-c">${P.colours.map(([z, v, x], i) => `<button type="button" data-c="${i}" aria-pressed="${i === col[at]}" style="--c:${x}" aria-label="${v}"><i></i>${zh(z)}</button>`).join("")}</div><p class="pt-say" aria-live="polite">${rich(`我的${a}是${c}的。`)}${vi(`${av[0].toUpperCase()}${av.slice(1)} của tớ ${cv}.`)}</p></div>`; };
      el.addEventListener("click", (e) => { const a = e.target.closest("[data-a]"), c = e.target.closest("[data-c]"); if (!a && !c) return; if (a) at = +a.dataset.a; else col[at] = +c.dataset.c; draw(); const z = P.animals[at][0]; K.say(a ? `你的${z}是什么颜色的？` : `我的${z}是${P.colours[col[at]][0]}的。`); el.querySelector(a ? `[data-a="${at}"]` : `[data-c="${col[at]}"]`).focus({ preventScroll: true }); });
      draw();
    } });
})();
