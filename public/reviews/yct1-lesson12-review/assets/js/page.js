/* YCT 1 Lesson 12 (review): a treasure island in a turquoise sea. On the landing the child taps a shell card (it says its word),
   then taps one of the four treasure chests of the book's task 1; the right chest keeps the card. Every part is an island. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, store, btn, $, $$ }) => {
  const M = U.meta, C = U.chests;
  const ALL = U.lessons.flatMap((l) => l.words.filter((w) => w.chest !== undefined));
  const CHEST = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="w" d="M7 20c0-7 7-11 17-11s17 4 17 11z"/><rect class="b" x="7" y="20" width="34" height="20" rx="3"/><rect class="t" x="21" y="18" width="6" height="9" rx="2"/></svg>';
  const lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  /* one sorting board: shells to tap, then chests; `id` keeps the landing's progress apart from each part's */
  const board = (items, chests, done, pick, id) => `<div class="sb" data-sort="${id}">
      <ul class="shells" aria-label="Thẻ hình">${items.map((w, i) => (done.includes(i) ? "" : `<li><button type="button" class="shell" data-shell="${i}" aria-pressed="${pick === i}"><img src="${w.image}" alt=""><span>${zh(w.zh)}<em>${esc(w.vi)}</em></span></button></li>`)).join("") || `<li class="sb-all"><p>Cất hết vào rương rồi! Giỏi quá!</p><button type="button" class="${btn.m}" data-sort-again>Xếp lại</button></li>`}</ul>
      <ol class="chests" aria-label="Rương báu">${chests.map((k) => `<li><button type="button" class="chest c${k}" data-chest="${k}">${CHEST}<b>${esc(C[k].vi)}</b><small>${esc(C[k].en)}</small><span class="in">${items.map((w, i) => (done.includes(i) && w.chest === k ? `<img src="${w.image}" alt="${esc(w.vi)}" title="${esc(w.zh)}">` : "")).join("")}</span></button></li>`).join("")}</ol>
      <p class="sb-say" aria-live="polite">${pick >= 0 ? `${zh(items[pick].zh)} ${vi(items[pick].vi)} Cất vào rương nào?` : `Đã cất ${done.length}/${items.length}. Chạm một thẻ hình.`}</p></div>`;
  /* wires a board in `host`; `keep` saves the progress (landing only) */
  const sorter = (host, items, chests, id, keep) => {
    let done = keep ? store.get(id, []) : [], pick = -1, note = "";
    const draw = () => { host.innerHTML = board(items, chests, done, pick, id); if (note) $(".sb-say", host).innerHTML = note; note = ""; };
    host.addEventListener("click", (e) => {
      const s = e.target.closest("[data-shell]"), c = e.target.closest("[data-chest]");
      if (e.target.closest("[data-sort-again]")) { done = []; pick = -1; if (keep) store.set(id, done); draw(); return; }
      if (s) { pick = +s.dataset.shell; K.say(items[pick].zh); draw(); return; }
      if (!c) return; const k = +c.dataset.chest;
      if (pick < 0) { note = "Chạm một thẻ hình trước, rồi chọn rương."; draw(); return; }
      if (items[pick].chest === k) { done = [...done, pick]; K.say(items[pick].zh); pick = -1; if (keep) store.set(id, done); }
      else note = `${zh(items[pick].zh)} không ở rương ${esc(C[k].vi)}. Thử rương khác nhé!`;
      draw(); const f = $("[data-shell], [data-sort-again]", host); if (f && !note) f.focus({ preventScroll: true });
    });
    draw();
  };
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật lại từ, rồi chèo thuyền qua sáu hòn đảo."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: CHEST, walk: { zh: "复习", vi: "Thuyền đi đảo nào?" }, guide: "assets/img/guide.webp",
    landing: () => `<div class="tt-in">
      <div class="tt-text"><figure class="tt-hero"><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></figure><h1>${rich(M.title)} <small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="tt-beach"><h2>Kho báu trên bãi biển: chạm một thẻ hình, rồi chạm đúng rương báu.</h2><div class="tt-board"></div></div></div>`,
    start(root) { sorter($(".tt-board", root), ALL, [0, 1, 2, 3], "chest-all", true); },
    nav: (p, cur, i) => `<span class="isle i${i % 3}">${lesson(p) ? `<img src="${lesson(p).image}" alt="">` : ""}<b lang="zh-CN">${p.zh}</b></span><span class="nm"><time lang="zh-CN">${p.time}</time> ${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="wrap"><figure class="hs"><img src="${img}" alt=""></figure><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "sort", "grammar", "strokes", "practice"], 2: ["talk", "words", "sort", "grammar", "strokes", "practice"], 3: ["ask", "grammar", "pair", "strokes", "practice"], 4: ["talk", "words", "notrue", "grammar", "strokes", "practice"] },
    parts: {
      /* the book's task 1: this part's pictures into this part's two chests */
      sort: (x) => `<section class="field on-pale sort" data-part="sort"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">分一分</span> Gọi tên và cất vào rương</h3></div>
        <p class="lead">${esc(x.book)}. Chạm một thẻ hình và đọc to tên của nó, rồi chạm đúng rương báu.</p><div class="sb-host"></div></div></section>`,
      /* the book's task 2: six pictures, each with its word; a tap shows the question, a second the answer */
      ask: (x) => `<section class="field on-pale ask" data-part="ask"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">问一问</span> Hỏi bằng từ dưới hình</h3></div>
        <p class="lead">${esc(x.book)}. Đọc từ dưới hình, nghĩ một câu hỏi với từ đó, rồi chạm để xem câu hỏi và câu trả lời.</p>
        <ul class="cards">${x.words.map((w, i) => `<li data-i="${i}" data-open="0"><img src="${w.image}" alt=""><p class="ak-w">${zh(w.zh)} ${vi(w.vi)}</p>
          <button type="button" class="ak-q" data-ask="${i}">Xem câu hỏi</button><div class="ak-qa"></div></li>`).join("")}</ul></div></section>`,
      /* the book's task 3: which picture is not true? */
      notrue: (x) => `<section class="field notrue" data-part="notrue"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">读一读</span> Hình nào không đúng với bài đọc?</h3></div>
        <p class="lead">${esc(x.book)}. Đọc lại bài, rồi chạm hình không đúng.</p>
        <ol class="nt">${x.notrue.pics.map((p, i) => `<li><button type="button" data-nt="${i}"><img src="${p.image}" alt="${esc(p.vi)}"><b>${i + 1}</b></button><p class="nt-v" aria-live="polite"></p></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      sort(sec, x) { sorter($(".sb-host", sec), x.words, x.sort, `chest-${x.id}`, false); },
      ask(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-ask]"); if (!b) return; const li = b.closest("li"), w = x.words[+b.dataset.ask], n = +li.dataset.open + 1, [q, a] = w.ex;
          li.dataset.open = Math.min(n, 2); $(".ak-qa", li).innerHTML = `<p><button type="button" class="ch-zh" data-say="${esc(q[0])}">${zh(q[0])}</button>${vi(q[1])}</p>${n > 1 ? `<p class="ak-a"><button type="button" class="ch-zh" data-say="${esc(a[0])}">${zh(a[0])}</button>${vi(a[1])}</p>` : ""}`;
          b.textContent = n > 1 ? "Nghe lại" : "Xem câu trả lời"; K.say(n > 1 ? [[q[0]], [a[0]]] : q[0]);
        });
      },
      notrue(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-nt]"); if (!b) return; const i = +b.dataset.nt, p = x.notrue.pics[i], ok = i === x.notrue.a, li = b.closest("li");
          b.classList.toggle("is-right", ok); b.classList.toggle("is-wrong", !ok);
          $(".nt-v", li).innerHTML = ok ? `Đúng rồi! ${rich(p.why)}` : `${rich(p.why)} Thử hình khác nhé!`;
        });
      },
    },
  };
};
