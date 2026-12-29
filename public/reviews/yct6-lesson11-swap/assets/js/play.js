/* YCT 6 Lesson 11, games of this unit: the swap blanket with the table of page 89 (also on the landing), the bingo card of page 85,
   and the vote for the bravest (page 89). The test exercises come from ../_kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="tag" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 24 20 8h20a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H20z"/><circle class="h" cx="18" cy="24" r="3.4"/><path class="f" d="M26 19h11M26 29h11"/></svg>';

  /* the swap blanket: my thing, your thing, and does the other child want it? Every swap that works goes into the table of the book */
  PcaYct.widget("swap", { zh: "换一换", vi: "Tấm khăn đổi đồ", cls: "on-pale", note: "Chọn một món của mình và một món trên khăn, rồi bấm hỏi. Đổi được thì món đồ được ghi vào bảng như trang 89 của sách. Sau đó đổi đồ thật với bạn cùng lớp.",
    mount(el, { K, U, rich, zh, vi, src, $, fit }) {
      const M = U.mine, Y = U.yours, T = U.swapSay, log = []; let a = 0, b = 0, res = null;
      const row = (key, L, at, label) => `<div class="sw-side is-${key}"><p class="sw-h">${label}</p><div class="sw-row" role="group" aria-label="${label}">${L.map((g, i) => `<button type="button" data-${key}="${i}" aria-pressed="${i === at}"${key === "b" && log.some((l) => l[1] === i) ? ' class="is-gone"' : ""}><img src="${src(g[2])}" alt="">${zh(g[0])}<small>${g[1]}</small>${key === "b" ? `<b>${g[4]} ${zh("元")}</b>` : ""}</button>`).join("")}</div></div>`;
      const say = (t, w, v) => `<li class="by-${w}"><button type="button" data-say="${t}" data-who="${w}">${rich(t)}</button>${vi(v)}</li>`;
      const draw = () => { const ok = M[a][3];
        el.innerHTML = `<div class="sw"><div class="sw-cloth">${row("a", M, a, "Đồ của mình")}<div class="sw-mid"><button type="button" class="btn btn-a" data-ask>${zh("换")}<span>Hỏi đổi</span></button></div>${row("b", Y, b, "Đồ trên khăn của Jack")}</div>
          <ol class="sw-talk" aria-live="polite">${say(T.ask(M[a][0], Y[b][0]), "mali", `Tớ lấy ${M[a][1]} này đổi ${Y[b][1]} của cậu, được không?`)}${res === null ? "" : say(ok ? T.yes(M[a][0]) : T.no(M[a][0]), "jieke", ok ? `${M[a][1][0].toUpperCase()}${M[a][1].slice(1)} này đẹp thật! Mình đổi đi.` : `${M[a][1][0].toUpperCase()}${M[a][1].slice(1)} này hơi cũ, xin lỗi, tớ không muốn đổi.`)}</ol>
          ${log.length ? `<table class="sw-log"><thead><tr><th></th><th>${zh("我的东西")}</th><th>${zh("换来的东西")}</th><th>${zh("多少钱")}</th><th></th></tr></thead><tbody>${log.map(([i, j], n) => `<tr><th>${n + 1}</th><td>${zh(M[i][0])}</td><td>${zh(Y[j][0])}</td><td>${Y[j][4]} ${zh("元")}</td><td><button type="button" class="yk-hear" data-say="${T.got(M[i][0], Y[j][0], Y[j][3])}" aria-label="Nghe cả câu">▶</button></td></tr>`).join("")}</tbody></table>` : ""}</div>`; fit(); };
      el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; const d = t.dataset; let f = "";
        if (d.a) { a = +d.a; res = null; f = `[data-a="${a}"]`; K.say(M[a][0]); } else if (d.b) { b = +d.b; res = null; f = `[data-b="${b}"]`; K.say(`这个${Y[b][0]}${Y[b][3]}元。`); }
        else if ("ask" in d) { const ok = M[a][3]; res = ok; f = "[data-ask]"; const L = [[T.ask(M[a][0], Y[b][0]), "mali"], [ok ? T.yes(M[a][0]) : T.no(M[a][0]), "jieke"]]; if (ok && !log.some(([i, j]) => i === a && j === b)) { log.push([a, b]); if (log.length > 4) log.shift(); } if (ok) L.push([T.got(M[a][0], Y[b][0], Y[b][3])]); K.say(L); }
        else return; draw(); const g = $(f, el); if (g) g.focus({ preventScroll: true }); });
      draw();
    } });

  /* the bingo card of page 85: hear a word, find it, three in a row wins */
  PcaYct.widget("bingo", { zh: "宾果", vi: "Bingo từ mới", cls: "on-main", note: "Bấm để nghe một từ, tìm từ đó trên thẻ rồi chạm vào. Có ba ô thẳng hàng thì hô “Bingo!”.",
    mount(el, { K, zh, esc, shuffle, $ }) {
      const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; let card, calls, now, hit, bad, open;
      const reset = () => { card = shuffle(K.words()).slice(0, 9); calls = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]); now = -1; hit = []; bad = -1; open = false; };
      const won = () => LINES.find((l) => l.every((i) => hit.includes(i)));
      const draw = () => { const W = won(); el.innerHTML = `<div class="bg"><div class="bg-card">${card.map((w, i) => `<button type="button" data-i="${i}" class="${W && W.includes(i) ? "is-win" : hit.includes(i) ? "is-hit" : bad === i ? "is-wrong" : ""}"${hit.includes(i) || W ? " disabled" : ""}>${zh(w.zh, { bare: !hit.includes(i) })}<small>${hit.includes(i) ? esc(w.vi) : ""}</small></button>`).join("")}</div>
          <div class="bg-side" aria-live="polite">${W ? `<p class="bg-win">Bingo!</p><p>Đọc to ba từ thẳng hàng: ${W.map((i) => zh(card[i].zh)).join(" ")}</p><p><button type="button" class="btn btn-a" data-again>Thẻ mới</button></p>` : `<p><button type="button" class="btn btn-a" data-call>${now < 0 ? "Nghe từ đầu tiên" : "Nghe lại"}</button></p><p>${bad >= 0 ? "Chưa phải từ này. Nghe lại nhé!" : now < 0 ? "Sẵn sàng chưa?" : "Từ vừa nghe ở ô nào?"}</p>${now >= 0 ? `<p>${open ? `Gợi ý: ${esc(card[now].vi)}` : `<button type="button" class="btn btn-line" data-hint>Gợi ý nghĩa</button>`}</p>` : ""}`}</div></div>`; };
      const next = () => { now = calls.find((i) => !hit.includes(i)); open = false; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset; let f = "[data-call]";
        if ("again" in d) reset(); else if ("call" in d) { if (now < 0) next(); bad = -1; K.say(card[now].zh); } else if ("hint" in d) open = true;
        else if (d.i) { const i = +d.i; if (now < 0) return; if (i !== now) { bad = i; K.say(card[now].zh); f = `[data-i="${i}"]`; } else { bad = -1; hit.push(i); if (won()) { K.say(card[i].zh); f = "[data-again]"; } else { const was = card[i].zh; next(); K.say([[was], [card[now].zh]]); } } } else return;
        draw(); const g = $(f, el); if (g) g.focus({ preventScroll: true }); });
      reset(); draw();
    } });

  /* everybody says the bravest thing they have done, then the class votes */
  PcaYct.widget("brave", { zh: "谁最勇敢？", vi: "Bình chọn bạn dũng cảm nhất", cls: "on-pale", note: "Mỗi bạn kể một việc dũng cảm nhất mình từng làm: 我敢……。 Cả lớp giơ tay, thầy cô bấm + để đếm phiếu.",
    mount(el, { K, U, rich, zh, vi, $ }) {
      const B = U.brave, n = B.map(() => 0);
      const draw = () => { const m = Math.max(...n); el.innerHTML = `<ul class="bv">${B.map(([z, v], i) => `<li class="${m && n[i] === m ? "is-top" : ""}"><button type="button" class="bv-say" data-say="${z}">${rich(z)}</button>${vi(v)}<p class="bv-n"><button type="button" data-v="${i}:-1" aria-label="Bớt một phiếu"${n[i] ? "" : " disabled"}>−</button><output>${n[i]}</output><button type="button" data-v="${i}:1" aria-label="Thêm một phiếu">+</button>${m && n[i] === m ? `<b>${zh("最勇敢")}</b>` : ""}</p></li>`).join("")}</ul>
          <p class="bv-end"><button type="button" class="btn btn-a" data-say="你最勇敢！">${zh("你最勇敢！")}</button> <span>Cả lớp cùng nói với bạn thắng.</span></p>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (!b) return; const [i, k] = b.dataset.v.split(":").map(Number); n[i] = Math.max(0, n[i] + k); draw(); const f = $(`[data-v="${i}:${n[i] ? k : 1}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
})();
