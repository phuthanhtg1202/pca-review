/* YCT 3 Lesson 9: the messy toy room. The landing is the room itself, with something lost in it; the parts are toy blocks. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta, B = 5; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "找东西", vi: "Tìm sáu món đồ" }, heads: { review: "Lật các thẻ từ, rồi đi tìm sáu món đồ bị mất." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("search", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="blk blk-${n++ % B}" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "search", "strokes", "practice"], 3: ["match", "game", "opposite", "strokes", "practice"], 4: ["song", "story", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
