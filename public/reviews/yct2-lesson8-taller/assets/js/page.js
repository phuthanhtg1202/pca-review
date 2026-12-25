/* YCT 2 Lesson 8: the wall where the family marks how tall everybody is. The landing is the wall with the family to put in order; the parts are a staircase. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "上楼梯", vi: "Leo sáu bậc thang" }, heads: { review: "Lật các thẻ từ, rồi leo sáu bậc thang." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("family", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<b class="up" style="--n:${n++}"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span></b>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "cakes", "strokes", "practice"], 3: ["cards", "mate", "strokes", "practice"], 4: ["story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
