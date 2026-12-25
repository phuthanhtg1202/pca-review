/* YCT 4 Lesson 4: a sick day under a blue blanket. The landing is Doctor Rooster's waiting room; the parts are thermometers. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个病房", vi: "Sáu phòng bệnh" }, heads: { review: "Lật các thẻ từ, rồi đi qua sáu phòng bệnh." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("rooster", $(".yw", root), U.lessons[3], false); },
    nav: (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "strokes", "practice"], 3: ["match", "song", "cards", "strokes", "practice"], 4: ["story", "rooster", "words", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
