/* YCT 1 Lesson 2: a flying saucer lands in the garden at dusk. The sections are stars across a night sky; the open one lights up.
   Signature: the child's own Chinese name card, made from the book's family and given names (lesson 3 part "mycard"). */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, hear, store, btn, $, $$ }) => {
  const M = U.meta, N = U.names;
  const STAR = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="st" d="M24 3l6.2 13.3 14.5 1.7-10.7 9.9 2.9 14.4L24 35.1 11.1 42.3 14 27.9 3.3 18l14.5-1.7z"/></svg>';
  /* the saved name: family name + one or two given-name characters */
  const fam = () => store.get("fam", ""), giv = () => store.get("giv", []);
  const myName = () => (fam() && giv().length ? fam() + giv().join("") : "");
  const card = (big) => { const n = myName(); return `<div class="namecard${big ? " is-big" : ""}"><p class="nc-top"><span>名片</span><i aria-hidden="true">★</i></p>
      ${n ? `<p class="nc-zh">${zh("我叫")} <b>${zh(n)}</b></p><button class="btn btn-m" type="button" data-say-name>Nghe tên mình</button>` : `<p class="nc-zh">${zh("我叫")} <b class="nc-empty">？？</b></p><p class="nc-hint">Chọn họ và tên ở bài “Đặt tên tiếng Trung”.</p>`}</div>`; };
  const sayName = () => { const n = myName(); if (n) K.say([["我叫"], ...[...n].map((c) => [c])]); };
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật các thẻ từ, rồi bay một vòng thắp sáng sáu ngôi sao."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò nhỏ, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: STAR, walk: { zh: "星星亮了", vi: "Thắp sáng sáu ngôi sao" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="beam" aria-hidden="true"></div>
      <div class="land-in"><div class="land-ask"><p class="land-kick">YCT 1 · Bài 2</p><h1><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.title)}</button></h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
        <div class="land-card" id="landCard">${card(true)}</div></div>`,
    start(root) { root.addEventListener("click", (e) => { if (e.target.closest("[data-say-name]")) sayName(); }); },
    nav: (p) => `${STAR}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-beam"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["namelist", "talk", "grammar", "mycard", "strokes", "practice"], 4: ["match", "booktest", "tricky", "practice"] },
    parts: {
      /* page 7 of the book: family names, boys' names, girls' names */
      namelist: () => `<section class="field on-pale" data-part="namelist"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">中文名字</span> Tên tiếng Trung trong sách</h3></div>
        <p class="lead">Chạm vào một chữ để nghe. Tên Trung Quốc thường có ý nghĩa đẹp, như tên người Việt.</p>
        ${[["family", "Họ"], ["boy", "Tên hay cho bạn trai"], ["girl", "Tên hay cho bạn gái"]].map(([k, t]) => `<h4 class="nl-h">${esc(t)}</h4><ul class="nl nl-${k}">${N[k].map(([c, m]) => `<li><button type="button" data-say="${c}">${zh(c)}<span>${esc(m)}</span></button></li>`).join("")}</ul>`).join("")}</div></section>`,
      /* the book's task: give yourself a Chinese name and make a name card */
      mycard: () => `<section class="field on-main" data-part="mycard"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">名片</span> Làm thẻ tên của mình</h3></div>
        <p class="lead">Chọn một họ, rồi một hoặc hai chữ làm tên. Thẻ tên được lưu lại trên máy này.</p>
        <div class="mk"><div class="mk-pick"><p class="mk-step">1. Chọn họ</p><div class="mk-row" data-pick="fam">${N.family.map(([c, v]) => `<button type="button" data-c="${c}" aria-pressed="${fam() === c}">${zh(c)}<span>${esc(v)}</span></button>`).join("")}</div>
          <p class="mk-step">2. Chọn tên (tối đa hai chữ)</p><div class="mk-row" data-pick="giv">${[...N.boy, ...N.girl].map(([c, m]) => `<button type="button" data-c="${c}" aria-pressed="${giv().includes(c)}">${zh(c)}<span>${esc(m)}</span></button>`).join("")}</div>
          <button class="btn btn-plain" type="button" data-clear>Chọn lại</button></div>
          <div class="mk-card" aria-live="polite">${card(false)}</div></div></div></section>`,
      /* Let's match, page 7: a question on the left, its answer on the right */
      match: (x) => `<section class="field on-pale" data-part="match"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">连一连</span> Nối câu hỏi với câu đáp</h3></div>
        <p class="lead">Chạm một câu bên trái, rồi chạm câu đáp hợp với nó bên phải.</p><div class="mt"></div></div></section>`,
      /* the book's test, page 8: listen or read, look at the picture, true or false */
      booktest: (x) => `<section class="field" data-part="booktest"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">对不对</span> Nhìn hình: đúng hay sai?</h3></div>
        <p class="lead">Câu 1 đến 3: nghe rồi nhìn hình. Câu 4 đến 6: đọc chữ rồi nhìn hình.</p>
        <ol class="bt">${x.test.map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><div class="bt-q">${t.kind === "listen" ? `<button class="btn btn-m" type="button" data-say="${esc(t.say)}">Nghe câu ${i + 1}</button><p class="bt-say" hidden>${rich(t.say)}</p>` : `<p class="bt-word">${rich(t.say)} ${hear(t.say)}</p>`}
          <div class="row"><button type="button" class="tf" data-tf="Đúng">✓ Đúng</button><button type="button" class="tf" data-tf="Sai">✗ Sai</button></div><p class="fb" aria-live="polite"></p></div></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      mycard(sec) {
        const draw = () => { $(".mk-card", sec).innerHTML = card(false); const l = $("#landCard"); if (l) l.innerHTML = card(true); $$("[data-pick] button", sec).forEach((b) => b.setAttribute("aria-pressed", b.closest("[data-pick]").dataset.pick === "fam" ? fam() === b.dataset.c : giv().includes(b.dataset.c))); };
        sec.addEventListener("click", (e) => {
          if (e.target.closest("[data-say-name]")) return sayName();
          if (e.target.closest("[data-clear]")) { store.set("fam", ""); store.set("giv", []); return draw(); }
          const b = e.target.closest("[data-c]"); if (!b) return; const c = b.dataset.c;
          if (b.closest("[data-pick]").dataset.pick === "fam") store.set("fam", c);
          else { let g = giv(); g = g.includes(c) ? g.filter((x) => x !== c) : [...g, c].slice(-2); store.set("giv", g); }
          K.say(c); draw();
        });
      },
      match(sec, x) {
        const host = $(".mt", sec), Q = x.match, R = K.shuffle(Q.map((_, i) => i)); let pick = -1, done = [], bad = -1;
        const draw = () => { host.innerHTML = `<div class="mt-cols"><ol class="mt-a">${Q.map((m, i) => `<li><button type="button" data-q="${i}" class="${done.includes(i) ? "is-got" : i === pick ? "is-on" : ""}"${done.includes(i) ? " disabled" : ""}><b>${i + 1}</b>${rich(m[0])}</button></li>`).join("")}</ol>
            <ol class="mt-b">${R.map((i, k) => `<li><button type="button" data-r="${i}" class="${done.includes(i) ? "is-got" : bad === i ? "is-wrong" : ""}"${done.includes(i) ? " disabled" : ""}><b>${"ABC"[k]}</b>${rich(Q[i][1])}</button>${done.includes(i) ? vi(Q[i][2]) : ""}</li>`).join("")}</ol></div>
            <p class="fb" aria-live="polite">${done.length === Q.length ? "Nối xong rồi! Đọc to từng cặp nhé." : bad >= 0 ? "Chưa hợp. Thử câu khác nhé." : pick < 0 ? "Chọn một câu bên trái trước." : ""}</p>${done.length === Q.length ? '<button class="btn btn-m" type="button" data-again>Làm lại</button>' : ""}`; };
        host.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
          if ("again" in d) { done = []; pick = bad = -1; } else if ("q" in d) { pick = +d.q; bad = -1; K.say(Q[pick][0]); }
          else if ("r" in d && pick >= 0) { if (+d.r === pick) { done.push(pick); K.say(Q[pick][1]); pick = bad = -1; } else bad = +d.r; }
          draw(); });
        draw();
      },
      booktest(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-tf]"); if (!b) return; const li = b.closest("li"), t = x.test[+li.dataset.i], ok = b.dataset.tf === t.a;
          $$("[data-tf]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y.dataset.tf === t.a); y.classList.toggle("is-wrong", y === b && !ok); });
          const s = $(".bt-say", li); if (s) s.hidden = false;
          $(".fb", li).innerHTML = `${ok ? "Đúng rồi! " : `Đáp án: ${t.a}. `}${esc(t.vi ? `“${t.vi}”. ` : "")}${esc(t.why)}`; K.say(t.say); });
      },
    },
  };
};
