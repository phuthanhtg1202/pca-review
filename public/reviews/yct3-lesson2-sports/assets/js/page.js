/* YCT 3 Lesson 2: a school sports day. The parts are medals on ribbons, the open one gold; a right answer in the walk wins a medal.
   Signature: kick or hit (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const MEDAL = '<svg class="flower" viewBox="0 0 40 60" aria-hidden="true"><path class="rib" d="M8 0h10l6 26-8 4zM32 0H22l-6 26 8 4z"/><circle class="st" cx="20" cy="42" r="16"/><circle class="in" cx="20" cy="42" r="10.5"/></svg>';
  return {
    names: Y.names("Lật các thẻ từ, rồi đi một vòng sân vận động để lấy sáu tấm huy chương."), badge: MEDAL, walk: { zh: "运动会", vi: "Ngày hội thể thao, sáu tấm huy chương" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="score"><p class="sc-l"><b>YCT 3</b><span>Bài 2</span></p><div class="sc-m"><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><i class="lanes" aria-hidden="true"></i>`,
    nav: (p) => `${MEDAL}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign bib"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["match", "game", "chant", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
