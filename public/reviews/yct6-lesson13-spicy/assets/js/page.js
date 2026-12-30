/* YCT 6 Lesson 13: a family kitchen. The landing is the open fridge with ten foods; the parts are spice jars on a shelf. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个菜", vi: "Bày sáu món lên bàn" }, heads: { review: "Lật các thẻ từ, rồi bày đủ sáu món cho cả nhà." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("fridge", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="lid" aria-hidden="true"></i><span class="jar"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span></span>`,
    order: { 1: ["talk", "words", "grammar", "fridge", "pair", "strokes", "practice"], 2: ["talk", "words", "grammar", "vote", "strokes", "practice"], 3: ["yue", "bear", "match", "strokes", "practice"], 4: ["song", "swap", "strokes", "practice"], 5: ["test", "compose", "tricky", "strokes", "practice"] },
  }); };
