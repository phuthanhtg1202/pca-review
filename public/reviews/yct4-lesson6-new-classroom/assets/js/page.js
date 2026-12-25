/* YCT 4 Lesson 6: the new school from the lookout window. The landing is the school map; the parts are signposts. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "校园地图", vi: "Cắm cờ khắp trường" }, heads: { review: "Lật các thẻ từ, rồi đi một vòng trường mới để cắm đủ sáu lá cờ." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("campus", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "pair", "strokes", "practice"], 2: ["talk", "words", "grammar", "campus", "game", "hunt", "strokes", "practice"], 3: ["match", "sun", "practice"], 4: ["story", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
