/* YCT 2 Lesson 4: a street corner. The landing is the traffic light with the ducklings; the parts are the stripes of a zebra crossing. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六只小鸭子", vi: "Dắt sáu chú vịt sang đường" }, heads: { review: "Lật các thẻ từ, rồi dắt sáu chú vịt con sang đường." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("light", $(".yw", root), U.lessons[0], false); },
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["paint", "pair", "words", "game", "strokes", "practice"], 4: ["story", "light", "game", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
