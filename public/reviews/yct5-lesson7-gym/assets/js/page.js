/* YCT 5 Lesson 7: a school sports hall. The landing is the ball rack at the door; the parts are the panels of a scoreboard. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "跑六圈", vi: "Chạy sáu vòng sân" }, heads: { review: "Lật các thẻ từ, rồi chạy sáu vòng sân." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-score" aria-hidden="true"><span>YCT 5</span><b>07</b></p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("rack", $(".yw", root), U.lessons[0], false); },
    nav: (p, on, i) => `<i class="panel" aria-hidden="true">${String(i + 1).padStart(2, "0")}</i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "cards", "strokes", "practice"], 2: ["talk", "words", "grammar", "sweat", "maker", "strokes", "practice"], 3: ["match", "maker", "strokes", "practice"], 4: ["match", "song", "game", "strokes", "practice"], 5: ["hearing", "test", "compose", "tricky", "strokes", "practice"] },
  }); };
