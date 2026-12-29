/* YCT 6 Lesson 11: a swap market in the school yard. The landing is the swap blanket; the parts are price tags on one string. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "逛市场", vi: "Gom đủ sáu món đồ" }, heads: { review: "Lật các thẻ từ, rồi đi một vòng chợ gom sáu món đồ." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("swap", $(".yw", root), U.lessons[2], false); },
    nav: (p) => `<i class="hole" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "bingo", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "strokes", "practice"], 3: ["match", "swap", "brave", "strokes", "practice"], 4: ["story", "game", "strokes", "practice"], 5: ["test", "gaps", "chars", "tricky", "strokes", "practice"] },
  }); };
