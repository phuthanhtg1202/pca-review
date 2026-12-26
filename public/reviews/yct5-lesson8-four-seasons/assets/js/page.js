/* YCT 5 Lesson 8: a year in Beijing on warm rice paper. The landing is the year dial of the four seasons; the parts are paper kites on one string. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "一年四季", vi: "Đi một vòng năm" }, heads: { review: "Lật các thẻ từ, rồi đi một vòng qua bốn mùa." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-year" aria-hidden="true"><span>春</span><span>夏</span><span>秋</span><span>冬</span></p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("seasons", $(".yw", root), U.lessons[1], false); },
    nav: (p, on, i) => `<i class="kite k${i % 5}" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "sky", "cards", "strokes", "practice"], 2: ["talk", "words", "grammar", "seasons", "maker", "strokes", "practice"], 3: ["words", "grammar", "yigong", "sort", "game", "strokes", "practice"], 4: ["branch", "story", "strokes", "practice"], 5: ["test", "match", "compose", "tricky", "strokes", "practice"] },
  }); };
