/* YCT 5 Lesson 9: a new ice-cream counter in a supermarket. The landing is the buy-one-get-one counter; the parts are a row of ice-cream cones. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个柜台", vi: "Đi qua sáu quầy hàng" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu quầy trong siêu thị." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p class="land-tag">促销 · Mua một tặng một</p><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("cone", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="scoop" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "gifts", "strokes", "practice"], 2: ["talk", "words", "grammar", "cone", "maker", "strokes", "practice"], 3: ["words", "point", "match", "fav", "strokes", "practice"], 4: ["song", "party", "strokes", "practice"], 5: ["ears", "test", "pen", "tricky", "strokes", "practice"] },
  }); };
