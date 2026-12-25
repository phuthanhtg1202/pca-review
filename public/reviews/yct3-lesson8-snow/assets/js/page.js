/* YCT 3 Lesson 8: a snow globe. The parts are snowflakes, the open one is red like the snowman's hat.
   Signature: the snowman (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const ARM = '<path d="M32 32V6M32 14l-7-6M32 14l7-6M32 22l-6-5M32 22l6-5"/>', FLAKE = `<svg class="flower" viewBox="0 0 64 64" aria-hidden="true"><g class="st">${[0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a} 32 32)">${ARM}</g>`).join("")}</g></svg>`;
  return {
    names: Y.names("Lật các thẻ từ, rồi bắt sáu bông tuyết."), badge: FLAKE, walk: { zh: "下雪天", vi: "Một ngày tuyết rơi" },
    landing: () => `<div class="globe"><img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></div><div class="flakes" aria-hidden="true">${FLAKE.repeat(9)}</div>
      <div class="base"><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><div><p class="land-kick">YCT 3, Bài 8</p><p>${esc(M.line)}</p><div class="row"><a class="btn btn-hat" href="#lesson-1">${esc(M.startLabel)}</a><a class="btn btn-plain" href="present.html">Trình chiếu trên lớp</a></div></div></div>`,
    nav: (p) => `${FLAKE}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign frost"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><i class="hill" aria-hidden="true"></i></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["say", "game", "chant", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
