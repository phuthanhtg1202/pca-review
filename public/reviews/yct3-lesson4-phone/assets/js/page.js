/* YCT 3 Lesson 4: a phone. The parts are its keys 1 to 8, the open key is green like the call button.
   Signature: the call (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const KEY = '<svg class="flower" viewBox="0 0 44 44" aria-hidden="true"><rect class="st" x="3" y="3" width="38" height="38" rx="13"/><path class="ph" d="M14 12l5-1 3 6-3 3c1 3 3 5 6 6l3-3 6 3-1 5c-1 2-3 2-5 2-8-1-14-7-16-15-1-2 0-5 2-6z"/></svg>';
  return {
    names: Y.names("Lật các thẻ từ, rồi gọi sáu cuộc điện thoại cho sáng hết các phím."), badge: KEY, walk: { zh: "六个电话", vi: "Sáu cuộc gọi" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="phone"><p class="ph-bar"><span>YCT 3</span><i aria-hidden="true"></i><span>Bài 4</span></p><div class="ph-face"><i></i><i></i><img src="assets/img/face-nurse.webp" alt=""></div><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><p>${esc(M.line)}</p><div class="ph-act"><a class="${btn.a}" href="#lesson-1">${KEY}${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>`,
    nav: (p, on, i) => `<b class="key">${i + 1}</b><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign note"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["match", "game", "chant", "strokes", "practice"], 4: ["say", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
