/* YCT 3 Lesson 6: a sunny bedroom on a school morning. The landing is the clothesline with the four morning jobs; the parts are clothes hanging on pegs. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "六件衣服", vi: "Sáu món đồ trên dây phơi" }, heads: { review: "Lật các thẻ từ, rồi lấy đủ sáu món đồ trên dây phơi." },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("morning", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<b class="peg" style="--n:${n++}"><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span></b>`,
    order: { 1: ["talk", "words", "grammar", "morning", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "shoes", "strokes", "practice"], 3: ["match", "grammar", "maker", "strokes", "practice"], 4: ["story", "words", "grammar", "cards", "song", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
