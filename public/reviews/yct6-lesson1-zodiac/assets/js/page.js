/* YCT 6 Lesson 1: a courtyard on Spring Festival night. The landing is the ring of twelve zodiac lanterns; the parts are lanterns on a string. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个灯笼", vi: "Thắp sáu chiếc đèn lồng" }, heads: { review: "Lật các thẻ từ, rồi đi một vòng quanh sân để thắp sáu chiếc đèn lồng." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-k">YCT 6 · Bài 1</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("ring", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="lamp-b" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["pair", "link", "poly", "match", "cards", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["talk", "words", "grammar", "pair", "strokes", "practice"], 4: ["animals", "song", "match", "card", "chars", "strokes", "practice"], 5: ["test", "gaps", "compose", "tricky", "strokes", "practice"] },
  }); };
