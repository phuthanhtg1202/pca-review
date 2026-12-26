/* YCT 5 Lesson 10: a child's study corner by the window. The landing is the desk with the study sprout; the parts are a staircase, one step higher each time. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六级台阶", vi: "Leo sáu bậc thang" }, heads: { review: "Lật các thẻ từ, rồi leo sáu bậc thang." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("sprout", $(".yw", root), U.lessons[1], false); },
    nav: (p, now, i) => `<i class="stair" style="--s:${i}" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "board", "strokes", "practice"], 2: ["talk", "words", "grammar", "sprout", "strokes", "practice"], 3: ["match", "maker", "storm", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["test", "compose", "tricky", "strokes", "practice"] },
  }); };
