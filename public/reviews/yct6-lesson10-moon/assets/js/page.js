/* YCT 6 Lesson 10: Mid-Autumn night. The landing is the sky map; the parts are eight phases of the moon, from a thin crescent to the full moon. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个灯笼", vi: "Thắp sáu chiếc đèn lồng" }, heads: { review: "Lật các thẻ từ, rồi thắp sáu chiếc đèn lồng quanh sân." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("sky", $(".yw", root), U.lessons[2], false); },
    nav: (p, _, i) => `<i class="phase p${i + 1}" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "craters", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["match", "festival", "sky", "strokes", "practice"], 4: ["song", "maker", "strokes", "practice"], 5: ["test", "chars", "tricky", "strokes", "practice"] },
  }); };
