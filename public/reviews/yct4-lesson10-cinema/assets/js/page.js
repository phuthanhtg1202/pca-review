/* YCT 4 Lesson 10: a neon cinema at night. The landing is the screen with the film strip; the parts are frames of film. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "开灯", vi: "Bật sáu hàng đèn trong rạp" }, heads: { review: "Lật các thẻ từ, rồi bật sáu hàng đèn." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("film", $(".yw", root), U.lessons[2], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "maker", "strokes", "practice"], 2: ["talk", "words", "grammar", "match", "maker", "strokes", "practice"], 3: ["film", "game", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
