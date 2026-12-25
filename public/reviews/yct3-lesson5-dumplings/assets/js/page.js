/* YCT 3 Lesson 5: grandma's dumpling kitchen. The parts are bamboo steamers; the open one has its lid off.
   Signature: the food board (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const BASKET = '<svg class="flower" viewBox="0 0 64 56" aria-hidden="true"><path class="lid" d="M8 26c2-10 12-15 24-15s22 5 24 15z"/><circle class="knob" cx="32" cy="9" r="4"/><path class="jz" d="M10 28c1-9 13-9 14 0M25 27c1-10 15-10 16 0M41 28c1-9 13-9 14 0"/><rect class="st" x="5" y="26" width="54" height="24" rx="5"/><path class="wv" d="M6 34h52M6 42h52"/></svg>';
  return {
    names: Y.names("Lật các thẻ từ, rồi giúp Minh Minh mở sáu xửng há cảo."), badge: BASKET, walk: { zh: "六个饺子", vi: "Sáu xửng há cảo của bà" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="steamer"><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="btn btn-plain" href="present.html">Trình chiếu trên lớp</a></div><p class="tag">YCT 3<br>Bài 5</p></div>`,
    nav: (p) => `${BASKET}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign menu"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["say", "chant", "strokes", "practice"], 4: ["game", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
