/* YCT 4 Lesson 6: a plan of the school on squared paper. The landing is the map with the treasure hunt; the parts are rooms with coordinates. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "走一走", vi: "Tô màu bản đồ" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu phòng học." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="map"><p>${esc(M.line)}</p><div class="yw"></div></div></div>`,
    start(root) { PcaYct.mount("treasure", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<b class="no">${"ABCDEFGH"[n % 8]}${n++ % 8 + 1}</b><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "treasure", "grammar", "match", "maker", "strokes", "practice"], 3: ["sun", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
