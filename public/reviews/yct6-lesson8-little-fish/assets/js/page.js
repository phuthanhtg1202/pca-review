/* YCT 6 Lesson 8: a little aquarium shop. The landing is the scene of six small cases; the parts are fishbowls on a shelf, the goldfish swims in the open one. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六条金鱼", vi: "Đưa đủ sáu chú cá về bể" }, heads: { review: "Lật các thẻ từ, rồi đưa đủ sáu chú cá vàng về bể." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("case", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="bowl" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "order2", "strokes", "practice"], 3: ["match", "case", "ladder", "strokes", "practice"], 4: ["story", "match", "strokes", "practice"], 5: ["listen5", "test", "compose", "tricky", "strokes", "practice"] },
  }); };
