/* YCT 4 Lesson 12: an old computer. The landing is the desktop with two windows; the parts sit on the task bar. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "关窗口", vi: "Đóng sáu cửa sổ" }, heads: { review: "Lật các thẻ từ, rồi đóng sáu cửa sổ." },
    landing: () => `<div class="land-in"><div class="land-text win"><p class="ff-b"><span>YCT 4, Bài 12</span><i aria-hidden="true"></i></p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("folders", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["folders", "words", "strokes", "practice"], 2: ["clap", "game", "grammar", "strokes", "practice"], 3: ["lamps", "tricky", "strokes", "practice"], 4: ["cards", "lookback", "strokes", "practice", "award"] },
  }); };
