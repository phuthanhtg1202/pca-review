/* YCT 2 Lesson 2: one day from sunrise to moonrise. The landing is the sky with the sun to drag; the parts run from morning to night. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六颗星星", vi: "Thắp sáng sáu vì sao" }, heads: { review: "Lật các thẻ từ, rồi đi hết một ngày để thắp sáu vì sao." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("sun", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["schedule", "grammar", "pair", "strokes", "practice"], 4: ["song", "words", "story", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
