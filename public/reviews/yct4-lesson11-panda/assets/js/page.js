/* YCT 4 Lesson 11: the bamboo grove. The landing is a bamboo post with Pangpang's growth chart; the parts are bamboo joints. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "爬竹子", vi: "Leo sáu đốt tre" }, heads: { review: "Lật các thẻ từ, rồi leo sáu đốt tre." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("grow", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<b class="joint">${++n > 8 ? "" : n}</b><span class="leaf"><time lang="zh-CN">${p.time}</time>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "maker", "strokes", "practice"], 2: ["talk", "words", "grammar", "grow", "strokes", "practice"], 3: ["song", "game", "cards", "strokes", "practice"], 4: ["story", "maker", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
