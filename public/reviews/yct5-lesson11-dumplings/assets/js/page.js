/* YCT 5 Lesson 11: a small dumpling restaurant. The landing is the menu board at table no. 2; the parts are dumplings on a bamboo steamer. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个饺子", vi: "Mang sáu chiếc sủi cảo ra bàn" }, heads: { review: "Lật các thẻ từ, rồi mang sáu chiếc sủi cảo ra bàn số 2." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-lamp" aria-hidden="true"><i></i><i></i></p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("menu", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="bun" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "strokes", "practice"], 3: ["grammar", "match", "compare", "strokes", "practice"], 4: ["song", "steps", "strokes", "practice"], 5: ["hear3", "test", "chars", "tricky", "strokes", "practice"] },
  }); };
