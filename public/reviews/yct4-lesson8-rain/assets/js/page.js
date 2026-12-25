/* YCT 4 Lesson 8: the doorway of a house just before the rain. The landing is the umbrella stand; the parts are a row of rain clouds. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个水坑", vi: "Nhảy qua sáu vũng nước" }, heads: { review: "Lật các thẻ từ, rồi nhảy qua sáu vũng nước." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("umbrellas", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="cloud" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "speed", "strokes", "practice"], 3: ["match", "maker", "strokes", "practice"], 4: ["song", "story", "strokes", "practice"], 5: ["test", "gaps", "tricky", "strokes", "practice"] },
  }); };
