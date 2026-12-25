/* YCT 3 Lesson 3: the paint room. The parts are blobs of paint, each its own colour; the open one grows with a white ring.
   Signature: the cake case (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const BLOB = '<svg class="flower" viewBox="0 0 60 56" aria-hidden="true"><path class="st" d="M29 3c9-3 15 4 20 8 6 5 9 12 6 19-2 6 1 10-5 15-6 6-14 3-20 6-7 3-15 2-20-4-5-5-2-11-5-17-3-7 1-14 7-17 6-4 9-7 17-10z"/><circle class="st" cx="55" cy="8" r="3.4"/><path class="sh" d="M17 17c4-5 9-6 13-6"/></svg>';
  return {
    names: Y.names("Lật các thẻ từ, rồi đi một vòng xưởng vẽ, gom đủ sáu đốm màu."), badge: BLOB, walk: { zh: "六个颜色", vi: "Đi tìm sáu đốm màu" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="easel"><div class="canvas"><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><i class="brush b1" aria-hidden="true"></i><i class="brush b2" aria-hidden="true"></i><p class="land-kick">YCT 3, Bài 3</p><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">${esc(M.startLabel)}</a><a class="btn btn-plain" href="present.html">Trình chiếu trên lớp</a></div></div></div>`,
    nav: (p, on, i) => `<span class="blob c${i % 8}">${BLOB}</span><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign stroke"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["match", "say", "game", "practice"], 4: ["story", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
