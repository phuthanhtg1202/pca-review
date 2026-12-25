/* YCT 4 Lesson 10: a little cinema on a busy evening. The landing is the big screen with the film reel; the parts are cinema tickets. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "六排座位", vi: "Sáu hàng ghế trong rạp" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu hàng ghế trong rạp." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("why", $(".yw", root), U.lessons[2], false); },
    nav: (p) => `<b class="seat">${++n > 8 ? "" : `${n}排`}</b><span class="tk"><time lang="zh-CN">${p.time}</time>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "screens", "cards", "strokes", "practice"], 3: ["match", "why", "game", "strokes", "practice"], 4: ["story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
