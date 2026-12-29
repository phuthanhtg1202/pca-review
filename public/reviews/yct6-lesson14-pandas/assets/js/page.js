/* YCT 6 Lesson 14: a panda park as a visitor's map. The landing is the map with its directions; the parts are arrow signs on one post. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个路牌", vi: "Đi qua sáu biển chỉ đường" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu biển chỉ đường." },
    landing: () => `<div class="land-in"><div class="land-text"><div><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1></div><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("way", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<span class="sign"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span></span>`,
    order: { 1: ["talk", "words", "grammar", "way", "compass", "strokes", "practice"], 2: ["talk", "words", "grammar", "pandas", "match", "strokes", "practice"], 3: ["match", "jobs", "pair", "strokes", "practice"], 4: ["dice", "letter", "strokes", "practice"], 5: ["story", "maker", "listen", "gaps", "chars", "tricky", "strokes", "practice"] },
  }); };
