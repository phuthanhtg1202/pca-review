/* YCT 4 Lesson 11: a white panda nursery. The landing is the growing panda with a slider; the parts are panda heads. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "找熊猫", vi: "Tìm sáu chú gấu trúc" }, heads: { review: "Lật các thẻ từ, rồi tìm sáu chú gấu trúc." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("grow", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "maker", "game", "strokes", "practice"], 2: ["talk", "grow", "words", "grammar", "cards", "strokes", "practice"], 3: ["song", "zhang", "strokes", "practice"], 4: ["story", "dress", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
