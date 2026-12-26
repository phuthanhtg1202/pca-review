/* YCT 5 Lesson 12: a railway station hall just before Spring Festival. The landing is the departures board Beijing to Shanghai; the parts are red train tickets. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个车站", vi: "Tàu chạy qua sáu ga" }, heads: { review: "Lật các thẻ từ, rồi cho tàu chạy qua sáu ga." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-tag">${rich("北京—上海")} · YCT 5 · ${esc(M.lesson)}</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("board", $(".yw", root), U.lessons[2], false); },
    nav: (p) => `<i class="ticket" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["either", "match", "board", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["test", "gaps", "compose", "tricky", "strokes", "practice"] },
  }); };
