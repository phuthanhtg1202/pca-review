/* YCT 5 Lesson 9, games of this unit: the buy-one-get-one ice-cream counter (book page 69), Dad's birthday present (page 68),
   say a word and point fast (page 67), my favourite food with 既……又…… (page 71), the twins' party plan (page 71),
   and the listening and writing halves of the book's test (pages 73 and 74) */
(() => {
  PcaYct.badge = '<svg class="cone" viewBox="0 0 48 48" aria-hidden="true"><path class="w" d="M15 22h18L24 45z"/><circle class="o" cx="24" cy="16" r="11"/></svg>';
  const ABC = "ABC";

  /* the counter: buy an ice cream, choose the free gift; 玩具 gets the seller's joke from the book */
  const G = [["饼干", "bánh quy", "w-binggan", [["mingming", "我要饼干。", "Em lấy bánh quy ạ."], ["shouhuo", "好！买冰激凌送饼干。", "Được! Mua kem tặng bánh quy."]]],
    ["饮料", "nước uống", "w-yinliao", [["mingming", "我要饮料。", "Em lấy nước uống ạ."], ["shouhuo", "好！买冰激凌送饮料。", "Được! Mua kem tặng nước uống."]]],
    ["玩具", "đồ chơi", "w-wanju", [["mingming", "我想要玩具。", "Em muốn đồ chơi cơ."], ["shouhuo", "什么？你想要玩具？我们有玩具饼干！", "Gì cơ? Em muốn đồ chơi à? Ở đây có bánh quy hình đồ chơi đấy!"]]]];
  PcaYct.widget("cone", { zh: "买一送一", vi: "Mua một tặng một", cls: "on-pale", note: "Mua một cây kem, rồi chạm vào món quà bạn muốn được tặng kèm. Thử chọn cả đồ chơi xem anh bán kem nói gì!",
    mount(el, { K, rich, zh, src, line, talk, fit }) {
      let pick = -1; const ask = "冰激凌既好吃又便宜！现在买一送一！你想要什么？";
      const draw = () => { el.innerHTML = `<div class="cn"><button type="button" class="cn-ask" data-say="${ask}" data-who="shouhuo">${rich(ask)}<small>Kem vừa ngon lại vừa rẻ! Đang mua một tặng một! Em muốn gì nào?</small></button>
        <div class="cn-row"><figure class="cn-cone"><img src="${src("w-bingjiling")}" alt="Cây kem">${zh("冰激凌")}</figure><b class="cn-plus" aria-hidden="true">+</b>
        <div class="cn-gifts" role="group" aria-label="Quà tặng kèm">${G.map(([z, v, p], i) => `<button type="button" data-g="${i}" aria-pressed="${pick === i}"${pick === i ? ' class="is-on"' : ""}><img src="${src(i === 2 && pick === 2 ? "g-toycookie" : p)}" alt="${v}">${zh(i === 2 && pick === 2 ? "玩具饼干" : z)}<small>${i === 2 && pick === 2 ? "bánh quy đồ chơi" : v}</small></button>`).join("")}</div></div>
        <div class="cn-say" aria-live="polite">${pick < 0 ? "<p>Chưa chọn quà. Chạm vào một món nhé!</p>" : `<ol class="yb">${G[pick][3].map((l, j) => line(l, j)).join("")}</ol>`}</div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; pick = +b.dataset.g; draw(); K.say(talk(G[pick][3])); const f = el.querySelector(`[data-g="${pick}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* Dad's birthday: three presents, Mum answers each (the third present and its answer are ours, the first two are the book's) */
  const P = [["手表", "đồng hồ", "w-shoubiao", [["yueyue", "送一块漂亮的手表吧。", "Tặng bố một chiếc đồng hồ thật đẹp đi ạ."], ["mama", "你不记得了？去年我们已经送他手表了。", "Con không nhớ à? Năm ngoái mình tặng bố đồng hồ rồi."]]],
    ["巧克力蛋糕", "bánh sô-cô-la", "g-cake", [["yueyue", "送一个大大的巧克力蛋糕。", "Tặng bố một cái bánh sô-cô-la thật to."], ["mama", "爸爸不爱吃巧克力。", "Bố không thích ăn sô-cô-la."], ["yueyue", "我有办法，我帮爸爸吃。", "Con có cách rồi, con ăn giúp bố."]]],
    ["书", "sách", "g-book", [["yueyue", "送一本书吧。", "Tặng bố một quyển sách đi ạ."], ["mama", "好啊，爸爸爱看书。", "Hay đấy, bố thích đọc sách."]]]];
  PcaYct.widget("gifts", { zh: "送什么礼物？", vi: "Chọn quà cho bố", cls: "on-main", note: "Chạm vào một hộp quà. Nguyệt Nguyệt đề nghị, mẹ trả lời. Món nào được?",
    mount(el, { K, rich, zh, src, line, talk, fit }) {
      let pick = -1; const ask = "下周六是你爸爸的生日，我们送他什么礼物好呢？", you = "下个月是谁的生日？你想送他什么礼物？为什么？";
      const draw = () => { el.innerHTML = `<div class="gf"><button type="button" class="gf-ask" data-say="${ask}" data-who="mama">${rich(ask)}<small>Thứ Bảy tuần sau là sinh nhật bố con, mình tặng bố quà gì thì hay nhỉ?</small></button>
        <div class="gf-boxes" role="group" aria-label="Ba món quà">${P.map(([z, v, p], i) => `<button type="button" data-p="${i}" aria-pressed="${pick === i}" class="${pick === i ? "is-on" : ""}"><span class="gf-lid" aria-hidden="true"></span><img src="${src(p)}" alt="${v}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
        <div class="gf-say" aria-live="polite">${pick < 0 ? "<p>Chưa mở hộp nào. Chạm vào một hộp quà nhé!</p>" : `<ol class="yb">${P[pick][3].map((l, j) => line(l, j)).join("")}</ol>`}</div>
        <p class="gf-you"><b>Còn bạn?</b> <button type="button" data-say="${you}">${rich(you)}</button> <small>Tháng sau là sinh nhật ai? Bạn muốn tặng quà gì? Vì sao?</small></p></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (!b) return; pick = +b.dataset.p; draw(); K.say(talk(P[pick][3])); const f = el.querySelector(`[data-p="${pick}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the book's pair work on page 67: one says a word, the other points to it as fast as they can */
  PcaYct.widget("point", { zh: "指一指", vi: "Nghe rồi chạm thật nhanh", cls: "on-main", note: "Bấm “Đọc một từ”, rồi chạm thật nhanh vào hình đúng. Chơi theo cặp: một bạn đọc, một bạn chạm.",
    mount(el, { K, U, zh, shuffle, fit }) {
      const W = U.lessons.flatMap((L) => L.words).filter((w) => !w.zh.includes("…")), got = new Set(); let now = null, t0 = 0, last = "";
      const cards = shuffle(W.map((w, i) => i));
      const draw = (msg = "") => { el.innerHTML = `<div class="pt"><div class="pt-top"><button type="button" class="btn btn-a" data-go>${now === null ? "Đọc một từ" : "Đọc lại"}</button><p class="pt-n">Đúng <b>${got.size}</b>/${W.length}</p><p class="pt-msg" aria-live="polite">${msg}</p></div>
        <div class="pt-grid">${cards.map((i) => `<button type="button" data-w="${i}" class="${got.has(i) ? "is-got" : ""}"${got.has(i) ? " disabled" : ""}><img src="${W[i].image}" alt="">${zh(W[i].zh)}</button>`).join("")}</div></div>`; fit(); };
      const next = () => { const left = W.map((_, i) => i).filter((i) => !got.has(i)); if (!left.length) { now = null; return draw("Chạm hết rồi! Giỏi quá!"); } now = shuffle(left)[0]; t0 = Date.now(); draw(); K.say(W[now].zh); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-go]")) { if (now === null) next(); else K.say(W[now].zh); return; }
        const b = e.target.closest("[data-w]"); if (!b || now === null) return; const i = +b.dataset.w;
        if (i !== now) { b.classList.add("is-wrong"); setTimeout(() => b.classList.remove("is-wrong"), 500); K.say(W[i].zh); return; }
        got.add(i); last = `${W[i].zh}: ${W[i].vi}. ${((Date.now() - t0) / 1000).toFixed(1)} giây!`; now = null; draw(last); setTimeout(() => { if (now === null && got.size < W.length) next(); }, 1400); });
      draw();
    } });

  /* page 71: tick what you like most, choose two good things, say it with 既……又…… */
  PcaYct.widget("fav", { zh: "我最爱吃……", vi: "Món mình thích nhất", cls: "on-pale", note: "Chạm vào món bạn thích nhất, rồi chọn hai điều tốt của nó. Nói câu với 既……又…… cho bạn ngồi cạnh nghe.",
    mount(el, { K, x, rich, zh, vi, src, hear, fit }) {
      const F = x.fav, I = F.items; let at = -1, two = [];
      const draw = () => { const f = I[at], out = f && two.length === 2 ? F.say(f, two[0], two[1]) : "";
        el.innerHTML = `<div class="fv"><table class="fv-t"><thead><tr><th></th>${I.map(([z, , p, v], i) => `<th><button type="button" data-f="${i}" aria-pressed="${at === i}"><img src="${src(p)}" alt="${v}">${zh(z)}</button></th>`).join("")}</tr></thead>
          <tbody><tr><th>${rich("我最爱吃/喝")}</th>${I.map((_, i) => `<td>${at === i ? '<span class="fv-tick">✓</span>' : ""}</td>`).join("")}</tr></tbody></table>
          ${f ? `<div class="fv-why"><b>Vì sao? Chọn hai điều:</b><div>${f[4].map((q) => `<button type="button" class="yk" data-q="${q}" aria-pressed="${two.includes(q)}">${zh(q)}<small>${F.why[q]}</small></button>`).join("")}</div></div>` : "<p>Chạm vào một món ở hàng trên nhé!</p>"}
          <p class="fv-out" aria-live="polite">${out ? `${rich(out)} ${hear(out)} ${vi(`Tớ thích nhất ${f[3]}, ${f[3]} vừa ${F.why[two[0]]} vừa ${F.why[two[1]]}.`)}` : f ? rich(`我最爱${f[1]}${f[0]}，${f[0]}既……又……`) : ""}</p></div>`; fit(); };
      el.addEventListener("click", (e) => { const a = e.target.closest("[data-f]"), q = e.target.closest("[data-q]");
        if (a) { at = +a.dataset.f; two = []; draw(); K.say(`我最爱${I[at][1]}${I[at][0]}。`); }
        else if (q) { const k = q.dataset.q; two = two.includes(k) ? two.filter((y) => y !== k) : [...two, k].slice(-2); draw(); if (two.length === 2) K.say(F.say(I[at], two[0], two[1])); }
        const f = a ? el.querySelector(`[data-f="${at}"]`) : q ? el.querySelector(`[data-q="${q.dataset.q}"]`) : null; if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* page 71: plan the birthday party of the ten-year-old twins Bob and Jane; the book's form is in English, the Chinese is ours */
  PcaYct.widget("party", { zh: "生日会计划", vi: "Kế hoạch tiệc sinh nhật", cls: "on-main", note: "Bob và Jane là cặp song sinh, sắp tròn mười tuổi. Cả nhóm chọn từng dòng, rồi đọc to kế hoạch của nhóm mình.",
    mount(el, { K, x, rich, zh, vi, fit }) {
      const R = x.party.rows, v = R.map((r) => 0), said = (i) => R[i].say(...R[i].opts[v[i]]);
      const draw = () => { el.innerHTML = `<div class="pa"><div class="pa-rows">${R.map((r, i) => `<div class="pa-row"><b>${zh(r.zh)}<small>${r.vi}</small></b><div>${r.opts.map(([z, t], k) => `<button type="button" class="yk" data-r="${i}:${k}" aria-pressed="${v[i] === k}">${zh(z)}<small>${t}</small></button>`).join("")}</div></div>`).join("")}</div>
        <div class="pa-card"><h4>${rich("生日会计划")}<small>Tiệc mười tuổi của ${x.party.name}</small></h4><ol>${R.map((_, i) => { const [t, m] = said(i); return `<li>${rich(t)}${vi(m)}</li>`; }).join("")}</ol><button type="button" class="btn btn-a" data-all>Đọc kế hoạch</button></div></div>`; fit(); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-all]")) return K.say(R.map((_, i) => [said(i)[0]]));
        const b = e.target.closest("[data-r]"); if (!b) return; const [i, k] = b.dataset.r.split(":").map(Number); v[i] = k; draw(); K.say(said(i)[0]); const f = el.querySelector(`[data-r="${i}:${k}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* test 1, page 73: one picture, three sentences heard, which one goes with it? */
  PcaYct.widget("ears", { zh: "听一听，选一选", vi: "Nghe rồi chọn câu đúng (bài 1)", cls: "on-pale", note: "Bấm A, B, C để nghe ba câu. Câu nào hợp với tranh? Chọn A, B hay C.",
    mount(el, { K, x, rich, vi, fit }) {
      const E = x.ears, done = {}, miss = {}; let at = 0;
      const draw = (msg = "") => { const e = E[at], d = done[at];
        el.innerHTML = `<div class="ea"><ol class="ea-dots" aria-label="Sáu câu">${E.map((_, i) => `<li><button type="button" data-at="${i}" aria-current="${i === at}" class="${done[i] ? "is-got" : ""}">${i + 1}</button></li>`).join("")}</ol>
          <div class="ea-in"><img src="${e.image}" alt=""><div><div class="ea-hear">${ABC.split("").map((c, k) => `<button type="button" class="btn btn-m" data-h="${k}">▶ ${c}</button>`).join("")}<button type="button" class="btn btn-line" data-h="all">Nghe cả ba</button></div>
          <div class="ea-pick">${ABC.split("").map((c) => `<button type="button" data-c="${c}"${d || (miss[at] || []).includes(c) ? " disabled" : ""} class="${d && c === e.a ? "is-right" : (miss[at] || []).includes(c) ? "is-wrong" : ""}">${c}</button>`).join("")}</div>
          <p class="fb${d ? " is-ok" : ""}" aria-live="polite">${d ? `Đúng rồi! ${vi(e.vi)} <span>${e.why}</span>` : msg}</p>
          ${d ? `<ol class="ea-text" type="A">${e.o.map((t, k) => `<li class="${ABC[k] === e.a ? "is-right" : ""}">${rich(t)}</li>`).join("")}</ol>` : ""}</div></div></div>`; fit(); };
      el.addEventListener("click", (ev) => { const e = E[at], n = ev.target.closest("[data-at]"), h = ev.target.closest("[data-h]"), c = ev.target.closest("[data-c]");
        if (n) { at = +n.dataset.at; return draw(); }
        if (h) return K.say(h.dataset.h === "all" ? e.o.map((t) => [t]) : e.o[+h.dataset.h]);
        if (!c) return; if (c.dataset.c !== e.a) { (miss[at] ||= []).push(c.dataset.c); return draw("Chưa đúng. Nghe lại rồi thử nhé!"); }
        done[at] = true; draw(); K.say(e.o[ABC.indexOf(e.a)]); });
      draw();
    } });

  /* test 3, page 74: write the character for the pinyin; here: choose it from three that sound alike */
  PcaYct.widget("pen", { zh: "写一写", vi: "Chọn chữ theo pinyin (bài 3)", cls: "on-main", note: "Đọc pinyin trên chỗ trống, rồi chọn đúng chữ. Ba chữ đọc gần giống nhau, nhìn kỹ nhé! Chọn xong, tập viết chữ đó vào vở.",
    mount(el, { K, x, rich, vi, fit }) {
      const W = x.pen, done = {};
      const gap = (p, i) => rich(p.t.replace("___", "⟦⟧")).replace("⟦⟧", `<span class="pn-gap"><i>${p.py}</i><b>${done[i] ? p.a : ""}</b></span>`);
      const draw = () => { el.innerHTML = `<ol class="pn">${W.map((p, i) => `<li data-i="${i}"><b class="pn-n">${i + 1}</b><p class="pn-t">${gap(p, i)}</p><div class="pn-o">${p.o.map((o) => `<button type="button" data-o="${o}"${done[i] ? " disabled" : ""} class="${done[i] && o === p.a ? "is-right" : ""}" lang="zh-CN">${o}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(p.vi)}` : ""}</p></li>`).join("")}</ol>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const li = b.closest("li"), i = +li.dataset.i, p = W[i];
        if (b.dataset.o !== p.a) { b.disabled = true; b.classList.add("is-wrong"); li.querySelector(".fb").textContent = "Chưa đúng. Đọc lại pinyin rồi thử nhé!"; return; }
        done[i] = true; draw(); K.say(p.t.replace("___", p.a)); });
      draw();
    } });
})();
