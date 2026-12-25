/* YCT 2 Lesson 10: the teddy bear's clinic. The landing is the bear on the bed; the parts are sticking plasters. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "小熊医院", vi: "Bệnh viện gấu bông" }, heads: { review: "Lật các thẻ từ, rồi đi thăm sáu bạn gấu." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("clinic", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["match", "cards", "strokes", "practice"], 4: ["story", "before", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
