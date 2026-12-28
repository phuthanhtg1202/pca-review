/* YCT 6 Lesson 9: a folding town map. The landing is the unfolded map with the moving van; the parts are the panels between its folds, a red pin marks the open one. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个地方", vi: "Lái xe qua sáu điểm" }, heads: { review: "Lật các thẻ từ, rồi lái xe chuyển nhà qua đủ sáu điểm." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("move", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "move", "game", "strokes", "practice"], 2: ["talk", "match", "words", "grammar", "game", "strokes", "practice"], 3: ["find", "masks", "strokes", "practice"], 4: ["chars", "song", "strokes", "practice"], 5: ["hear3", "test", "compose", "tricky", "strokes", "practice"] },
  }); };
