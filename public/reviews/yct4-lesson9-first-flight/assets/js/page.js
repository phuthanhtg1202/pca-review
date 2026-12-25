/* YCT 4 Lesson 9: the first plane trip. The landing is the sky with the plane to fly; the parts are round airplane windows. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "飞过六朵云", vi: "Bay qua sáu đám mây" }, heads: { review: "Lật các thẻ từ, rồi bay qua sáu đám mây." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("flight", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="win" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "flight", "strokes", "practice"], 3: ["match", "maker", "game", "strokes", "practice"], 4: ["song", "story", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
