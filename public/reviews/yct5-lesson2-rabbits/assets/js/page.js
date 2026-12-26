/* YCT 5 Lesson 2: the school stage on show day. The landing is the costume rail in front of the red curtain; the parts are a row of stage spotlights. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六盏灯", vi: "Bật sáu ngọn đèn sân khấu" }, heads: { review: "Lật các thẻ từ, rồi bật sáu ngọn đèn sân khấu." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("stage", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="spot" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "grow", "maker", "strokes", "practice"], 3: ["opposites", "dogs", "strokes", "practice"], 4: ["grammar", "compare", "story", "strokes", "practice"], 5: ["hear", "test", "pinyin", "tricky", "strokes", "practice"] },
  }); };
