/* YCT 3 Lesson 4, games of this unit: the toy phone (six picture keys, one call each) and the hidden-picture hunt from Let's play */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M10 17c0-6 6-9 14-9s14 3 14 9l-6 3-3-5h-10l-3 5z"/><rect class="o" x="12" y="21" width="24" height="19" rx="5"/><circle class="c" cx="24" cy="30.5" r="4.5"/></svg>';
  PcaYct.widget("call", { zh: "打电话", vi: "Điện thoại đồ chơi", cls: "on-main", note: "Bấm một nút hình để gọi. Nghe mình chào và nói tìm ai, rồi nghe đầu dây bên kia trả lời.",
    mount(el, { K, U, rich, src, vi }) {
      const C = U.calls; let at = -1, step = 0; /* step 0: nothing, 1: ringing and asking, 2: answered */
      const draw = () => { const c = C[at];
        el.innerHTML = `<div class="phone"><div class="ph-screen" aria-live="polite">${at < 0 ? `<p class="ph-idle">Chọn một người để gọi.</p>` : `<p class="ph-me">${rich(c[1])} ${vi(c[3])}</p>${step > 1 ? `<p class="ph-you">${rich(c[2])} ${vi(c[4])}</p>` : `<p class="ph-ring">Reng reng…</p>`}`}</div>
          <ol class="ph-keys">${C.map(([p], i) => `<li><button type="button" data-call="${i}" class="${i === at ? "is-at" : ""}" aria-label="Gọi số ${i + 1}"><img src="${src(p)}" alt=""><b>${i + 1}</b></button></li>`).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-call]"); if (!b) return; at = +b.dataset.call; step = 1; draw(); const c = C[at];
        K.say([[c[1], "yueyue"], c[5] ? [c[2], c[5]] : [c[2]]], { each: (i) => { if (i && el.isConnected) { step = 2; draw(); } } }); const f = el.querySelector(`[data-call="${at}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("hunt", { zh: "找一找", vi: "Lật ô tìm hình", cls: "on-pale", note: "Nghe bạn nói tìm gì, rồi lật từng ô để tìm. Tìm đủ chín hình là thắng.",
    mount(el, { K, U, rich, src, vi, shuffle }) {
      const H = U.hunt; let tiles = shuffle(H.map((_, i) => i)), todo = shuffle(H.map((_, i) => i)), got = [], peek = -1, wait = 0, msg = "";
      const ask = (t) => [[H[t][3] ? "你找谁？" : "你找什么？", "xingxing"], [`我找${H[t][0]}。`, "yueyue"]];
      const draw = () => { const t = todo[0];
        el.innerHTML = `<div class="hunt"><div class="hunt-q">${t === undefined ? `<p>Tìm đủ chín hình rồi! Giỏi quá!</p><button type="button" class="yk" data-again>Chơi lại</button>` : `<p>${rich(H[t][3] ? "你找谁？" : "你找什么？")} ${vi(H[t][3] ? "Bạn tìm ai?" : "Bạn tìm gì?")}</p><p class="hunt-me">${rich(`我找${H[t][0]}。`)} ${vi(`Tớ tìm ${H[t][1]}.`)}</p><button type="button" class="yk" data-hear>Nghe lại</button>`}</div>
          <ol class="hunt-grid">${tiles.map((k) => { const open = got.includes(k) || peek === k; return `<li><button type="button" data-tile="${k}" class="${got.includes(k) ? "is-got" : peek === k ? "is-peek" : ""}" aria-label="${open ? H[k][1] : "Ô úp"}">${open ? `<img src="${src(H[k][2])}" alt="">` : "<span>?</span>"}</button></li>`; }).join("")}</ol>
          <p class="hunt-say" aria-live="polite">${msg || `Đã tìm ${got.length} trên 9.`}</p></div>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-again]")) { tiles = shuffle(tiles); todo = shuffle(H.map((_, i) => i)); got = []; msg = ""; draw(); return K.say(ask(todo[0])); }
        if (e.target.closest("[data-hear]")) return K.say(ask(todo[0]));
        const b = e.target.closest("[data-tile]"); if (!b || todo[0] === undefined) return; const k = +b.dataset.tile; if (got.includes(k)) return K.say(H[k][0]);
        clearTimeout(wait); if (k === todo[0]) { got.push(k); todo.shift(); peek = -1; msg = `Đúng rồi! ${rich(H[k][0])} ${vi(H[k][1])}`; draw(); K.say(`我找${H[k][0]}。`); if (todo.length) wait = setTimeout(() => { if (!el.isConnected) return; msg = ""; draw(); K.say(ask(todo[0])); }, 1800); }
        else { peek = k; msg = `Đây là ${rich(H[k][0])} ${vi(H[k][1])}. Chưa phải, tìm tiếp nhé!`; draw(); K.say(H[k][0]); wait = setTimeout(() => { if (!el.isConnected) return; peek = -1; msg = ""; draw(); }, 1500); }
        const f = el.querySelector(`[data-tile="${k}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
})();
