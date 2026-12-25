/* YCT 3 Lesson 1: the first day of a new school year. The parts are pencils in a wooden box; the open one is pulled up.
   A right answer in the walk sharpens a pencil. Signature: the folded desk sign (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const PENCIL = '<svg class="flower" viewBox="0 0 24 60" aria-hidden="true"><path class="tip" d="M12 1 21 18H3z"/><path class="lead-tip" d="M12 1 14.6 6H9.4z"/><path class="st" d="M3 18h18v34H3z"/><path class="rub" d="M3 52h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/></svg>';
  return {
    names: Y.names("Lật các thẻ từ, rồi đi một vòng trường và gọt nhọn sáu cây bút chì."),
    badge: PENCIL, walk: { zh: "新学校", vi: "Một vòng trường, sáu cây bút chì" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="board"><p class="land-kick">YCT 3, Bài 1. Ngày đầu năm học</p><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><i class="tray" aria-hidden="true"></i></div>`,
    nav: (p) => `${PENCIL}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign slate"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["say", "fill", "look", "pair", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["talk", "game", "chant", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
