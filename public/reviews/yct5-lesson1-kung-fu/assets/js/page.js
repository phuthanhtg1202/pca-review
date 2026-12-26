/* YCT 5 Lesson 1: a kung fu training hall. The landing is the hall with its four people; the parts are kung fu belts on a rack, white to black. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六条腰带", vi: "Nhận sáu chiếc đai" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu cột gỗ để nhận đủ sáu chiếc đai." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-k">YCT 5 · Bài 1</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("who", $(".yw", root), U.lessons[1], false); },
    nav: (p, cur, i) => `<i class="belt-b" style="--belt:var(--b${i})" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["pics", "pair", "match", "life", "practice"], 2: ["talk", "words", "point", "grammar", "pair", "strokes", "practice"], 3: ["talk", "words", "grammar", "pair", "strokes", "practice"], 4: ["cards", "compare", "passage", "survey", "strokes", "practice"], 5: ["test", "gaps", "compose", "tricky", "strokes", "practice"] },
  }); };
