/* YCT 3 Lesson 11: pumpkin night. The landing is the candy bag passed from hand to hand; the parts are wrapped candies. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta, C = ["pink", "orange", "mint", "plum", "lemon", "berry", "pink", "orange"]; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "要糖", vi: "Đi xin kẹo" }, heads: { review: "Lật các thẻ từ, rồi đi xin kẹo sáu nhà." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("pass", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="cd cd-${C[n++ % 8]}"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pass", "strokes", "practice"], 3: ["game", "relay", "mask", "strokes", "practice"], 4: ["story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
