/* YCT 6 Lesson 4: a Sunday clean-up. The landing is four pictures under soap foam; the parts are soap bubbles. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个泡泡", vi: "Dọn sạch sáu góc nhà" }, heads: { review: "Lật các thẻ từ, rồi dọn sạch sáu góc nhà." },
    landing: () => `<i class="suds" aria-hidden="true"></i><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("wipe", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<i class="bub-i" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "pair", "strokes", "practice"], 2: ["talk", "wipe", "words", "grammar", "pair", "strokes", "practice"], 3: ["either", "yixia", "bubbles", "maker", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["hear3", "test", "compose", "tricky", "strokes", "practice"] },
  }); };
