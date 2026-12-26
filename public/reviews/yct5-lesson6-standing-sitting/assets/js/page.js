/* YCT 5 Lesson 6: a school photo album on photo day. The landing is the class photo where you find David; the parts are snapshots taped in a row. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六张照片", vi: "Chụp sáu tấm ảnh" }, heads: { review: "Lật các thẻ từ, rồi bấm máy chụp sáu tấm ảnh." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-tag" aria-hidden="true">YCT 5 · 6</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("photo", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="snapshot" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "photo", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "game", "strokes", "practice"], 3: ["match", "game", "dui", "boxes", "strokes", "practice"], 4: ["spot", "song", "strokes", "practice"], 5: ["test", "compose", "tricky", "strokes", "practice"] },
  }); };
