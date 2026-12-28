/* YCT 6 Lesson 6: a street theatre at night. The landing is dark until the role is guessed; the parts are street lamps. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六盏电灯", vi: "Thắp sáng sáu ngọn đèn" }, heads: { review: "Lật các thẻ từ, rồi thắp sáng sáu ngọn đèn trên phố." },
    landing: () => `<i class="roofs" aria-hidden="true"></i><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("guess", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `${PcaYct.badge}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "guess", "words", "grammar", "game", "pair", "strokes", "practice"], 2: ["talk", "words", "grammar", "fill", "pair", "maker", "strokes", "practice"], 3: ["jobs", "halves", "maker", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["test", "pick", "chars", "tricky", "strokes", "practice"] },
  }); };
