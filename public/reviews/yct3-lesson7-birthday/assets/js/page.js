/* YCT 3 Lesson 7: a birthday cake. The parts are candles, the open one is lit.
   Signature: the present table (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const CANDLE = '<svg class="flower" viewBox="0 0 30 64" aria-hidden="true"><path class="fl" d="M15 1c6 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z"/><path class="in" d="M15 9c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8z"/><path d="M15 22v7" stroke="#4a0a30" stroke-width="2"/><rect class="st" x="8" y="28" width="14" height="36" rx="3"/><path class="sw" d="M8 38l14-6v6L8 44zM8 52l14-6v6L8 58z"/></svg>';
  return {
    names: Y.names("Lật các thẻ từ, rồi thắp sáu cây nến trên bánh."), badge: CANDLE, walk: { zh: "六根蜡烛", vi: "Thắp nến cho mẹ" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="cake"><p class="cdl" aria-hidden="true">${CANDLE.repeat(5)}</p><div class="tier1"><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.hero)}</button></h1></div><div class="tier2"><p><b>YCT 3, Bài 7.</b> ${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div>`,
    nav: (p) => `${CANDLE}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign icing"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["chant", "game", "strokes", "practice"], 4: ["customs", "say", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: { ...Y.parts, customs: (L) => `<section class="field s-customs" data-part="customs"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">中国人过生日</span> Bốn tục lệ ngày sinh nhật</h3></div><ul class="cus">${L.culture.items.map((c) => `<li><img src="${c.image}" alt=""><div><h3><button type="button" data-say="${c.zh}">${rich(c.zh)}</button> ${esc(c.vi)}</h3><p>${rich(c.text)}</p></div></li>`).join("")}</ul><p class="lead">${rich(L.culture.note)}</p></div></section>` }, wire: Y.wire,
  };
};
