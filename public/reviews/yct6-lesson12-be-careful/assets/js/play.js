/* YCT 6 Lesson 12, games of this unit: the six road signs (also on the landing), the 把 workshop of page 96, right or wrong and the three places
   of page 97, and the listening test of page 99 (a passage is heard, a printed sentence is judged). The rest of the test comes from ../_kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="warn" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 3 45 24 24 45 3 24z"/><path class="f" d="M24 14v13"/><circle class="d" cx="24" cy="33" r="2.4"/></svg>';
  const focus = (y, el, q) => { y.fit(); const g = q && y.$(q, el); if (g) g.focus({ preventScroll: true }); };
  const up = (t) => t[0].toUpperCase() + t.slice(1);

  /* the road signs: tap one, hear the rule, answer 好的，我记住了。 */
  PcaYct.widget("rules", { zh: "认路标", vi: "Sáu tấm biển phải nhớ", cls: "on-pale", note: "Chạm một tấm biển để nghe lời dặn, đọc theo, rồi trả lời là mình đã nhớ. Nhớ đủ sáu tấm thì cô hỏi cả lớp.",
    mount(el, y) { const { K, U, rich, vi, src } = y, R = U.rules, ok = []; let at = 0;
      const draw = (f) => { const [z, v] = R[at], all = ok.length === R.length;
        el.innerHTML = `<div class="ru"><ul class="ru-signs">${R.map(([, t, p], i) => `<li><button type="button" class="${ok.includes(i) ? "is-ok" : ""}" data-i="${i}" aria-pressed="${i === at}" aria-label="${t}"><span><img src="${src(p)}" alt=""></span></button></li>`).join("")}</ul>
          <div class="ru-road" aria-hidden="true"></div>
          <div class="ru-board" aria-live="polite"><button type="button" class="ru-rule" data-say="${z}">${rich(z)}</button>${vi(v)}<p class="ru-go">${ok.includes(at) ? "" : `<button type="button" class="btn btn-a" data-yes>${rich("好的，我记住了。")}</button>`}${all ? `<button type="button" class="btn btn-a" data-all>${rich("大家都记住了吗？")}</button>` : ""}<b>${ok.length}/${R.length} tấm biển</b></p></div></div>`; focus(y, el, f); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
        if (d.i) { at = +d.i; K.say(R[at][0]); draw(`[data-i="${at}"]`); }
        else if ("yes" in d) { ok.push(at); K.say("好的，我记住了。"); const n = R.findIndex((_, i) => !ok.includes(i)); if (n >= 0) at = n; draw(n >= 0 ? `[data-i="${at}"]` : "[data-all]"); }
        else if ("all" in d) K.say([["大家都记住了吗？", "teacher"], ["记住了！"]]); });
      draw(); } });

  /* the 把 workshop: the picture shows what happened; choose the thing, then what was done to it */
  PcaYct.widget("ba", { zh: "拼一拼", vi: "Ghép câu với 把", cls: "on-main", note: "Nhìn tranh, chọn đồ vật, rồi chọn việc đã xảy ra. Đúng cả hai thì đọc to cả câu.",
    mount(el, y) { const { K, U, rich, zh, vi, src, shuffle } = y, B = U.ba, A = shuffle(B.map((b) => b[0])), V = shuffle(B.map((b) => b[1])), S = B.map(() => ({ a: "", v: "", miss: [] })); let at = 0;
      const draw = (f) => { const [a, v, p, m] = B[at], s = S[at], done = s.a && s.v;
        const row = (L, key, label) => `<div class="ba-row"><span>${label}</span>${L.map((c) => `<button type="button" class="yk ${s[key] === c ? "is-right" : s.miss.includes(c) ? "is-wrong" : ""}" data-${key}="${c}"${s[key] || s.miss.includes(c) ? " disabled" : ""}>${zh(c)}</button>`).join("")}</div>`;
        el.innerHTML = `<div class="ba"><img src="${src(p)}" alt=""><div><p class="ba-line" aria-live="polite">${done ? `<button type="button" data-say="他把${a}${v}了。">${rich(`他把${a}${v}了。`)}</button>${vi(m)}` : `${zh("他把")}<i>${s.a ? zh(s.a) : "?"}</i><i>${s.v ? zh(s.v) : "?"}</i>${zh("了。")}`}</p>${row(A, "a", "Đồ vật")}${row(V, "v", "Việc xảy ra")}
          <p class="ba-nav"><button type="button" class="btn btn-line" data-turn="-1"${at ? "" : " disabled"}>‹ Tranh trước</button><span>${at + 1} / ${B.length}</span><button type="button" class="btn btn-a" data-turn="1"${at < B.length - 1 ? "" : " disabled"}>Tranh sau ›</button></p></div></div>`; focus(y, el, f); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset, s = S[at];
        if (d.turn) { at = Math.max(0, Math.min(B.length - 1, at + +d.turn)); return draw(`[data-turn="${d.turn}"]:not([disabled])`); }
        const key = d.a ? "a" : d.v ? "v" : ""; if (!key) return; const c = d[key], right = B[at][key === "a" ? 0 : 1] === c;
        if (right) { s[key] = c; s.miss = s.miss.filter((x) => (key === "a" ? V : A).includes(x)); K.say(s.a && s.v ? `他把${s.a}${s.v}了。` : c); } else { s.miss.push(c); K.say(c); }
        draw(s.a && s.v ? ".ba-line button" : `[data-${right ? (key === "a" ? "v" : "a") : key}]:not([disabled])`); });
      draw(); } });

  /* right or wrong: the six pictures of page 97; on the class screen one big picture at a time */
  PcaYct.widget("decide", { zh: "行不行？", vi: "Được hay không được?", cls: "on-pale", note: "Nói một câu về mỗi tranh, rồi xét: làm thế có được không?",
    mount(el, y) { const { K, U, rich, vi, src } = y, D = U.decide, S = D.map(() => 0); let at = 0;
      const card = ([z, v, good, r, rv, p], i) => `<li class="${S[i] === 2 ? (good ? "is-yes" : "is-no") : ""}"><img src="${src(p)}" alt=""><div><button type="button" class="de-say" data-n="${i}" data-say="${z}">${rich(z)}</button>${vi(v)}${S[i] === 2 ? `<p class="de-end" aria-live="polite"><b>${good ? "✓ Được" : "✗ Không được"}</b> <button type="button" data-say="${r}">${rich(r)}</button>${vi(rv)}</p>` : `<p class="de-pick"><button type="button" data-p="${i}:1">✓ Được</button><button type="button" data-p="${i}:0">✗ Không được</button></p>${S[i] ? '<p class="fb">Nghĩ lại xem nào!</p>' : ""}`}</div></li>`;
      const draw = (f) => { el.innerHTML = y.slide ? `<ul class="de is-one">${card(D[at], at)}</ul><p class="tr-nav"><button type="button" class="btn btn-m" data-turn="-1"${at ? "" : " disabled"}>‹ Tranh trước</button><span>${at + 1} / ${D.length}</span><button type="button" class="btn btn-m" data-turn="1"${at < D.length - 1 ? "" : " disabled"}>Tranh sau ›</button></p>` : `<ul class="de">${D.map(card).join("")}</ul>`; focus(y, el, f); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-p], [data-turn]"); if (!b) return; if (b.dataset.turn) { at = Math.max(0, Math.min(D.length - 1, at + +b.dataset.turn)); return draw(`[data-turn="${b.dataset.turn}"]:not([disabled])`); }
        const [i, k] = b.dataset.p.split(":").map(Number); if (!!k === D[i][2]) { S[i] = 2; K.say([[D[i][0]], [D[i][3], "teacher"]]); draw(`.de-say[data-n="${i}"]`); } else { S[i] = 1; draw(`[data-p="${i}:${k}"]`); } });
      draw(); } });

  /* three places: find the three impolite things in each */
  PcaYct.widget("places", { zh: "礼貌不礼貌？", vi: "Ba nơi cần lịch sự", cls: "on-main", note: "Mỗi nơi có ba việc không lịch sự và một việc tốt. Tìm đủ ba việc không lịch sự, rồi kể thêm việc bạn từng thấy.",
    mount(el, y) { const { K, U, rich, vi, src } = y, P = U.places, S = P.map(() => []); let at = 0;
      const draw = (f) => { const [z, v, p, B] = P[at], n = B.filter((b, i) => b[2] && S[at].includes(i)).length;
        el.innerHTML = `<div class="pl"><div class="pl-tabs" role="group" aria-label="Chọn nơi">${P.map(([a, b, q], i) => `<button type="button" data-t="${i}" aria-pressed="${i === at}"><img src="${src(q)}" alt=""><span>${rich(a)}<small>${b}</small></span></button>`).join("")}</div>
          <div class="pl-in"><ul>${B.map(([t, m, bad], i) => { const o = S[at].includes(i); return `<li><button type="button" data-b="${i}" class="${o ? (bad ? "is-bad" : "is-good") : ""}">${rich(t)}<small>${m}</small>${o ? `<b>${bad ? "✗ Không lịch sự" : "✓ Việc tốt"}</b>` : ""}</button></li>`; }).join("")}</ul><p aria-live="polite">${n === 3 ? `Đủ ba việc rồi! ${v} còn việc nào không lịch sự nữa? Kể cho cả lớp nghe.` : `Đã tìm được ${n} trên 3 việc không lịch sự.`}</p></div></div>`; focus(y, el, f); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
        if (d.t) { at = +d.t; draw(`[data-t="${at}"]`); K.say(P[at][0]); } else if (d.b) { const i = +d.b, x = P[at][3][i]; if (!S[at].includes(i)) S[at].push(i); draw(`[data-b="${i}"]`); K.say([[x[0]], [x[2] ? "这样不礼貌。" : "这样很有礼貌。", "teacher"]]); } });
      draw(); } });

  /* listening, part 1 of the test: hear the passage, judge the printed sentence */
  PcaYct.widget("truth", { zh: "听一听", vi: "Nghe rồi xét câu ★ (phần Nghe)", cls: "on-pale", note: "Đọc câu có ngôi sao trước, rồi nghe đoạn nói. Câu ngôi sao đúng hay sai?",
    mount(el, y) { const { K, rich, vi } = y, T = y.x.truth, S = T.map(() => ""); let at = 0;
      const card = (t, i) => `<li><p class="tr-star"><b>${i + 1}</b> ★ ${rich(t.star)}</p><p class="tr-go"><button type="button" class="btn btn-m" data-h="${i}">▶ Nghe</button>${["Đúng", "Sai"].map((c) => `<button type="button" class="tr-pick ${S[i] ? (c === t.a ? "is-right" : c === S[i] ? "is-wrong" : "") : ""}" data-c="${i}:${c}"${S[i] ? " disabled" : ""}>${c === "Đúng" ? "✓" : "✗"} ${c}</button>`).join("")}</p>${S[i] ? `<div class="tr-txt" aria-live="polite"><p class="fb${S[i] === t.a ? " is-ok" : ""}">${S[i] === t.a ? "Đúng rồi!" : `Đáp án: ${t.a}.`} ${rich(t.why)}</p><button type="button" data-say="${t.say}">${rich(t.say)}</button>${vi(t.vi)}</div>` : ""}</li>`;
      const draw = (f) => { el.innerHTML = y.slide ? `<ol class="tr">${card(T[at], at)}</ol><p class="tr-nav"><button type="button" class="btn btn-m" data-turn="-1"${at ? "" : " disabled"}>‹ Câu trước</button><span>${at + 1} / ${T.length}</span><button type="button" class="btn btn-m" data-turn="1"${at < T.length - 1 ? "" : " disabled"}>Câu sau ›</button></p>` : `<ol class="tr">${T.map(card).join("")}</ol>`; focus(y, el, f); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
        if (d.turn) { at = Math.max(0, Math.min(T.length - 1, at + +d.turn)); draw(`[data-turn="${d.turn}"]:not([disabled])`); } else if (d.h) K.say(T[+d.h].say); else if (d.c) { const [i, c] = d.c.split(":"); S[+i] = c; draw(`[data-h="${i}"]`); K.say(T[+i].say); } });
      draw(); } });
})();
