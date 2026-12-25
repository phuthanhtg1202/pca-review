/* YCT 2 Lesson 11: the airport. The landing is the departure hall with the big clock; the parts are boarding passes. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "过六个门", vi: "Qua sáu cửa sân bay" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu cửa sân bay." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("clock", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<b class="gate">${++n > 8 ? "" : n}</b><span class="pass"><time lang="zh-CN">${p.time}</time>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["game", "cards", "strokes", "practice"], 4: ["story", "sunday", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
