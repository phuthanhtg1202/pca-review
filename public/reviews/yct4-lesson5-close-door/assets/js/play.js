/* YCT 4 Lesson 5, games of this unit: four doors to knock on and close, the family survey of book page 25, the dinner table of the chant */
(() => {
  PcaYct.badge = '<svg class="knob" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="9" y="4" width="30" height="40" rx="4"/><circle class="c" cx="31" cy="25" r="4"/></svg>';

  /* knock, hear 请进，快把门关上, look inside, then close the door */
  PcaYct.widget("doors", { zh: "敲敲门", vi: "Gõ cửa rồi đóng cửa", cls: "on-pale", note: "Chọn một cánh cửa để gõ. Nghe người bên trong trả lời, rồi bấm 把门关上 để đóng cửa lại.",
    mount(el, { K, U, rich, src, vi, zh }) {
      const D = U.doors, st = D.map(() => 0); let at = -1; /* 0 shut, never opened · 1 open · 2 shut again */
      const draw = () => { const done = st.filter((s) => s === 2).length;
        el.innerHTML = `<div class="drs"><ol>${D.map(([p], i) => `<li class="${i === at ? "is-at" : ""}${st[i] === 2 ? " is-done" : ""}"><button type="button" data-door="${i}" aria-label="Cửa ${i + 1}"><img src="${src(st[i] === 1 ? p : "p-door")}" alt=""><b>${i + 1}</b></button></li>`).join("")}</ol>
          <div class="dr-say" aria-live="polite">${at < 0 ? "<p>Chọn một cánh cửa để gõ cốc cốc.</p>" : st[at] === 0 ? `<p>${rich(U.knock)} ${vi("Bạn đang làm gì thế? Tớ vào được không?")}</p><span><button type="button" class="yk" data-open>Mở cửa</button></span>` : `<p>${rich(D[at][2])} ${vi(D[at][3])}</p>${st[at] === 1 ? `<span><button type="button" class="yk" data-shut>${zh("把门关上")}</button></span>` : ""}`}
          ${done === D.length ? `<p><b>${rich("四个门都关上了！")}</b> <button type="button" class="yk" data-again>Chơi lại</button></p>` : ""}</div></div>`; };
      const focus = () => { const b = el.querySelector(`[data-door="${at}"]`); if (b) b.focus({ preventScroll: true }); };
      el.addEventListener("click", (e) => { const d = e.target.closest("[data-door]");
        if (e.target.closest("[data-again]")) { st.fill(0); at = -1; return draw(); }
        if (d) { at = +d.dataset.door; draw(); K.say(st[at] ? [[D[at][2], D[at][1]]] : [[U.knock, "mama"]]); return focus(); }
        if (e.target.closest("[data-open]")) { st[at] = 1; draw(); K.say([[D[at][2], D[at][1]]]); return focus(); }
        if (e.target.closest("[data-shut]")) { st[at] = 2; draw(); K.say(st.every((s) => s === 2) ? "四个门都关上了！" : "把门关上。"); return focus(); } });
      draw();
    } });

  /* the survey of book page 25: for each person one food, one drink, one thing to do; kept on this device */
  PcaYct.widget("survey", { zh: "调查", vi: "Phiếu điều tra cả nhà", cls: "on-main", note: "Chọn một người (bấm tên để đổi người trong cặp), hỏi họ rồi chọn món ăn, đồ uống và việc họ thích nhất. Phiếu được lưu trên máy này.",
    mount(el, { K, U, x, rich, vi, zh }) {
      const S = x.survey, key = "survey", saved = K.store.get(key, {}), pick = (i) => (saved[i] ||= { who: 0, a: [null, null, null] });
      let at = 6;
      const name = (i) => S.people[i][0].split("/")[pick(i).who] || S.people[i][0];
      const line = (i) => { const p = pick(i); return p.a.every((v) => v === null) ? "" : `${name(i)}${p.a.map((v, c) => (v === null ? "" : `${S.cols[c][0]}${S.cols[c][2][v][0]}`)).filter(Boolean).join("，")}。`; };
      const draw = () => { const p = pick(at);
        el.innerHTML = `<div class="sv"><ol class="sv-who">${S.people.map(([z, v], i) => `<li><button type="button" class="yk" data-pp="${i}" aria-pressed="${i === at}">${zh(i === at ? name(i) : z)}<small>${v}</small></button></li>`).join("")}</ol>
          <div class="sv-now"><p class="sv-ask">${rich(`${name(at)}最爱吃什么？`)}${S.people[at][0].includes("/") ? ` <button type="button" class="yk sv-swap" data-swap>Đổi người</button>` : ""}</p>
          ${S.cols.map(([c, cv, O], ci) => `<div class="sv-col"><b>${zh(c)} <small>${cv}</small></b><div>${O.map(([z, v], oi) => `<button type="button" class="yk" data-sv="${ci}:${oi}" aria-pressed="${p.a[ci] === oi}">${zh(z)}<small>${v}</small></button>`).join("")}</div></div>`).join("")}
          <p class="sv-say">${line(at) ? rich(line(at)) : "…"}</p></div>
          <table class="sv-tab"><thead><tr><th></th>${S.cols.map(([c]) => `<th>${zh(c)}</th>`).join("")}</tr></thead><tbody>${S.people.map((_, i) => `<tr${i === at ? ' class="is-at"' : ""}><th>${zh(name(i))}</th>${pick(i).a.map((v, c) => `<td>${v === null ? "" : zh(S.cols[c][2][v][0])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; };
      const keep = () => K.store.set(key, saved);
      el.addEventListener("click", (e) => { const w = e.target.closest("[data-pp]"), k = e.target.closest("[data-sv]");
        if (w) { at = +w.dataset.pp; draw(); K.say(`${name(at)}最爱吃什么？`); }
        else if (e.target.closest("[data-swap]")) { const p = pick(at); p.who = 1 - p.who; keep(); draw(); K.say(name(at)); }
        else if (k) { const [c, o] = k.dataset.sv.split(":").map(Number), p = pick(at); p.a[c] = p.a[c] === o ? null : o; keep(); draw(); if (p.a[c] !== null) K.say(`${S.cols[c][0]}${S.cols[c][2][o][0]}`); const f = el.querySelector(`[data-sv="${c}:${o}"]`); if (f) f.focus({ preventScroll: true }); } });
      draw();
    } });

  /* the round table of the chant: who loves what, then 吃了 or 喝了, and the dish is empty */
  PcaYct.widget("table", { zh: "把…吃了", vi: "Dọn sạch bàn ăn", cls: "on-pale", note: "Chọn một người, nghe câu hỏi rồi chọn món người đó thích. Sau đó chọn 吃了 hay 喝了 để món đó hết sạch.",
    mount(el, { K, U, rich, src, vi, zh }) {
      const T = U.table, gone = new Set(); let at = -1, got = -1, msg = "Chọn một người ở bàn ăn.";
      const ask = (i) => `${T[i][0]}爱${T[i][5] === "he" ? "喝" : "吃"}什么？`, end = (i) => `${T[i][0]}把${T[i][2]}${T[i][5] === "he" ? "喝了" : "吃了"}。`;
      const draw = () => { el.innerHTML = `<div class="tb-g"><ol class="tb-who">${T.map(([z, v], i) => `<li><button type="button" class="yk" data-p="${i}" aria-pressed="${i === at}"${gone.has(i) ? " disabled" : ""}>${zh(z)}<small>${v}</small></button></li>`).join("")}</ol>
          <ol class="tb-dish">${T.map(([, , z, v, p, k], i) => `<li><button type="button" data-d="${i}" aria-label="${v}"${at < 0 || gone.has(i) ? " disabled" : ""}><img src="${src(gone.has(i) ? (k === "he" ? "p-empty-glass" : "p-empty-plate") : p)}" alt="">${zh(z)}</button></li>`).join("")}</ol>
          <div class="tb-say" aria-live="polite"><p>${msg}</p>${got >= 0 ? `<span><button type="button" class="yk" data-v="chi">${zh("吃了")}</button><button type="button" class="yk" data-v="he">${zh("喝了")}</button></span>` : ""}${gone.size === T.length ? ` <button type="button" class="yk" data-again>Chơi lại</button>` : ""}</div></div>`; };
      el.addEventListener("click", (e) => { const p = e.target.closest("[data-p]"), d = e.target.closest("[data-d]"), v = e.target.closest("[data-v]");
        if (e.target.closest("[data-again]")) { gone.clear(); at = got = -1; msg = "Chọn một người ở bàn ăn."; return draw(); }
        if (p) { at = +p.dataset.p; got = -1; msg = `${rich(ask(at))} ${vi(`${T[at][1]} thích ${T[at][5] === "he" ? "uống" : "ăn"} gì?`)}`; draw(); K.say(ask(at)); }
        else if (d) { const i = +d.dataset.d; if (i !== at) { msg = `${rich(ask(at))} ${vi("Chưa đúng, nghe lại bài vè rồi chọn món khác nhé.")}`; draw(); return K.say(ask(at)); } got = i; msg = `${rich(`${T[at][0]}爱${T[at][5] === "he" ? "喝" : "吃"}${T[at][2]}。`)} ${vi("Đúng rồi! Giờ chọn 吃了 hay 喝了?")}`; draw(); }
        else if (v) { if (v.dataset.v !== T[got][5]) { msg = `${vi(T[got][5] === "he" ? `${T[got][3]} là đồ uống, phải 喝 mới đúng.` : `${T[got][3]} là đồ ăn, phải 吃 mới đúng.`)}`; return draw(); } gone.add(got); msg = `${rich(end(got))} ${vi(`${T[got][1]} ${T[got][5] === "he" ? "uống" : "ăn"} hết ${T[got][3]} rồi.`)}${gone.size === T.length ? ` <b>${rich("都吃完了！")}</b>` : ""}`; const say = gone.size === T.length ? [[end(got)], ["都吃完了！"]] : end(got); at = got = -1; draw(); K.say(say); } });
      draw();
    } });
})();
