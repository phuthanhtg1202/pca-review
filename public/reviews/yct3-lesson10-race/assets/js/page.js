/* YCT 3 Lesson 10: a stadium race. The parts are eight lanes with giant numbers.
   Signature: the race (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const PAW = '<svg class="flower" viewBox="0 0 60 56" aria-hidden="true"><path class="st" d="M30 26c9 0 17 9 17 17 0 7-6 9-10 8-4-1-10-1-14 0-4 1-10-1-10-8 0-8 8-17 17-17z"/><ellipse class="st" cx="10" cy="24" rx="6" ry="8"/><ellipse class="st" cx="23" cy="11" rx="6.4" ry="9"/><ellipse class="st" cx="38" cy="11" rx="6.4" ry="9"/><ellipse class="st" cx="50" cy="24" rx="6" ry="8"/></svg>';
  return {
    names: Y.names("Lật các thẻ từ, rồi cùng hổ chạy đủ sáu chặng."), badge: PAW, walk: { zh: "跑，跑，跑！", vi: "Sáu chặng tới đích" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="track"><b class="no" aria-hidden="true">10</b><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1><div class="lane2"><p><b>YCT 3, Bài 10.</b> ${esc(M.line)}</p></div><div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><i class="finish" aria-hidden="true"></i></div>`,
    nav: (p, on, i) => `<b class="ln-no">${i + 1}</b><span class="ln-t"><time lang="zh-CN">${p.time}</time>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign banner"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["match", "game", "chant", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
