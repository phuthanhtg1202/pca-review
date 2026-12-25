/* YCT 4 Lesson 9: a cabin wall at sunset. The landing is a row of portholes under the title; the parts are boarding passes. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "开窗", vi: "Đi dọc khoang máy bay" }, heads: { review: "Lật các thẻ từ, rồi mở sáu ô cửa sổ." },
    landing: () => `<div class="sky"><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="cabin"><p>${esc(M.line)}</p><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("trips", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "trips", "strokes", "practice"], 2: ["talk", "words", "grammar", "match", "game", "strokes", "practice"], 3: ["maker", "song", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
