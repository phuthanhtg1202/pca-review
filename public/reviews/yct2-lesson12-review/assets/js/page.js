/* YCT 2 Lesson 12: the fair at the end of the book. The landing is the bingo board under party flags; the parts are the flags. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "六个摊位", vi: "Sáu gian hàng cuối" }, heads: { review: "Lật các thẻ từ, rồi đi sáu gian hàng cuối." },
    landing: () => `<div class="flags" aria-hidden="true">${"<i></i>".repeat(14)}</div><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("bingo", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<span class="flag" style="--f:${n++ % 4}"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span></span>`,
    order: { 1: ["bingo", "words", "cards", "strokes", "practice"], 2: ["match", "grammar", "strokes", "practice"], 3: ["cards", "lookback", "strokes", "practice"], 4: ["talk", "words", "wrong", "tricky", "strokes", "practice", "award"] },
  }); };
