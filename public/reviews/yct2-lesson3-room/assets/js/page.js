/* YCT 2 Lesson 3: a messy bedroom. The landing is hide and seek beside the room; the parts are the drawers of a chest. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "收东西", vi: "Dọn phòng: sáu ngăn tủ" }, heads: { review: "Lật các thẻ từ, rồi cất sáu món đồ vào ngăn tủ." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("hide", $(".yw", root), U.lessons[0], false); },
    order: { 1: ["talk", "words", "grammar", "pair", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["maker", "hide", "strokes", "practice"], 4: ["song", "points", "story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
