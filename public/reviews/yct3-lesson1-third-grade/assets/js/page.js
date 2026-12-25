/* YCT 3 Lesson 1: the first morning of the school year. The landing is a school with six grade doors; the parts are classroom doors in a corridor. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "开门", vi: "Mở sáu cửa lớp" }, heads: { review: "Lật các thẻ từ, rồi đi một vòng để mở đủ sáu cửa lớp." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-top"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div class="land-side"><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("doors", $(".yw", root), U.lessons[3], false); },
    order: { 1: ["maker", "hear", "match", "arrange", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "maker", "game", "strokes", "practice"], 4: ["song", "doors", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
