/* YCT 6 Lesson 13, games of this unit: the open fridge with ten foods for the hot and the sweet plate (book page 101, pair work), the class vote about 瘦一点儿 (page 103),
   the four picture rows with 越……越…… (page 104), what is hardest to bear (page 105) and the chant with your own answers (page 106) */
(() => {
  PcaYct.badge = '<svg class="chl" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M31 13c6 6 5 18-6 25-6 4-13 5-19 3 9-2 13-8 15-16 1-6 4-11 10-12z"/><path class="s" d="M31 14c0-5 3-8 7-9" fill="none" stroke-width="4" stroke-linecap="round"/></svg>';

  /* the fridge: tap a food, then the plate it belongs to */
  PcaYct.widget("fridge", { zh: "辣的还是甜的？", vi: "Món nào cay, món nào ngọt?", cls: "on-pale", note: "Sách trang 101: mười món ăn trong tủ lạnh. Chạm một món để nghe tên, rồi chạm đĩa cay hoặc đĩa ngọt.",
    mount(el, { K, U, rich, zh, src, esc, fit, $ }) {
      const F = U.foods, P = [["辣", "辣的", "đĩa cay"], ["甜", "甜的", "đĩa ngọt"]]; let done = {}, at = 0, msg = "";
      const left = () => F.length - Object.keys(done).length;
      const draw = () => { const f = F[at];
        el.innerHTML = `<div class="fr"><div class="fr-box"><ul class="fr-in">${F.map(([z, v, p], i) => `<li><button type="button" data-f="${i}" class="${done[i] ? "is-out" : i === at ? "is-on" : ""}"${done[i] ? " disabled" : ""} aria-label="${esc(v)}"><img src="${src(p)}" alt=""></button></li>`).join("")}</ul></div>
          <div class="fr-r"><p class="fr-now" aria-live="polite">${left() ? `${rich(f[0])}<span>${esc(f[1])}</span>` : `${rich("你真棒！")}<span>Mười món đã lên đĩa hết!</span>`}</p>
          <ul class="fr-pl">${P.map(([k, z, v]) => `<li class="is-${k === "辣" ? "hot" : "sweet"}"><button type="button" data-p="${k}"${left() ? "" : " disabled"}>${zh(z)}<small>${v}</small></button><p>${F.map((y, i) => (done[i] && y[3] === k ? `<img src="${src(y[2])}" alt="${esc(y[1])}">` : "")).join("")}</p></li>`).join("")}</ul>
          <p class="fr-msg" aria-live="polite">${msg || "Cay hay ngọt? Chạm vào đĩa đúng."}</p>${left() ? "" : '<button type="button" class="btn btn-m yk" data-new>Xếp lại tủ lạnh</button>'}</div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if ("new" in b.dataset) { done = {}; at = 0; msg = ""; return draw(); }
        if (b.dataset.f) { at = +b.dataset.f; msg = ""; draw(); K.say(F[at][0]); $(`[data-f="${at}"]`, el).focus({ preventScroll: true }); return; }
        if (!b.dataset.p) return; const f = F[at], k = b.dataset.p;
        if (f[3] !== k) { msg = `Chưa đúng. ${esc(f[1])} có vị ${k === "辣" ? "ngọt" : "cay"} mà!`; draw(); return; }
        done[at] = true; msg = `Đúng rồi! ${rich(`${f[0]}是${k}的。`)}`; K.say(`${f[0]}是${k}的。`); if (left()) at = F.findIndex((_, i) => !done[i]); else K.say([[`${f[0]}是${k}的。`], ["你真棒！"]]); draw(); });
      draw();
    } });

  /* the class votes: one tap is one hand up */
  PcaYct.widget("vote", { zh: "你同意吗？", vi: "Cả lớp giơ tay", cls: "on-main", note: "",
    mount(el, { K, x, rich, vi, zh, hear, esc, fit }) {
      const V = x.vote; let n = [0, 0], open = false;
      const draw = () => { const m = Math.max(1, ...n);
        el.innerHTML = `<div class="vt"><p class="vt-note">${esc(V.note)}</p><p class="vt-q">${hear(V.ask[0])} ${rich(V.ask[0])}</p>${vi(V.ask[1])}
          <ul class="vt-s">${V.sides.map(([z, v], i) => `<li><button type="button" class="yk" data-v="${i}">${zh(z)}<small>${v} +1</small></button><span class="vt-bar"><i style="width:${n[i] / m * 100}%"></i></span><b>${n[i]}</b></li>`).join("")}</ul>
          ${open ? `<ul class="vt-w">${V.why.map(([z, v]) => `<li>${hear(z)}<div>${rich(z)}${vi(v)}</div></li>`).join("")}</ul><p class="vt-end">${esc(V.end)}</p>` : '<button type="button" class="btn btn-m yk" data-why>Nói lý do</button>'}</div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || b.dataset.say) return;
        if (b.dataset.v) { n[+b.dataset.v]++; draw(); K.say(`我${V.sides[+b.dataset.v][0]}。`); el.querySelector(`[data-v="${b.dataset.v}"]`).focus({ preventScroll: true }); } else if ("why" in b.dataset) { open = true; draw(); K.say(V.why.map((y) => [y[0]])); } });
      draw();
    } });

  /* 越……越……: the row of three pictures and one missing word */
  PcaYct.widget("yue", { zh: "越……越……", vi: "Cái gì tăng lên?", cls: "on-pale", note: "",
    mount(el, { K, x, rich, vi, slide, esc, fit }) {
      const Y = x.yue, T = Y.items, done = {}, miss = {}; let at = 0;
      const one = (t, i) => `<li data-i="${i}"><img src="${t.image}" alt="${esc(t.vi)}"><div><p class="yu-t"><b>${i + 1}</b>${rich(t.t.replace("___", `⟦${done[i] ? t.a : ""}⟧`)).replace(/⟦(.*?)⟧/, (_, y) => `<span class="yt-gap${y ? " is-in" : ""}">${y}</span>`)}</p>
        <p class="yu-o">${t.o.map((o) => `<button type="button" class="yk${done[i] && o === t.a ? " is-right" : ""}" data-o="${o}"${done[i] || (miss[i] || []).includes(o) ? " disabled" : ""}>${rich(o)}</button>`).join("")}</p><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(t.vi)}` : miss[i] ? "Chưa đúng. Nhìn lại ba tranh nhé!" : ""}</p></div></li>`;
      const draw = () => { el.innerHTML = `${slide ? "" : `<p class="yu-lead">${esc(Y.note)}</p>`}<ol class="yu${slide ? " is-one" : ""}">${slide ? one(T[at], at) : T.map(one).join("")}</ol>${slide ? `<p class="tk-nav"><button type="button" class="btn btn-m" data-turn="-1"${at ? "" : " disabled"}>‹ Tranh trước</button><span>${at + 1} / ${T.length}</span><button type="button" class="btn btn-m" data-turn="1"${at < T.length - 1 ? "" : " disabled"}>Tranh sau ›</button></p>` : ""}`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.turn) { at += +b.dataset.turn; return draw(); }
        const li = b.closest("[data-i]"); if (!li || !b.dataset.o) return; const i = +li.dataset.i, t = T[i];
        if (b.dataset.o === t.a) { done[i] = true; K.say(t.t.replace("___", t.a)); } else (miss[i] ??= []).push(b.dataset.o); draw(); });
      draw();
    } });

  /* what is hardest to bear: a podium of three */
  PcaYct.widget("bear", { zh: "真受不了！", vi: "Việc nào khó chịu nhất?", cls: "on-main", note: "",
    mount(el, { K, x, rich, vi, zh, src, hear, slide, esc, fit, $ }) {
      const B = x.bear, say = (i) => `如果${B.items[i][0]}，我可能受不了。`, vn = (i) => `Nếu ${B.items[i][1]}, chắc tớ không chịu nổi.`; let top = [];
      const draw = () => { const last = top[top.length - 1];
        el.innerHTML = `<div class="br">${slide ? "" : `<p class="br-note">${esc(B.note)}</p>`}<ul class="br-l">${B.items.map(([z, v, p], i) => { const n = top.indexOf(i); return `<li><button type="button" data-b="${i}" class="${n >= 0 ? "is-on" : ""}" aria-pressed="${n >= 0}"><img src="${src(p)}" alt="${esc(v)}">${n >= 0 ? `<b>${n + 1}</b>` : ""}${zh(z)}</button></li>`; }).join("")}</ul>
          <div class="br-say" aria-live="polite">${top.length ? `<p>${hear(say(last))} ${rich(say(last))}</p>${vi(vn(last))}` : "<p>Chạm việc khó chịu nhất trước.</p>"}${top.length === 3 ? "<p><b>Xong ba việc! Hỏi bạn bên cạnh xem có giống bạn không.</b></p>" : ""}</div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-b]"); if (!b) return; const i = +b.dataset.b, n = top.indexOf(i);
        if (n >= 0) top.splice(n, 1); else { if (top.length === 3) top = []; top.push(i); K.say(say(i)); } draw(); $(`[data-b="${i}"]`, el).focus({ preventScroll: true }); });
      draw();
    } });

  /* the chant with your own five answers */
  PcaYct.widget("swap", { zh: "你的酸甜苦辣咸", vi: "Bài vè của bạn", cls: "on-pale", note: "",
    mount(el, { K, x, rich, zh, esc, slide, fit, $ }) {
      const R = x.swap.rows, v = R.map(() => 0); let on = -1;
      const q = (i) => `什么东西是${R[i][0]}的？`, a = (i) => `${R[i][2][v[i]][0]}是${R[i][0]}的。`;
      const draw = () => { el.innerHTML = `<div class="sw">${slide ? "" : `<p class="sw-lead">${esc(x.swap.note)}</p>`}<ol>${R.map(([k, kv, o], i) => `<li class="${on === i ? "is-now" : ""}"><b class="sw-k k${i}">${zh(k)}<small>${kv}</small></b><div class="sw-o">${o.map(([z, m], j) => `<button type="button" class="yk" data-s="${i}:${j}" aria-pressed="${v[i] === j}">${zh(z)}<small>${esc(m)}</small></button>`).join("")}</div><p>${rich(a(i))}</p></li>`).join("")}</ol><button type="button" class="btn btn-a yk" data-all>Đọc cả bài vè</button></div>`; fit(); };
      const lit = (n) => { on = n; el.querySelectorAll("li").forEach((li, i) => li.classList.toggle("is-now", i === n)); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.s) { const [i, j] = b.dataset.s.split(":").map(Number); v[i] = j; draw(); K.say(a(i)); $(`[data-s="${i}:${j}"]`, el).focus({ preventScroll: true }); return; }
        if ("all" in b.dataset) K.say([...R.flatMap((_, i) => [[q(i)], [a(i)]]), ["对对，你真棒！"]], { each: (n) => lit(n >> 1), onEnd: () => lit(-1) }); });
      draw();
    } });
})();
