/* YCT 3 Lesson 7: a surprise birthday party for mum. The landing is the table of six presents; the parts hang as party flags. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个礼物", vi: "Sáu hộp quà" }, heads: { review: "Lật các thẻ từ, rồi mở đủ sáu hộp quà." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="bunting" aria-hidden="true">${"<i></i>".repeat(14)}</div><div class="land-top"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div class="land-side"><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("gifts", $(".yw", root), U.lessons[0], false); },
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "gifts", "maker", "game", "strokes", "practice"], 3: ["words", "match", "maker", "strokes", "practice"], 4: ["song", "cards", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
