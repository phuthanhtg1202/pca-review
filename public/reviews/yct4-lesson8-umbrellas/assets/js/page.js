/* YCT 4 Lesson 8: a rainy window. The landing is the window with the umbrella stand on the sill; the parts are drops. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "跳水坑", vi: "Nhảy qua sáu vũng nước" }, heads: { review: "Lật các thẻ từ, rồi nhảy qua sáu vũng nước." },
    landing: () => `<img class="bg" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="rain" aria-hidden="true"></div><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("umbrella", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "umbrella", "grammar", "maker", "strokes", "practice"], 2: ["talk", "words", "grammar", "game", "strokes", "practice"], 3: ["song", "match", "strokes", "practice"], 4: ["story", "maker", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
