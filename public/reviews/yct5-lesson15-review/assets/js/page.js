/* YCT 5 Lesson 15: a school funfair at the end of the book. The landing is a striped tent canopy over the four tents of page 115; the parts are ticket stubs with a torn edge. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个小摊", vi: "Sáu quầy cuối" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu quầy cuối của hội chợ." },
    landing: () => `<div class="canopy" aria-hidden="true"></div><div class="land-in"><div class="land-text"><p class="land-tag"><span lang="zh-CN">游园会</span> · Hội chợ cuối năm</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("tents", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<span class="stub"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span></span>`,
    order: { 1: ["words", "tents", "tricky", "strokes", "practice"], 2: ["basket", "grammar", "strokes", "practice"], 3: ["cards", "grammar", "strokes", "practice"], 4: ["match", "circle", "lookback", "strokes", "practice", "award"] },
  }); };
