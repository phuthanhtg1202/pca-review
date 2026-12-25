/* YCT 2 Lesson 9, games of this unit: the lunch box (eaten or not eaten) and the animals to colour by ear (book page 45) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M10 8c-2 18 10 32 30 30 2 0 3-3 1-4C28 30 20 22 17 7c0-3-7-3-7 1z"/><path class="c" d="M10 8l1-5h5l1 4z"/></svg>';
  PcaYct.widget("lunch", { zh: "我的午饭", vi: "Hộp cơm trưa", cls: "on-pale", note: "Chạm một món để ăn. Chạm lần nữa để bỏ lại vào hộp. Mỗi lần chạm, trang đọc một câu.",
    mount(el, { K, U, rich, src, zh }) { const L = U.lunch, ate = new Set(); let last = -1;
      const row = (list, cls, head) => `<div class="lb-${cls}"><b>${head}</b>${list.length ? list.map((s) => `<button type="button" data-say="${s}">${rich(s)}</button>`).join("") : "<p>…</p>"}</div>`;
      const draw = () => { el.innerHTML = `<div class="lb"><ul class="lb-box">${L.map(([z, v, p], i) => `<li><button type="button" data-eat="${i}" aria-pressed="${ate.has(i)}" aria-label="${v}"><img src="${src(p)}" alt=""><span>${zh(z)}</span></button></li>`).join("")}</ul><div class="lb-say">${row(L.filter((_, i) => ate.has(i)).map((x) => `我吃了${x[3]}。`), "yes", "Ăn rồi")}${row(L.filter((_, i) => !ate.has(i)).map((x) => `我没吃${x[0]}。`), "no", "Chưa ăn")}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-eat]"); if (!b) return; last = +b.dataset.eat; const on = !ate.has(last); on ? ate.add(last) : ate.delete(last); draw(); el.querySelector(`[data-eat="${last}"]`).focus({ preventScroll: true }); K.say(on ? `我吃了${L[last][3]}。` : `我没吃${L[last][0]}。`); });
      draw();
    } });
  PcaYct.widget("paint", { zh: "涂颜色", vi: "Nghe rồi tô màu", cls: "on-pale", note: "Nghe câu, chạm đúng màu để tô con vật. Tô xong ba con thì có bức tranh mới.",
    mount(el, { K, U, rich, src, zh, shuffle }) { const P = U.paint; let want, got, at, msg;
      const start = () => { want = shuffle([0, 1, 2, 3]).slice(0, 3); got = [null, null, null]; at = 0; msg = "Bấm loa để nghe."; draw(); };
      const line = () => `${P.animals[at][0]}是${P.colours[want[at]][0]}的。`;
      const draw = () => { const done = at > 2; el.innerHTML = `<div class="pt"><ol>${P.animals.map(([z, v, p], i) => `<li${i === at ? ' class="is-at"' : ""}><img src="${src(p)}" alt="${v}"${got[i] === null ? "" : ` style="filter:${P.colours[got[i]][3]}"`}>${zh(z)}</li>`).join("")}</ol>${done ? `<div class="pt-c"><button type="button" class="yk" data-new>Tô bức mới</button></div>` : `<div class="pt-c"><button type="button" class="yk pt-hear" data-hear>${"Nghe"}</button>${P.colours.map(([z, v, x], i) => `<button type="button" data-c="${i}" style="--c:${x}" aria-label="${v}"><i></i>${zh(z)}</button>`).join("")}</div>`}<p class="pt-say" aria-live="polite">${msg}</p></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) { start(); K.say(line()); return; } if (e.target.closest("[data-hear]")) { K.say(line()); return; } const b = e.target.closest("[data-c]"); if (!b) return; const c = +b.dataset.c;
        if (c !== want[at]) { msg = "Chưa đúng màu. Nghe lại nhé!"; draw(); K.say(line()); return; }
        const s = line(); got[at] = c; at++; msg = at > 2 ? `${rich("真漂亮！")} Đẹp thật!` : rich(s); draw(); K.say(at > 2 ? [[s], ["真漂亮！"]] : [[s], [line()]]); });
      start();
    } });
})();
