/* YCT 5 Lesson 3: the lobby of a tall apartment building whose lift is broken. The landing is the lift's panel; the parts are round brass floor buttons. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个楼梯", vi: "Leo sáu đoạn cầu thang" }, heads: { review: "Lật các thẻ từ, rồi leo cầu thang lên tầng 34." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-floor" aria-hidden="true"><span>34</span></p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("lift", $(".yw", root), U.lessons[0], false); },
    nav: (p, on, i) => `<i class="knob" aria-hidden="true">${i + 1}</i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "lift", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "game", "strokes", "practice"], 3: ["either", "match", "strokes", "practice"], 4: ["words", "floors", "strokes", "practice"], 5: ["test", "readq", "compose", "tricky", "strokes", "practice"] },
  }); };
