/* YCT 5 Lesson 1, games of this unit: who can do kung fu (the landing, book page 4), the twelve Warm-up pictures (book page 1),
   the life line (book page 2), the quick-point game of Let's learn (book page 3), the two pictures to compare (book page 7),
   the class survey (book page 8) and the reading and writing halves of the book's test (book page 10) */
(() => {
  PcaYct.badge = '<svg class="belt" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M4 18h40v10H4z"/><path class="o" d="M20 26l-6 16 6-2 4 4 1-16zM28 26l6 16-6-2-4 4-1-16z"/><rect class="c" x="19" y="15" width="10" height="16" rx="3"/></svg>';

  /* who can do kung fu? pick a person, ask one of the two questions */
  PcaYct.widget("who", { zh: "谁会中国功夫？", vi: "Ai biết võ Trung Quốc?", cls: "on-pale", note: "Chọn một người, rồi bấm một câu hỏi. Nghe xem họ trả lời thế nào.",
    mount(el, { K, U, x, esc, rich, vi, zh, $ }) {
      const D = x.who, asked = new Set(); let p = 0, q = -1;
      const face = (k) => U.cast[k].image;
      const draw = () => { const [k, , A] = D.people[p];
        el.innerHTML = `<div class="wh"><div class="wh-row" role="group" aria-label="Chọn người">${D.people.map(([c, n], i) => `<button type="button" class="wh-p" data-p="${i}" aria-pressed="${i === p}"><img src="${face(c)}" alt="">${zh(n)}${asked.has(`${i}:0`) ? `<i class="wh-t${D.people[i][3] ? " is-yes" : ""}" aria-label="${D.people[i][3] ? "biết võ" : "không biết võ"}">${D.people[i][3] ? "会" : "不会"}</i>` : ""}</button>`).join("")}</div>
          <div class="wh-ask">${D.ask.map(([t, m], j) => `<button type="button" class="yk" data-q="${j}" aria-pressed="${q === j}">${zh(t)}<small>${m}</small></button>`).join("")}</div>
          <div class="wh-say" aria-live="polite">${q < 0 ? `<p>Hỏi ${esc(U.cast[k].vi)} một câu nhé!</p>` : `<p class="wh-a"><img src="${face(k)}" alt=""><span>${rich(A[q][0])}${vi(A[q][1])}</span></p>`}</div>
          ${asked.size >= D.people.length * 2 || D.people.every((_, i) => asked.has(`${i}:0`)) ? `<p class="wh-end">${rich(D.end[0])} ${rich(D.end[1])} ${vi(D.end[2])}</p>` : ""}</div>`; };
      el.addEventListener("click", (e) => { const a = e.target.closest("[data-p]"), b = e.target.closest("[data-q]");
        if (a) { p = +a.dataset.p; q = -1; draw(); K.say(D.people[p][1]); const f = $(`[data-p="${p}"]`, el); if (f) f.focus({ preventScroll: true }); return; }
        if (!b) return; q = +b.dataset.q; asked.add(`${p}:${q}`); draw(); const [k, , A] = D.people[p]; K.say([[D.ask[q][0], "yueyue"], [A[q][0], k]]); const f = $(`[data-q="${q}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* Warm-up: hear a word, touch its picture; the numbers come in the order of the book's recording */
  PcaYct.widget("pics", { zh: "听一听", vi: "Nghe và đánh số", cls: "on-main", note: "Chạm từng hình để nghe tên. Bấm “Nghe và đánh số”: nghe một từ, chạm đúng hình thì hình được đánh số 1 đến 12, giống bài trong sách.",
    mount(el, { K, U, zh, vi, src, $ }) { const P = U.warm, by = (n) => P.findIndex((p) => p[3] === n); let q = 0, got = new Set(), miss = false;
      const draw = (msg) => { el.innerHTML = `<div class="wp"><ol class="wp-g">${P.map(([z, m, p, n, big], i) => `<li><button type="button" data-p="${i}" class="${got.has(i) ? "is-got" : ""}"><img src="${src(p)}" alt="${m}">${big ? `<b class="wp-big" aria-hidden="true">${big}</b>` : ""}${got.has(i) ? `<b class="wp-n">${n}</b>` : ""}<span class="wp-w"${got.has(i) || !q ? "" : " hidden"}>${zh(z)}${vi(m)}</span></button></li>`).join("")}</ol>
        <div class="wp-bar"><button type="button" class="btn btn-a" data-go>${q && q <= P.length ? "Nghe lại" : q > P.length ? "Làm lại" : "Nghe và đánh số"}</button><p aria-live="polite">${msg || ""}</p></div></div>`; };
      const ask = () => { if (q > P.length) return draw("Xong cả 12 hình rồi, giỏi quá! Đọc to các từ theo thứ tự 1 đến 12 nhé."); draw(`Từ số ${q}: hình nào nhỉ?`); K.say(P[by(q)][0]); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-go]")) { if (q && q <= P.length) return K.say(P[by(q)][0]); got = new Set(); q = 1; miss = false; return ask(); }
        const b = e.target.closest("[data-p]"); if (!b) return; const i = +b.dataset.p; if (!q || q > P.length) { const w = $(".wp-w", b); if (w) w.hidden = false; return K.say(P[i][0]); }
        if (P[i][3] === q) { got.add(i); K.say(P[i][0]); q++; const was = miss; miss = false; draw(was ? "Đúng rồi, lần sau nhanh hơn nhé!" : "Đúng rồi!"); setTimeout(() => el.isConnected && ask(), 900); }
        else if (!got.has(i)) { miss = true; $(".wp-bar p", el).textContent = "Chưa đúng. Nghe lại nhé."; K.say(P[by(q)][0]); } });
      draw("");
    } });

  /* Let's play and say: touch the four people from the youngest to the oldest */
  PcaYct.widget("life", { zh: "排一排，说一说", vi: "Xếp các tuổi trong đời", cls: "on-pale", note: "Chạm bốn hình theo thứ tự: từ lúc mới sinh đến khi về già. Mỗi hình có một câu nói, đọc to theo nhé. Dùng thêm các từ bên dưới.",
    mount(el, { K, x, rich, vi, zh, src, $ }) { const L = x.life; let n = 0, msg = "";
      const draw = () => { el.innerHTML = `<div class="lf"><ol class="lf-row">${L.pics.map((p, i) => `<li><button type="button" data-l="${i}" class="${p.n <= n ? "is-on" : ""}"><img src="${src(p.pic)}" alt="${p.vi}"><b class="lf-n">${p.n <= n ? p.n : ""}</b></button></li>`).join("")}</ol>
        <p class="lf-f" aria-live="polite">${msg}</p><ol class="lf-say">${[...L.pics].sort((a, b) => a.n - b.n).filter((p) => p.n <= n).map((p) => `<li><b>${p.n}</b><button type="button" data-say="${p.zh}">${rich(p.zh)}</button>${vi(p.m)}</li>`).join("")}</ol>
        <p class="lf-w">${L.words.map((t) => `<span>${zh(t)}</span>`).join("")}</p>${n === L.pics.length ? '<button type="button" class="yk" data-again>Xếp lại</button>' : ""}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { n = 0; msg = ""; draw(); return; } const b = e.target.closest("[data-l]"); if (!b) return; const p = L.pics[+b.dataset.l]; if (p.n <= n) return K.say(p.zh);
        if (p.n === n + 1) { n++; msg = n === L.pics.length ? "Đúng thứ tự rồi! Em bé, bạn nhỏ, chú, rồi bà." : "Đúng rồi! Tiếp theo là ai?"; draw(); K.say(p.zh); }
        else { msg = n ? "Chưa đúng. Ai lớn hơn một chút nữa?" : "Chưa đúng. Ai nhỏ tuổi nhất?"; draw(); }
        const f = $(`[data-l="${b.dataset.l}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* Let's learn, pair work: one says a word, the other points to it as fast as they can */
  PcaYct.widget("point", { zh: "指一指", vi: "Chỉ nhanh thẻ từ", cls: "on-main", note: "Bấm “Bắt đầu”, nghe một từ rồi chạm thật nhanh vào thẻ đúng. Mười từ, xem bạn mất bao nhiêu giây. Chơi với bạn: một bạn đọc, một bạn chỉ.",
    mount(el, { K, U, zh, vi, shuffle, $ }) { const W = U.lessons.flatMap((l) => l.words); let left = [], q = -1, ok = 0, t0 = 0, msg = "";
      const draw = () => { el.innerHTML = `<div class="pt"><ol class="pt-g">${W.map((w, i) => `<li><button type="button" data-w="${i}">${zh(w.zh)}</button></li>`).join("")}</ol>
        <div class="pt-bar"><button type="button" class="btn btn-a" data-go>${q >= 0 ? "Nghe lại" : "Bắt đầu"}</button><p aria-live="polite">${msg}</p></div></div>`; };
      const next = () => { q = left.pop() ?? -1; if (q < 0) { msg = `Xong! Đúng ${ok} trên 10 từ, mất ${Math.round((Date.now() - t0) / 1000)} giây.`; return draw(); } msg = `Từ ${10 - left.length} trên 10`; draw(); K.say(W[q].zh); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-go]")) { if (q >= 0) return K.say(W[q].zh); left = shuffle(W.map((_, i) => i)).slice(0, 10); ok = 0; t0 = Date.now(); return next(); }
        const b = e.target.closest("[data-w]"); if (!b) return; const i = +b.dataset.w; if (q < 0) return K.say(W[i].zh);
        if (i === q) { ok++; b.classList.add("is-ok"); setTimeout(() => el.isConnected && next(), 500); } else { b.classList.add("is-no"); msg = `Chưa đúng: đó là ${W[i].vi}. Nghe lại nhé.`; $(".pt-bar p", el).textContent = msg; K.say(W[q].zh); left.unshift(q); } });
      draw();
    } });

  /* the class screen shows a whole exercise on one slide: the Warm-up match and the six pictures of Let's say, tap to open each answer */
  const rows = (el, y, list, cls) => { const { K, rich, vi, talk, src } = y, open = new Set();
    const draw = () => { el.innerHTML = `<ol class="rw ${cls}">${list.map((r, i) => `<li data-r="${i}" class="${open.has(i) ? "is-open" : ""}">${r.pic ? `<img src="${src(r.pic)}" alt="">` : `<b class="rw-n">${i + 1}</b>`}<button type="button" class="rw-b" data-open aria-expanded="${open.has(i)}">${r.lines.map(([, t, v], j) => (j && !open.has(i) ? `<span class="rw-q"><i>?</i></span>` : `<span class="rw-l">${r.tag && j ? `<i>${r.tag}</i>` : ""}${rich(t)}${j && v ? vi(v) : ""}</span>`)).join("")}</button></li>`).join("")}</ol>`; };
    el.addEventListener("click", (e) => { const li = e.target.closest("[data-r]"); if (!li || !e.target.closest("[data-open]")) return; const i = +li.dataset.r; open.add(i); draw(); K.say(talk(list[i].lines)); const f = el.querySelector(`[data-r="${i}"] [data-open]`); if (f) f.focus({ preventScroll: true }); });
    draw(); };
  PcaYct.widget("matchrows", { zh: "连一连", vi: "Câu hỏi nào, câu trả lời nào?", cls: "on-pale", note: "Cả lớp đọc câu hỏi và đoán câu trả lời A đến G, rồi chạm để mở.",
    mount(el, y) { const S = y.x.match; rows(el, y, S.items.map((t) => { const b = S.bank.find((x) => x[0] === t.a); return { tag: t.a, lines: [["a", t.lines[0][1]], ["b", b[2], b[3]]] }; }), "is-match"); } });
  PcaYct.widget("sayrows", { zh: "说一说", vi: "Họ thích gì?", cls: "on-pale", note: "Nhìn tranh, hỏi 他对什么感兴趣？ rồi cả lớp trả lời. Chạm để mở câu trả lời.",
    mount(el, y) { rows(el, y, y.x.cards.items.map((c) => ({ pic: c.image, lines: c.lines })), "is-say"); } });

  /* Let's write (book page 8): the passage with six blanks and the six words A to F */
  PcaYct.widget("passage", { zh: "写一写", vi: "Điền từ vào đoạn văn", cls: "on-pale", note: "Chọn từ A đến F cho chỗ trống đang sáng. Điền xong thì nghe cả đoạn.",
    mount(el, { K, x, rich, vi }) { const F = x.fill, B = x.writeBank; let got = 0, bad = -1;
      const gap = (t, i) => rich(t.replace("___", `⟦${i < got ? F[i][1] : ""}⟧`)).replace(/⟦(.*?)⟧/, (_, y) => `<span class="yt-gap${y ? " is-in" : ""}${i === got ? " is-at" : ""}"><small>${i + 1}</small>${y}</span>`);
      const draw = () => { el.innerHTML = `<div class="ps"><p class="ps-bank">${B.map((b, j) => `<button type="button" class="yk${bad === j ? " is-wrong" : ""}" data-b="${j}"${F.slice(0, got).some((f) => f[1] === b) || got >= F.length ? " disabled" : ""}><b>${"ABCDEF"[j]}</b>${rich(b)}</button>`).join("")}</p>
        <p class="ps-text">${F.map((f, i) => gap(f[0], i)).join("")}</p><p class="fb${got >= F.length ? " is-ok" : ""}" aria-live="polite">${got >= F.length ? "Điền xong rồi! Đọc to cả đoạn nhé." : bad >= 0 ? "Chưa hợp với chỗ này. Thử từ khác." : `Chỗ trống số ${got + 1}.`}</p>
        <div class="ps-go">${got >= F.length ? '<button type="button" class="btn btn-a" data-all>Nghe cả đoạn</button><button type="button" class="btn btn-line" data-again>Làm lại</button>' : ""}</div>${got >= F.length ? `<ol class="ps-vi">${F.map((f) => `<li>${vi(f[2])}</li>`).join("")}</ol>` : ""}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-all]")) return K.say(F.map((f) => [f[0].replace("___", f[1])])); if (e.target.closest("[data-again]")) { got = 0; bad = -1; return draw(); }
        const b = e.target.closest("[data-b]"); if (!b || got >= F.length) return; const j = +b.dataset.b;
        if (B[j] === F[got][1]) { K.say(F[got][0].replace("___", F[got][1])); got++; bad = -1; } else bad = j; draw(); const f = el.querySelector("[data-b]:not([disabled]), [data-all]"); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* Let's compare: same or not the same? six differences to find */
  PcaYct.widget("compare", { zh: "比一比", vi: "Giống hay khác?", cls: "on-pale", note: "Nhìn hai bức tranh. Chọn một thứ, rồi bấm 一样 (giống) hay 不一样 (khác). Tìm đủ sáu chỗ khác nhau.",
    mount(el, { K, x, rich, vi, zh, src, $ }) { const C = x.compare, done = {}; let at = -1, msg = "";
      const draw = () => { const found = C.filter((c, i) => !c.same && done[i]).length;
        el.innerHTML = `<div class="cp"><div class="cp-pics"><figure><img src="${src("compare-1")}" alt="Tranh 1"><figcaption>1</figcaption></figure><figure><img src="${src("compare-2")}" alt="Tranh 2"><figcaption>2</figcaption></figure></div>
          <p class="cp-n"><b>${found}</b> / 6 chỗ khác nhau</p><div class="cp-things" role="group" aria-label="Chọn một thứ">${C.map((c, i) => `<button type="button" class="yk${done[i] ? (c.same ? " is-same" : " is-diff") : ""}" data-c="${i}" aria-pressed="${i === at}">${zh(c.zh)}<small>${c.vi}</small></button>`).join("")}</div>
          <div class="cp-ask" aria-live="polite">${at < 0 ? "<p>Chọn một thứ để so sánh.</p>" : done[at] ? `<p class="cp-a"><button type="button" data-say="${C[at].say}">${rich(C[at].say)}</button>${vi(C[at].m)}</p>` : `<p>${rich(`她的${C[at].zh}一样吗？`)}</p><div class="cp-yn"><button type="button" class="btn btn-a" data-yn="1">${zh("一样")}</button><button type="button" class="btn btn-line" data-yn="0">${zh("不一样")}</button></div>`}<p class="fb">${msg}</p></div>
          ${found === 6 ? `<p class="cp-end">Tìm đủ sáu chỗ khác nhau rồi! ${rich("太好了！")}</p>` : ""}</div>`; };
      el.addEventListener("click", (e) => { const c = e.target.closest("[data-c]"), y = e.target.closest("[data-yn]");
        if (c) { at = +c.dataset.c; msg = ""; draw(); if (done[at]) K.say(C[at].say); const f = $(`[data-c="${at}"]`, el); if (f) f.focus({ preventScroll: true }); return; }
        if (!y || at < 0) return; const ok = (y.dataset.yn === "1") === !!C[at].same; if (!ok) { msg = "Nhìn kỹ lại hai bức tranh nhé!"; draw(); return; }
        done[at] = true; msg = ""; draw(); K.say(C[at].say); });
      draw();
    } });

  /* Let's do a survey: one topic, six classmates, boys and girls compared */
  PcaYct.widget("survey", { zh: "调查", vi: "Phiếu điều tra cả lớp", cls: "on-main", note: "Chọn một chủ đề, hỏi sáu bạn 你对……感兴趣吗？ Ghi bạn trai hay bạn gái và câu trả lời A, B hay C. Phiếu được lưu trên máy này.",
    mount(el, { K, x, rich, zh, vi, $ }) { const S = x.survey, saved = K.store.get("survey", { t: 0, rows: Array.from({ length: 6 }, () => ({ g: 0, a: -1 })) }), keep = () => K.store.set("survey", saved);
      const topic = () => S.topics[saved.t][0], ask = () => `你对${topic()}感兴趣吗？`;
      const tally = (g) => S.opts.map((_, k) => saved.rows.filter((r) => r.g === g && r.a === k).length);
      const sum = (g) => { const [a, b, c] = tally(g), part = [a && `${a}个对${topic()}感兴趣`, b && `${b}个觉得还可以`, c && `${c}个不感兴趣`].filter(Boolean); return part.length ? `${g ? "女同学" : "男同学"}里，${part.join("，")}。` : ""; };
      const draw = () => { const m = tally(0), f = tally(1), same = m.every((v, k) => v === f[k]), any = saved.rows.some((r) => r.a >= 0);
        el.innerHTML = `<div class="sv"><div class="sv-top" role="group" aria-label="Chủ đề">${S.topics.map(([z, v], i) => `<button type="button" class="yk" data-t="${i}" aria-pressed="${i === saved.t}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
          <p class="sv-q"><button type="button" data-say="${ask()}">${rich(ask())}</button></p>
          <table class="sv-tab"><thead><tr><th></th><th>男 / 女</th>${S.opts.map(([l, z]) => `<th>${l} ${zh(z)}</th>`).join("")}</tr></thead><tbody>${saved.rows.map((r, i) => `<tr><th>${i + 1}</th><td><button type="button" class="yk sv-g" data-g="${i}" aria-label="Đổi bạn trai, bạn gái">${zh(r.g ? "女" : "男")}</button></td>${S.opts.map(([l], k) => `<td><button type="button" class="sv-c" data-a="${i}:${k}" aria-pressed="${r.a === k}" aria-label="Bạn ${i + 1}: ${l}">${r.a === k ? "✓" : ""}</button></td>`).join("")}</tr>`).join("")}</tbody></table>
          <div class="sv-sum" aria-live="polite">${any ? [0, 1].map((g) => sum(g)).filter(Boolean).map((t) => `<p><button type="button" data-say="${t}">${rich(t)}</button></p>`).join("") + `<p class="sv-cmp">${rich(`男同学和女同学${same ? "一样" : "不一样"}。`)}</p>` : "<p>Chưa có câu trả lời nào.</p>"}</div>
          <button type="button" class="yk" data-clear>Xóa phiếu</button></div>`; };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-t]"), g = e.target.closest("[data-g]"), a = e.target.closest("[data-a]"); let f = null;
        if (t) { saved.t = +t.dataset.t; f = `[data-t="${t.dataset.t}"]`; K.say(ask()); }
        else if (g) { const r = saved.rows[+g.dataset.g]; r.g = 1 - r.g; f = `[data-g="${g.dataset.g}"]`; K.say(r.g ? "女" : "男"); }
        else if (a) { const [i, k] = a.dataset.a.split(":").map(Number), r = saved.rows[i]; r.a = r.a === k ? -1 : k; f = `[data-a="${a.dataset.a}"]`; if (r.a >= 0) K.say(S.opts[k][1]); }
        else if (e.target.closest("[data-clear]")) { saved.rows.forEach((r) => { r.g = 0; r.a = -1; }); f = "[data-clear]"; }
        else return; keep(); draw(); const b = f && $(f, el); if (b) b.focus({ preventScroll: true }); });
      draw();
    } });

  /* the reading half of the book's test (page 10), where each question has its own three words */
  PcaYct.widget("gaps", { zh: "读一读，选一选", vi: "Đọc rồi chọn từ (phần Đọc)", cls: "on-pale", note: "Đọc hai câu, chọn từ đúng cho chỗ trống. Chọn đúng thì nghe cả hai câu.",
    mount(el, { K, x, rich, vi, talk }) {
      const G = x.gaps, done = {}, full = (g) => g.lines.map(([w, t]) => [w, t.replace("___", g.a)]);
      const gap = (t, g, i) => rich(t.replace("___", `⟦${done[i] ? g.a : ""}⟧`)).replace(/⟦(.*?)⟧/, (_, y) => `<span class="yt-gap${y ? " is-in" : ""}">${y}</span>`);
      const draw = () => { el.innerHTML = `<ol class="gp">${G.map((g, i) => `<li data-i="${i}"><b class="gp-n">${i + 1}</b><p class="gp-t">${g.lines.map(([, t], j) => `<span><i>${"AB"[j]}</i>${t.includes("___") ? gap(t, g, i) : rich(t)}</span>`).join("")}</p><div class="gp-o">${g.o.map((o, k) => `<button type="button" data-o="${o}"${done[i] ? " disabled" : ""} class="${done[i] && o === g.a ? "is-right" : ""}"><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(g.vi)}` : ""}</p></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const li = b.closest("li"), i = +li.dataset.i, g = G[i];
        if (b.dataset.o !== g.a) { b.disabled = true; b.classList.add("is-wrong"); li.querySelector(".fb").textContent = "Chưa đúng. Đọc lại rồi thử nhé!"; return; }
        done[i] = true; draw(); K.say(talk(full(g))); });
      draw();
    } });

  /* the book's writing test: put the words in order */
  PcaYct.widget("compose", { zh: "组句", vi: "Ghép từ thành câu (bài Viết)", cls: "on-pale", note: "Chạm các từ theo đúng thứ tự để ghép thành câu. Chạm vào câu để bỏ từ cuối.",
    mount(el, { K, x, rich, vi, zh, $ }) { const C = x.compose, st = C.map(() => ({ used: [], ok: false }));
      const end = (c) => c.a[0].slice(-1), said = (c, s) => s.used.map((j) => c.w[j]).join("") + end(c);
      const draw = () => { el.innerHTML = `<ol class="cm">${C.map((c, i) => { const s = st[i], full = s.used.length === c.w.length; return `<li data-i="${i}" class="${s.ok ? "is-ok" : full ? "is-no" : ""}"><b class="cm-n">${i + 1}</b>
        <button type="button" class="cm-line" data-back aria-label="Câu đang ghép, chạm để bỏ từ cuối">${s.used.length ? rich(s.used.map((j) => c.w[j]).join(" ")) + (full ? zh(end(c)) : "") : "<i>…</i>"}</button>
        <div class="cm-w">${c.w.map((t, j) => `<button type="button" class="yk" data-j="${j}"${s.used.includes(j) || s.ok ? " disabled" : ""}>${zh(t)}</button>`).join("")}</div>
        <p class="fb" aria-live="polite">${s.ok ? `Đúng rồi! ${vi(c.vi)}${c.a.length > 1 ? ` Cũng đúng: ${rich(c.a.find((y) => y !== said(c, s)))}` : ""}` : full ? 'Chưa đúng. Chạm vào câu để bỏ từ rồi thử lại.' : ""}</p></li>`; }).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const li = e.target.closest("[data-i]"); if (!li) return; const i = +li.dataset.i, c = C[i], s = st[i]; if (s.ok) return K.say(said(c, s));
        const w = e.target.closest("[data-j]"); if (w) { s.used.push(+w.dataset.j); if (s.used.length === c.w.length && c.a.includes(said(c, s))) { s.ok = true; K.say(said(c, s)); } }
        else if (e.target.closest("[data-back]")) s.used.pop(); else return;
        draw(); const f = $(`[data-i="${i}"] [data-j]:not([disabled]), [data-i="${i}"] [data-back]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
})();
