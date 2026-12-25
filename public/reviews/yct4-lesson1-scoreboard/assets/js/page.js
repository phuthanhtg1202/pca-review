/* YCT 4 Lesson 1: the school stadium. The landing is the scoreboard above the stands; the parts are the lanes of the track. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "跑一圈", vi: "Chạy một vòng sân" }, heads: { review: "Lật các thẻ từ, rồi chạy một vòng sân." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("board", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<b class="lane">${++n}</b><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["warmpics", "pair", "find", "match", "strokes", "practice"], 2: ["talk", "words", "board", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "count", "price", "maker", "strokes", "practice"], 4: ["song", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
