/* YCT 2 Lesson 7: a phone call between two cities. The landing is two thermometers side by side; the parts are a forecast strip. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  const SKY = ["sun", "ice", "cloud", "wind", "rain", "sun", "cloud", "ice"]; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "六个地方", vi: "Làm nắng sáu thành phố" }, heads: { review: "Lật các thẻ từ, rồi bay qua sáu thành phố." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("temps", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="sky-${SKY[n++ % 8]}"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "strokes", "practice"], 3: ["cards", "three", "strokes", "practice"], 4: ["song", "story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
