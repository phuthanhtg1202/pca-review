/* YCT 5 Lesson 14: a child's travel passport for a trip to China. The landing is four postcards on rice paper; the parts are passport stamps. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个印章", vi: "Đóng đủ sáu con dấu" }, heads: { review: "Lật các thẻ từ, rồi đóng đủ sáu con dấu vào hộ chiếu." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-pass" aria-hidden="true"><span>14</span></p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("map", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="pass-stamp" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "map", "game", "strokes", "practice"], 3: ["words", "grammar", "timetable", "cards", "strokes", "practice"], 4: ["trip3", "survey", "strokes", "practice"], 5: ["hear3", "test", "compose", "tricky", "strokes", "practice"] },
  }); };
