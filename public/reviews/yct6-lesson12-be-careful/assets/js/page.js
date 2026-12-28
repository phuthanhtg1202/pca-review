/* YCT 6 Lesson 12: the road to school. The landing is a road with six signs and a green direction board; the parts are yellow warning diamonds. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "上学路上", vi: "Qua đủ sáu tấm biển" }, heads: { review: "Lật các thẻ từ, rồi đi hết con đường đến trường." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("rules", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="dia" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "rules", "words", "grammar", "strokes", "practice"], 3: ["grammar", "ba", "match", "strokes", "practice"], 4: ["decide", "places", "story", "strokes", "practice"], 5: ["truth", "test", "compose", "tricky", "strokes", "practice"] },
  }); };
