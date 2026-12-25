/* YCT 4 Lesson 5: a tall house full of doors. The landing is the four doors to knock on; the parts are front doors in a row. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个门", vi: "Đóng đủ sáu cánh cửa" }, heads: { review: "Lật các thẻ từ, rồi đi khắp nhà đóng đủ sáu cánh cửa." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("doors", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "pair", "strokes", "practice"], 3: ["survey", "game", "strokes", "practice"], 4: ["song", "words", "table", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
