/* YCT 6 Lesson 2: a lily pond. The landing is the pond with the counting frogs; the parts are lily pads on the water. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六朵荷花", vi: "Sáu bông sen" }, heads: { review: "Lật các thẻ từ, rồi nhảy qua sáu chiếc lá để sen nở." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("frogs", $(".yw", root), U.lessons[3], false); },
    nav: (p) => `<i class="pad-b" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "sums", "pair", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["paws", "sums", "match", "strokes", "practice"], 4: ["song", "frogs", "week", "strokes", "practice"], 5: ["hear3", "gaps", "compose", "tricky", "strokes", "practice"] },
  }); };
