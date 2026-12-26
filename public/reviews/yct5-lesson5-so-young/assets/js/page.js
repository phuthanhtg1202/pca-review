/* YCT 5 Lesson 5: a family photo album. The landing is the wall with two frames; the parts are photos pegged on a string. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六张照片", vi: "Dán sáu tấm ảnh" }, heads: { review: "Lật các thẻ từ, rồi dán sáu tấm ảnh vào album." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("album", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="peg" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "album", "game", "strokes", "practice"], 3: ["match", "maker", "strokes", "practice"], 4: ["song", "words", "tree", "game", "strokes", "practice"], 5: ["hear3", "gaps", "compose", "tricky", "strokes", "practice"] },
  }); };
