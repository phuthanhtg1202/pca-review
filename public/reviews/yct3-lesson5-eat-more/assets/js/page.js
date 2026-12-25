/* YCT 3 Lesson 5: grandma's kitchen and the dumpling train. The landing is the train and Tinh Tinh's tummy; the parts are carriages coupled in a row. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "饺子火车", vi: "Sáu toa tàu bánh chẻo" }, heads: { review: "Lật các thẻ từ, rồi đưa đủ sáu toa tàu vào bếp." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("train", $(".yw", root), U.lessons[1], false); },
    order: { 1: ["talk", "words", "grammar", "bingo", "strokes", "practice"], 2: ["talk", "words", "grammar", "train", "strokes", "practice"], 3: ["survey", "match", "game", "strokes", "practice"], 4: ["song", "words", "cards", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
