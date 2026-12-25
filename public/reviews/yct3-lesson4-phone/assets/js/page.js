/* YCT 3 Lesson 4: a toy telephone in a playroom. The landing is the phone with six picture keys; the parts are the number keys of a phone. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "接电话", vi: "Sáu cuộc gọi đang chờ" }, heads: { review: "Lật các thẻ từ, rồi nối đủ sáu cuộc gọi." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-top"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div class="land-side"><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("call", $(".yw", root), U.lessons[0], false); },
    order: { 1: ["talk", "words", "grammar", "call", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["match", "hunt", "game", "strokes", "practice"], 4: ["song", "maker", "words", "cards", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
