/* YCT 4 Lesson 12: an old wooden cabinet with many drawers. The landing is the cabinet top with the four folders of page 58; the parts are drawer fronts with brass knobs. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个抽屉", vi: "Sáu ngăn kéo cuối" }, heads: { review: "Lật các thẻ từ, rồi mở sáu ngăn kéo cuối." },
    landing: () => `<div class="cab-top" aria-hidden="true"></div><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("folders", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<span class="drawer"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span><b aria-hidden="true"></b></span>`,
    order: { 1: ["words", "folders", "strokes", "practice"], 2: ["words", "folders", "cards", "strokes", "practice"], 3: ["drawers", "grammar", "strokes", "practice"], 4: ["lanterns", "cards", "tricky", "lookback", "strokes", "practice", "award"] },
  }); };
