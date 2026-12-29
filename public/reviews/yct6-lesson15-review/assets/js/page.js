/* YCT 6 Lesson 15: a graduation yearbook. The landing is the open book: the title page on the left, the sixteen characters and three pens on the right; the parts are ribbon bookmarks. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六张照片", vi: "Sáu tấm ảnh cuối" }, heads: { review: "Lật các thẻ từ, rồi dán sáu tấm ảnh cuối vào kỷ yếu." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("pens", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<span class="ribbon"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span></span>`,
    order: { 1: ["pens", "words", "tricky", "strokes", "practice"], 2: ["match", "grammar", "strokes", "practice"], 3: ["cards", "grammar", "strokes", "practice"], 4: ["match", "lookback", "strokes", "practice", "award"] },
  }); };
