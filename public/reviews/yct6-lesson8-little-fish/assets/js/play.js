/* YCT 6 Lesson 8, games of this unit: six small cases (landing and part 3: 鱼缸被小猫打破了。), first this then that (part 2: 先……再……),
   the ladder of how well (part 3: 足球踢得好极了) and the five listening statements of the book's test (part 5).
   The other test exercises come from _kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="goldie" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="20"/><path class="c" d="M12 24c5-8 15-8 20 0-5 8-15 8-20 0zm19 0 8-6v12z"/><circle class="e" cx="17" cy="22" r="1.8"/></svg>';
  const L = window.PCA_UNIT.lessons, SAY = window.PCA_UNIT.extraSay;
  const focusIn = ($, el) => (q) => { const f = $(q, el); if (f) f.focus({ preventScroll: true }); };

  /* six cases: look at the picture, choose who did it, hear the 被 sentence */
  const CASE = [["鱼缸", "小猫", "打破了", "Bể cá bị mèo con làm vỡ rồi."], ["小鱼", "小猫", "吃了", "Cá nhỏ bị mèo con ăn mất rồi."], ["蛋糕", "小狗", "吃了", "Bánh kem bị cún con ăn mất rồi."],
    ["果汁", "小鸟", "喝了", "Nước hoa quả bị chim nhỏ uống mất rồi."], ["小朋友", "妈妈", "批评了", "Bạn nhỏ bị mẹ mắng rồi."], ["小猫", "妈妈", "关在房间里了", "Mèo con bị mẹ nhốt trong phòng rồi."]];
  const WHO = [["小猫", "mèo con"], ["小狗", "cún con"], ["小鸟", "chim nhỏ"], ["妈妈", "mẹ"]], said = ([a, b, c]) => `${a}被${b}${c}。`;
  PcaYct.widget("case", { zh: "谁做的？", vi: "Sáu vụ: ai làm?", cls: "on-pale", note: "Chọn một vụ, nhìn tranh, rồi chọn ai làm. Cứ đọc cả câu có 被 nhé.",
    mount(el, { K, rich, vi, zh, src, hear, $ }) {
      let at = 0, bad = ""; const done = new Set(), focus = focusIn($, el);
      const draw = () => { const c = CASE[at], ok = done.has(at);
        el.innerHTML = `<div class="ca"><div class="ca-tabs" role="group" aria-label="Sáu vụ">${CASE.map((_, i) => `<button type="button" data-k="${i}" aria-pressed="${i === at}" aria-label="Vụ ${i + 1}">${done.has(i) ? "✓" : i + 1}</button>`).join("")}</div>
          <img src="${src(`case-${at + 1}`)}" alt=""><div class="ca-r"><p class="ca-q">${rich(ok ? said(c) : `${c[0]}被谁${c[2]}？`)}${ok ? vi(c[3]) : ""}</p>
          <div class="ca-w">${WHO.map(([z, v]) => `<button type="button" class="yk" data-w="${z}"${ok || bad === z || z === c[0] ? " disabled" : ""} aria-pressed="${ok && z === c[1]}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
          <div class="ca-say" aria-live="polite">${ok ? hear(said(c)) : bad ? "<p>Không phải! Nhìn kỹ lại tranh nhé.</p>" : ""}</div></div></div>`; };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-k]"), b = e.target.closest("[data-w]");
        if (t) { at = +t.dataset.k; bad = ""; draw(); return focus(`[data-k="${at}"]`); }
        if (!b) return; if (b.dataset.w === CASE[at][1]) { done.add(at); bad = ""; draw(); K.say(said(CASE[at])); focus(`[data-k="${(at + 1) % CASE.length}"]`); } else { bad = b.dataset.w; draw(); focus("[data-w]:not([disabled])"); } });
      draw();
    } });

  /* 先……再……: tap what comes first */
  const first = (p) => (p.first === "a" ? [p.a, p.b] : [p.b, p.a]), should = (p) => { const [f, s] = first(p); return `你应该先${f[0]}再${s[0]}。`; };
  PcaYct.widget("order2", { zh: "先做什么？", vi: "Việc nào trước?", cls: "on-main", note: "Sách trang 64. Chạm vào việc nên làm trước, rồi khuyên bạn cả câu 先……再……",
    mount(el, { K, x, rich, vi, zh, hear, $ }) {
      const P = x.order2, done = new Set(), focus = focusIn($, el); let at = 0, bad = false;
      const draw = () => { const p = P[at], ok = done.has(at), f = first(p);
        el.innerHTML = `<div class="or"><div class="or-tabs" role="group" aria-label="Bốn cặp việc">${P.map((_, i) => `<button type="button" data-t="${i}" aria-pressed="${i === at}" aria-label="Cặp ${i + 1}">${done.has(i) ? "✓" : i + 1}</button>`).join("")}</div>
          <div class="or-duo">${[p.a, p.b].map((d, i) => `<button type="button" data-d="${i}"${ok ? " disabled" : ""}><img src="${d[2]}" alt=""><i>${ok ? (f[0] === d ? "先" : "再") : "？"}</i>${zh(d[0])}<small>${d[1]}</small></button>`).join("")}</div>
          <div class="or-say" aria-live="polite">${ok ? `${hear(should(p))}<span>${rich(should(p))}${vi(`Bạn nên ${f[0][1]} trước rồi mới ${f[1][1]}.`)}</span>` : bad ? "<p>Nghĩ lại nhé: việc nào phải xong trước?</p>" : "<p>Việc nào nên làm trước?</p>"}</div></div>`; };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-t]"), d = e.target.closest("[data-d]");
        if (t) { at = +t.dataset.t; bad = false; draw(); return focus(`[data-t="${at}"]`); }
        if (!d) return; const p = P[at]; if ([p.a, p.b][+d.dataset.d] === first(p)[0]) { done.add(at); bad = false; draw(); K.say(should(p)); focus(`[data-t="${(at + 1) % P.length}"]`); } else { bad = true; draw(); focus("[data-d]"); } });
      draw();
    } });

  /* the ladder: an activity and a step make the answer; the table keeps what three classmates said */
  const ask = (a) => (a[0] === "唱歌" ? "你歌唱得怎么样？" : `你${a[2]}怎么样？`), tell = (a, s) => `我${a[2]}${s[0]}。`;
  PcaYct.widget("ladder", { zh: "你足球踢得怎么样？", vi: "Bậc thang: giỏi đến đâu?", cls: "on-pale", note: "Sách trang 65. Hỏi ba bạn trong lớp. Chọn bạn, chọn việc, rồi chọn bậc bạn ấy trả lời.",
    mount(el, { K, x, rich, vi, zh, hear, $ }) {
      const { acts: A, steps: S } = x.ladder, T = [0, 1, 2].map(() => A.map(() => -1)), focus = focusIn($, el); let who = 0, act = 1;
      const draw = () => { const v = T[who][act];
        el.innerHTML = `<div class="la"><div class="la-l"><div class="la-tabs" role="group" aria-label="Chọn việc">${A.map((a, i) => `<button type="button" class="yk" data-a="${i}" aria-pressed="${i === act}">${zh(a[0])}<small>${a[1]}</small></button>`).join("")}</div>
          <div class="la-ask">${hear(ask(A[act]))}<span>${rich(ask(A[act]))}</span></div>
          <div class="la-say" aria-live="polite">${v < 0 ? "<p>Bạn ấy trả lời bậc nào?</p>" : `${hear(tell(A[act], S[v]))}<span>${rich(tell(A[act], S[v]))}${vi(`Tớ ${A[act][3]} ${S[v][1]}.`)}</span>`}</div>
          <table class="la-t"><caption class="sr-only">Kết quả hỏi ba bạn</caption><tr><td></td>${A.map((a) => `<th scope="col">${zh(a[0])}</th>`).join("")}</tr>${T.map((r, i) => `<tr${i === who ? ' class="is-on"' : ""}><th scope="row"><button type="button" data-w="${i}" aria-pressed="${i === who}">Bạn ${i + 1}</button></th>${r.map((c) => `<td>${c < 0 ? "" : zh(S[c][0])}</td>`).join("")}</tr>`).join("")}</table></div>
          <div class="la-s" role="group" aria-label="Bậc thang">${S.map((s, i) => `<button type="button" data-s="${i}" aria-pressed="${i === v}" style="--i:${i}">${zh(s[0])}<small>${s[1]}</small></button>`).join("")}</div></div>`; };
      el.addEventListener("click", (e) => { const g = (k) => { const b = e.target.closest(`[data-${k}]`); return b ? +b.dataset[k] : -1; }, a = g("a"), w = g("w"), s = g("s");
        if (a >= 0) { act = a; draw(); K.say(ask(A[act])); focus(`[data-a="${a}"]`); } else if (w >= 0) { who = w; draw(); focus(`[data-w="${w}"]`); } else if (s >= 0) { T[who][act] = s; draw(); K.say(tell(A[act], S[s])); focus(`[data-s="${s}"]`); } });
      draw();
    } });

  /* the book's listening test: hear a passage, read the statement, true or false */
  PcaYct.widget("listen5", { zh: "听一听", vi: "Nghe rồi chọn Đúng, Sai (phần 1)", cls: "on-main", note: "Chạm loa để nghe đoạn nói, rồi xem câu viết trên màn hình có đúng không.",
    mount(el, { K, x, rich, vi, hear, $ }) {
      const Q = x.listen5, got = Q.map(() => ""), focus = focusIn($, el); let at = 0;
      const draw = () => { const q = Q[at], g = got[at];
        el.innerHTML = `<div class="l5"><div class="l5-tabs" role="group" aria-label="Năm câu">${Q.map((p, i) => `<button type="button" data-t="${i}" aria-pressed="${i === at}" aria-label="Câu ${i + 1}">${got[i] ? (got[i] === p.a ? "✓" : "✗") : i + 1}</button>`).join("")}</div>
          <div class="l5-c"><div class="l5-h">${hear(q.say)}<b>Nghe đoạn nói số ${at + 1}</b></div><p class="l5-q">${rich(q.q)}${g ? vi(q.qv) : ""}</p>
          <div class="l5-o">${["Đúng", "Sai"].map((o) => `<button type="button" class="yk" data-o="${o}"${g ? " disabled" : ""} aria-pressed="${!!g && o === q.a}">${o === "Đúng" ? "✓" : "✗"} ${o}</button>`).join("")}</div>
          <div class="l5-say" aria-live="polite">${g ? `<p><b>${g === q.a ? "Chính xác!" : `Đáp án: ${q.a}.`}</b> ${rich(q.say)}${vi(q.vi)}</p>` : ""}</div></div></div>`; };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-t]"), o = e.target.closest("[data-o]");
        if (t) { at = +t.dataset.t; draw(); K.say(Q[at].say); return focus(`[data-t="${at}"]`); }
        if (o && !got[at]) { got[at] = o.dataset.o; draw(); focus(`[data-t="${(at + 1) % Q.length}"]`); } });
      draw();
    } });

  /* everything these games say is recorded */
  const { acts, steps } = L[2].ladder;
  SAY.push(...CASE.map(said), ...L[1].order2.map(should), ...acts.map(ask), ...acts.flatMap((a) => steps.map((s) => tell(a, s))), ...L[4].listen5.flatMap((q) => [q.say, q.q]));
})();
