/* YCT 3 Lesson 12: the picnic diary at the end of the book. The landing is a ring-bound diary page with the four folders of book page 58; the parts are the coloured tabs down its side. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "六页日记", vi: "Sáu trang nhật ký cuối" }, heads: { review: "Lật các thẻ từ, rồi đi sáu trang nhật ký cuối." },
    landing: () => `<div class="rings" aria-hidden="true">${"<i></i>".repeat(9)}</div><div class="land-in"><div class="land-text"><p class="diary-date"><span lang="zh-CN">日记</span> · Trang cuối năm</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("sort", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<span class="tab" style="--t:${n++ % 4}"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span></span>`,
    order: { 1: ["sort", "words", "cards", "strokes", "practice"], 2: ["drawers", "game", "grammar", "match", "strokes", "practice"], 3: ["talk", "words", "diff", "tricky", "strokes", "practice"], 4: ["lookback", "practice", "award"] },
  }); };
