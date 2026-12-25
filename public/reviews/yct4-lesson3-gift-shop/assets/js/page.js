/* YCT 4 Lesson 3: a little gift shop on a street corner. The landing is the shop clock beside the striped awning; the parts are hanging door signs. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "去商店", vi: "Sáu cửa hàng trên phố" }, heads: { review: "Lật các thẻ từ, rồi đi một vòng mở cửa sáu cửa hàng." },
    landing: () => `<div class="awning" aria-hidden="true"></div><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("clock", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "clock", "pair", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["opposite", "sayshop", "strokes", "practice"], 4: ["story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
