/* YCT 3 Lesson 12: a child's green diary. The parts are sticky index tabs, the open one is pulled out.
   Signature: folders, cabinet, two diary pages, notebook and award (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn, K } = h, M = U.meta, Y = window.YCT.page(h), live = {};
  const TAB = '<svg class="flower" viewBox="0 0 44 56" aria-hidden="true"><path class="st" d="M6 3h32v48L22 39 6 51z"/><path class="ck" d="M14 20l6 7 11-13"/></svg>';
  const more = (k, cls) => (L) => `<section class="field ${cls}" data-part="${k}"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">${L[k].zh}</span> ${esc(L[k].vi)}</h3></div><p class="lead">${rich(L[k].lead)}</p><div class="gm" data-more></div></div></section>`;
  const wire = (k) => (el, L) => { const box = el.querySelector("[data-more]"), G = live[k] = live[k] || window.PCA_MORE[k](K, L), draw = () => { box.innerHTML = G.html(); }; box.onclick = (e) => { const b = e.target.closest("[data-mk]"); if (!b) return; const [, v, a] = b.dataset.mk.split(":"); G.tap(v, a); if (!G.still) draw(); }; draw(); };
  const own = { cabinet: "on-pale", diff: "on-pale", book11: "on-pale", award: "" }, each = (f) => Object.fromEntries(Object.entries(own).map(([k, c]) => [k, f(k, c)]));
  return {
    names: Y.names("Lật lại nhật ký, dán đủ sáu nhãn rồi chơi với cả mười hai từ."), badge: TAB, walk: { zh: "我的日记", vi: "Lật lại nhật ký" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="diary"><i class="rings" aria-hidden="true"></i><p class="land-kick">YCT 3, Bài 12: ôn cả sách</p><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><p class="ruled">${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>`,
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign taped"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["say", "strokes", "practice"], 2: ["say", "game", "strokes", "practice"], 3: ["cabinet", "words", "strokes", "practice"], 4: ["diff", "pair", "strokes", "practice"], 5: ["book11", "award", "tricky", "practice"] },
    parts: { ...Y.parts, ...each(more) }, wire: { ...Y.wire, ...each(wire) },
  };
};
