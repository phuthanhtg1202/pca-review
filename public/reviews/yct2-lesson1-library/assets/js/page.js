/* YCT 2 Lesson 1: a library at dusk. The landing is the row of six chairs; the parts are books on a shelf. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "会说话的书", vi: "Sáu cuốn sách biết nói" }, heads: { review: "Lật các thẻ từ, rồi xếp đủ sáu cuốn sách lên giá." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-top"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div class="land-side"><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("seats", $(".yw", root), U.lessons[0], false); },
    order: { 1: ["talk", "words", "grammar", "seats", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "game", "strokes", "practice"], 3: ["match", "grammar", "cards", "strokes", "practice"], 4: ["song", "story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
