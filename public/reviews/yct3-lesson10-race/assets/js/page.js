/* YCT 3 Lesson 10: a forest sports day. The landing is the race of four tigers; the parts are the numbered lanes of the running track. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "跑六圈", vi: "Chạy sáu vòng" }, heads: { review: "Lật các thẻ từ, rồi chạy sáu vòng để lấy huy chương." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("race", $(".yw", root), U.lessons[0], false); },
    nav: (p, cur, i) => `<b class="lane" aria-hidden="true">${i + 1}</b><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "race", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "strokes", "practice"], 3: ["match", "grammar", "game", "guess", "strokes", "practice"], 4: ["song", "story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
