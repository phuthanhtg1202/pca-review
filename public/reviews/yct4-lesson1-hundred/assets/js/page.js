/* YCT 4 Lesson 1: the school's student counter. The landing is the counter on the school noticeboard; the parts are price tags on a string. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个价签", vi: "Nhận sáu thẻ giá" }, heads: { review: "Lật các thẻ từ, rồi đi một vòng nhận đủ sáu thẻ giá." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-k">YCT 4 · Bài 1</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("counter", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="hole" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["pics", "search", "match", "pair", "practice"], 2: ["talk", "words", "grammar", "counter", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["count", "maker", "game", "song", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
