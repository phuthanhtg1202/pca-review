/* YCT 4 Lesson 7: a bus route through a small town. The landing is the route itself; the parts are bus stop signs along the road. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个车站", vi: "Chạy qua sáu bến xe" }, heads: { review: "Lật các thẻ từ, rồi lái xe buýt qua sáu bến." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-sign" aria-hidden="true">7</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("route", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="stop-sign" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "maker", "strokes", "practice"], 2: ["talk", "words", "grammar", "route", "strokes", "practice"], 3: ["match", "words", "cards", "strokes", "practice"], 4: ["song", "pattern", "game", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
