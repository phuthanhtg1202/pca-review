/* YCT 2 Lesson 9: the lunch box. The landing is the box itself, open on a yellow table; the parts are fruit stickers. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta, F = ["apple", "banana", "lime", "berry", "orange", "plum", "melon", "peach"]; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "摘水果", vi: "Hái sáu loại quả" }, heads: { review: "Lật các thẻ từ, rồi hái sáu loại quả." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("lunch", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="fr fr-${F[n++ % 8]}"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["game", "paint", "strokes", "practice"], 4: ["song", "story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
