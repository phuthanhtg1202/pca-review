/* YCT 5 Lesson 4: a street of homes early in the morning, the neighbour's piano ringing out. The landing is four windows on the street; the parts are piano keys. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个音符", vi: "Đi qua sáu nốt nhạc" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu nốt nhạc." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("windows", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="key" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "whose", "strokes", "practice"], 3: ["cards", "match", "maker", "strokes", "practice"], 4: ["story", "venn", "strokes", "practice"], 5: ["hear", "pick", "pinyin", "tricky", "strokes", "practice"] },
  }); };
