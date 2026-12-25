/* YCT 4 Lesson 4: a medicine cabinet. The landing is the cabinet itself with the title on its paper sign; the parts are drawers. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "开抽屉", vi: "Mở sáu ngăn còn lại" }, heads: { review: "Lật các thẻ từ, rồi mở sáu ngăn tủ cuối cùng." },
    landing: () => `<div class="land-in"><div class="paper"><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("cabinet", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span><i></i>`,
    order: { 1: ["talk", "words", "cabinet", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "match", "cards", "cold", "maker", "strokes", "practice"], 3: ["song", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
