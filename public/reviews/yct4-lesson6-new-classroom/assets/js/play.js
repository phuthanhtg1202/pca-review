/* YCT 4 Lesson 6, games of this unit: the school map seen from the window, the card hunt with 前后左右 (book page 28) and the sun and the shadow (book page 30) */
(() => {
  PcaYct.badge = '<svg class="flag" viewBox="0 0 48 48" aria-hidden="true"><path class="p" d="M12 6v38"/><path class="f" d="M12 8h24l-6 8 6 8H12z"/></svg>';
  const DIR = { 前边: "phía trước", 后边: "phía sau", 左边: "bên trái", 右边: "bên phải" };

  /* the map: three rows seen from our window at the bottom; front is up */
  PcaYct.widget("campus", { zh: "校园地图", vi: "Sơ đồ trường mới", cls: "on-pale", note: "Mình đứng ở cửa sổ phía dưới, nhìn lên là phía trước. Chạm từng chỗ để nghe nó ở đâu, rồi bấm Tìm chỗ.",
    mount(el, { K, U, rich, vi, shuffle }) {
      const M = U.map; let q = null, left = [], ok = 0, msg = "", said = null;
      const cell = (rc) => { const m = M.find((x) => x.cell === rc); if (m) return `<button type="button" class="cp-b cp-${m.id}${said === m ? " is-on" : ""}" data-place="${m.id}" style="grid-area:${rc}">${rich(m.zh)}<small>${m.vi}</small></button>`;
        return rc === "r3c2" ? `<div class="cp-me" style="grid-area:${rc}">${rich("我们在这儿")}<small>Chỗ mình đứng</small></div>` : `<div class="cp-lawn" style="grid-area:${rc}" aria-hidden="true"></div>`; };
      const draw = () => { const all = ["r1c1", "r1c2", "r1c3", "r2c1", "r2c2", "r2c3", "r3c1", "r3c2", "r3c3"];
        el.innerHTML = `<div class="cp"><div class="cp-map"><span class="cp-d d-f">${rich("前边")}</span><span class="cp-d d-b">${rich("后边")}</span><span class="cp-d d-l">${rich("左边")}</span><span class="cp-d d-r">${rich("右边")}</span><div class="cp-grid">${all.map(cell).join("")}</div></div>
          <div class="cp-say" aria-live="polite">${q ? `<p class="cp-q">${rich(q.ask)}</p><p>${msg}</p>` : said ? `<p class="cp-q">${rich(said.at)}</p><p>${vi(said.atVi)}</p>` : `<p>${msg || "Chạm vào một dãy nhà."}</p>`}</div>
          <button type="button" class="cp-go" data-find>${q ? "Nghe lại" : "Tìm chỗ"}</button></div>`; };
      const ask = () => { q = left.pop() || null; said = null; if (!q) { msg = `Tìm đúng ngay ${ok} trên ${M.length} chỗ.`; draw(); return; } msg = "Chỗ đó ở đâu nhỉ? Chạm vào nhé."; q.miss = false; draw(); K.say(q.ask); };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-find]")) { if (q) return K.say(q.ask); ok = 0; left = shuffle([...M]); ask(); const b = el.querySelector("[data-find]"); if (b) b.focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-place]"); if (!b) return; const m = M.find((x) => x.id === b.dataset.place);
        if (!q) { said = m; msg = ""; draw(); K.say(m.at); el.querySelector(`[data-place="${m.id}"]`).focus({ preventScroll: true }); return; }
        if (m === q) { if (!q.miss) ok++; said = m; q = null; draw(); K.say(m.at); setTimeout(() => { if (el.isConnected && said === m && !q) { if (left.length) ask(); else { said = null; msg = `Tìm đúng ngay ${ok} trên ${M.length} chỗ.`; draw(); } } }, 2600); }
        else { q.miss = true; msg = `Đó là ${m.vi.toLowerCase()}. Nghe lại nhé.`; draw(); K.say(q.ask); } });
      draw();
    } });

  /* the card hunt: the card is hidden in the classroom; the guide calls the way, louder the closer you get */
  PcaYct.widget("hunt", { zh: "寻宝", vi: "Tìm thẻ theo lời chỉ đường", cls: "on-main", note: "Thẻ đã được giấu trong lớp. Nghe lời chỉ 前边, 后边, 左边, 右边 rồi bấm nút để đi. Càng gần thẻ, chữ càng to!",
    mount(el, { K, rich, vi }) {
      const N = 5; let me = [4, 2], card = null, steps = 0, hint = "", done = false;
      const hide = () => { do card = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)]; while (Math.abs(card[0] - me[0]) + Math.abs(card[1] - me[1]) < 3); };
      const way = () => { const dy = card[0] - me[0], dx = card[1] - me[1]; if (!dy && !dx) return null; return Math.abs(dy) >= Math.abs(dx) ? (dy < 0 ? "前边" : "后边") : dx < 0 ? "左边" : "右边"; };
      const far = () => Math.abs(card[0] - me[0]) + Math.abs(card[1] - me[1]);
      const draw = () => { const d = card ? far() : 8, size = (1 + (8 - Math.min(d, 8)) * 0.16).toFixed(2);
        el.innerHTML = `<div class="hn"><div class="hn-room" style="--n:${N}">${Array.from({ length: N * N }, (_, i) => { const r = Math.floor(i / N), c = i % N, at = r === me[0] && c === me[1], got = done && card && r === card[0] && c === card[1]; return `<span class="hn-c${at ? " is-me" : ""}${got ? " is-card" : ""}">${at ? "<b>Tớ</b>" : got ? "<b>✓</b>" : ""}</span>`; }).join("")}</div>
          <div class="hn-side"><p class="hn-call" aria-live="polite" style="--s:${size}">${done ? rich("找到了！") : hint ? rich(`${hint}！`) : "Bấm Giấu thẻ để bắt đầu."}</p><p class="hn-vi">${done ? vi(`Tìm thấy sau ${steps} bước!`) : hint ? vi(DIR[hint]) : ""}</p>
          <div class="hn-pad">${[["前边", "up"], ["左边", "left"], ["右边", "right"], ["后边", "down"]].map(([z, k]) => `<button type="button" class="hn-${k}" data-go="${z}"${!card || done ? " disabled" : ""}>${rich(z)}</button>`).join("")}</div>
          <button type="button" class="hn-new" data-new>${card && !done ? "Nghe lại" : done ? "Chơi lại" : "Giấu thẻ"}</button></div></div>`; };
      const call = () => { hint = way(); if (!hint) { done = true; draw(); K.say("找到了！"); return; } draw(); K.say(`${hint}！`); };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-new]")) { if (card && !done) return K.say(`${hint}！`); me = [4, 2]; steps = 0; done = false; hide(); call(); const b = el.querySelector("[data-new]"); if (b) b.focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-go]"); if (!b || !card || done) return; const g = b.dataset.go, mv = { 前边: [-1, 0], 后边: [1, 0], 左边: [0, -1], 右边: [0, 1] }[g];
        const r = me[0] + mv[0], c = me[1] + mv[1]; if (r < 0 || c < 0 || r >= N || c >= N) { K.say(`${hint}！`); return; } me = [r, c]; steps++; call(); const f = el.querySelector(`[data-go="${g}"]`); if (f && !f.disabled) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the sun and the shadow, book page 30: mark the sun, then say where the shadow is and what time it is */
  PcaYct.widget("sun", { zh: "太阳在哪儿", vi: "Mặt trời và cái bóng", cls: "on-pale", note: "Tiểu Minh đứng quay về hướng bắc. Đọc câu, chạm vào chỗ mặt trời, rồi chọn chỗ của cái bóng và buổi trong ngày.",
    mount(el, { K, x, rich, vi, src }) {
      const S = x.sun; let at = 0, step = 0, msg = "";
      const opts = [["左边", "前边", "右边"], ["左边", "右边", "后边"], ["上午", "中午", "下午"]];
      const right = (p) => [p.at, p.shadow, p.time][step];
      const line = (p) => `太阳在${p.at}，影子在${step > 1 ? p.shadow : "___"}，是${step > 2 ? p.time : "___"}。`;
      const draw = () => { const p = S[at];
        el.innerHTML = `<div class="sn"><div class="sn-tabs">${S.map((_, i) => `<button type="button" data-pic="${i}" aria-pressed="${i === at}">Ảnh ${i + 1}</button>`).join("")}</div>
          <div class="sn-in"><figure class="sn-pic"><div class="sn-sky">${["左", "前", "右"].map((z, i) => `<span class="${step > 0 && opts[0][i] === p.at ? "is-sun" : ""}">${rich(z)}</span>`).join("")}</div><img src="${src(p.image)}" alt=""></figure>
          <div class="sn-txt"><p class="sn-line">${rich(line(p).replace(/___/g, "＿＿"))}</p>${step > 2 ? `<p>${vi(p.vi)}</p>` : `<p class="sn-ask">${["Chạm vào chỗ của mặt trời.", "Cái bóng ở đâu?", "Là buổi nào?"][step]}</p><div class="sn-opts">${opts[step].map((o) => `<button type="button" class="yk" data-pick="${o}">${rich(o)}</button>`).join("")}</div>`}<p class="sn-msg" aria-live="polite">${msg}</p>
          ${step > 2 ? `<button type="button" class="yk" data-next>${at < S.length - 1 ? "Ảnh tiếp theo" : "Làm lại từ ảnh 1"}</button>` : ""}</div></div></div>`; };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-pic]"), o = e.target.closest("[data-pick]");
        if (t) { at = +t.dataset.pic; step = 0; msg = ""; draw(); return; }
        if (e.target.closest("[data-next]")) { at = (at + 1) % S.length; step = 0; msg = ""; draw(); return; }
        if (!o || step > 2) return; const p = S[at], v = o.dataset.pick;
        if (v === right(p)) { step++; msg = step > 2 ? "Đúng rồi!" : ""; draw(); K.say(step > 2 ? line(p) : v); const n = el.querySelector("[data-pick], [data-next]"); if (n) n.focus({ preventScroll: true }); }
        else { msg = ["Đọc lại câu: mặt trời ở " + DIR[p.at] + ".", "Chưa đúng. Bóng luôn ở phía ngược với mặt trời.", "Chưa đúng. Mặt trời bên phải là buổi sáng, phía trước là buổi trưa, bên trái là buổi chiều."][step]; draw(); K.say(v); } });
      draw();
    } });
})();
