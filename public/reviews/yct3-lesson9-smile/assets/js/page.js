/* YCT 3 Lesson 9: one huge yellow face. The parts are round faces, pouting until opened.
   Signature: lost and found (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const FACE = '<svg class="flower" viewBox="0 0 64 64" aria-hidden="true"><circle class="st" cx="32" cy="32" r="28"/><g class="sad"><circle cx="22" cy="28" r="3.4"/><circle cx="42" cy="28" r="3.4"/><path d="M21 46q11-11 22 0"/></g><g class="glad"><path d="M16 28q6-8 12 0M36 28q6-8 12 0"/><path class="mouth" d="M17 36h30q-2 16-15 16T17 36z"/></g></svg>';
  return {
    names: Y.names("Lật các thẻ từ, rồi dỗ sáu mặt mếu cười lại."), badge: FACE, walk: { zh: "别哭，笑一笑", vi: "Dỗ sáu bạn mếu" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="giant"><svg class="bigface" viewBox="0 0 400 200" aria-hidden="true"><path class="eye" d="M96 128q34-46 68 0M236 128q34-46 68 0"/><circle cx="66" cy="164" r="20" fill="#ff9f7a"/><circle cx="334" cy="164" r="20" fill="#ff9f7a"/></svg><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><div class="grin"><p><b>YCT 3, Bài 9.</b> ${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div>`,
    nav: (p) => `${FACE}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign say-b"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["match", "game", "chant", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
