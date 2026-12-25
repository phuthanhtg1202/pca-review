/* YCT 2 Lesson 3, games of this unit: hide and seek in the room, and up, down, left, right */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="5" y="9" width="38" height="30" rx="4"/><circle class="c" cx="24" cy="24" r="4.5"/></svg>';
  PcaYct.widget("hide", { zh: "捉迷藏", vi: "Trốn tìm trong phòng", cls: "on-pale", note: "Món đồ trốn ở một trong bốn chỗ. Chạm vào từng chỗ để tìm, nghe câu trả lời.",
    mount(el, { K, U, rich, src, vi, shuffle }) {
      const H = U.hide; let order = shuffle(H.things.map((_, i) => i)), n = 0, at = 0, seen = [], found = false;
      const next = () => { const old = at; do at = Math.floor(Math.random() * H.places.length); while (at === old); seen = []; found = false; };
      const draw = (say) => { const [t, v, p] = H.things[order[n % order.length]];
        el.innerHTML = `<div class="hide"><div class="hide-q"><img src="${src(p)}" alt=""><p>${rich(`${t}呢？`)}${vi(`${v} đâu rồi?`)}</p><button type="button" class="yk" data-next ${found ? "" : "hidden"}>Tìm món khác</button></div><ol>${H.places.map(([, pv, pp], i) => `<li><button type="button" data-spot="${i}" class="${seen.includes(i) ? (found && i === at ? "is-here" : "is-no") : ""}" aria-label="Tìm ${pv}"><img src="${src(pp)}" alt="">${found && i === at ? `<img class="hide-t" src="${src(p)}" alt="">` : ""}</button></li>`).join("")}</ol><p class="hide-say" aria-live="polite">${say || "Chạm vào một chỗ để tìm."}</p></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-next]")) { n++; next(); draw(); K.say(`${H.things[order[n % order.length]][0]}呢？`); el.querySelector("[data-spot]").focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-spot]"); if (!b || found) return; const i = +b.dataset.spot, [t, v] = H.things[order[n % order.length]], [z, pv] = H.places[i]; if (!seen.includes(i)) seen.push(i); found = i === at; const s = found ? `${t}在${z}！` : `${t}不在${z}。`; draw(`${rich(s)} ${vi(`${v} ${found ? "ở" : "không ở"} ${pv}${found ? "!" : "."}`)}`); K.say(s); (el.querySelector(found ? "[data-next]" : `[data-spot="${i}"]`)).focus({ preventScroll: true }); });
      next(); draw();
    } });
  PcaYct.widget("points", { zh: "向哪儿看？", vi: "Nhìn hướng nào?", cls: "on-main", note: "Nghe lệnh rồi chạm đúng hướng thật nhanh. Đúng năm lần liền là thắng.",
    mount(el, { K, U, rich, vi, zh, $ }) {
      const P = U.points; let at = -1, run = 0, msg = "";
      const draw = () => { el.innerHTML = `<div class="pts"><button type="button" class="btn-accent" data-ask>${at < 0 ? "Nghe lệnh" : "Nghe lại"}</button><div class="pts-pad">${P.map(([z, v, a], i) => `<button type="button" data-p="${i}" class="p${i}" aria-label="${v}"><b>${a}</b>${zh(z)}</button>`).join("")}</div><p class="pts-say" aria-live="polite">${msg || "Bấm nút để nghe lệnh đầu tiên."}</p><ol class="pts-run" aria-label="Đúng liền ${run} lần">${[0, 1, 2, 3, 4].map((i) => `<li class="${i < run ? "is-on" : ""}"></li>`).join("")}</ol></div>`; };
      const ask = () => { const old = at; do at = Math.floor(Math.random() * 4); while (at === old); msg = "Hướng nào?"; draw(); K.say(P[at][0]); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-ask]")) return at < 0 ? ask() : K.say(P[at][0]); const b = e.target.closest("[data-p]"); if (!b) return; const i = +b.dataset.p; if (at < 0) return K.say(P[i][0]);
        if (i === at) { run++; if (run >= 5) { msg = "Năm lần liền! Bạn thắng rồi!"; run = 5; draw(); run = 0; at = -1; $("[data-ask]", el).textContent = "Chơi lại"; } else { msg = `Đúng! ${rich(P[i][0])}`; draw(); setTimeout(() => el.isConnected && run && ask(), 900); } } else { run = 0; msg = `Chưa đúng. Nghe lại nhé: ${rich(P[at][0])} ${vi(P[at][1])}`; draw(); K.say(P[at][0]); } });
      draw();
    } });
})();
