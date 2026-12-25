/* YCT 3 Lesson 11: a candy shop on dress-up night. The parts are wrapped sweets, the open one shines.
   Signature: the flower relay (assets/js/game.js); also a Monkey King mask to colour (same file). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const CANDY = '<svg class="flower" viewBox="0 0 84 48" aria-hidden="true"><path class="wr" d="M22 24L4 8l3 16-3 16zM62 24L80 8l-3 16 3 16z"/><circle class="st" cx="42" cy="24" r="21"/><path class="sw" d="M42 3a21 21 0 0 1 18 10c-8-3-14 1-18 11 2-10-2-17-10-19 3-1 6-2 10-2zM42 45a21 21 0 0 1-18-10c8 3 14-1 18-11-2 10 2 17 10 19-3 1-6 2-10 2z"/></svg>';
  let mask = null;
  return {
    names: Y.names("Lật các thẻ từ, rồi lần theo túi kẹo qua sáu chặng."), badge: CANDY, walk: { zh: "糖在哪儿？", vi: "Lần theo túi kẹo" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="sweet"><i class="tw" aria-hidden="true"></i><div class="sw-in"><p class="land-kick">YCT 3, Bài 11</p><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><i class="tw" aria-hidden="true"></i></div>`,
    nav: (p) => `${CANDY}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign ticket"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["say", "game", "mask", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: { ...Y.parts, mask: (L) => `<section class="field" data-part="mask"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">${L.mask.zh}</span> ${esc(L.mask.vi)}</h3></div><div class="gm" id="mask"></div></div></section>` },
    wire: { ...Y.wire, mask: (el, L) => { const box = el.querySelector("#mask"), draw = () => { box.innerHTML = mask.html(); }; mask = mask || window.PCA_MASK({ rich, esc }, L.mask); box.onclick = (e) => { const b = e.target.closest("[data-mk]"); if (b) { mask.tap(...b.dataset.mk.split(":")); draw(); } }; draw(); } },
  };
};
