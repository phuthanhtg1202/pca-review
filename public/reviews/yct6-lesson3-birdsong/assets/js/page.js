/* YCT 6 Lesson 3: a school yard in the morning. The landing is the clock tower and the singing tree; the parts are small clocks. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六个闹钟", vi: "Sáu chiếc đồng hồ báo thức" }, heads: { review: "Lật các thẻ từ, rồi làm cho sáu chiếc đồng hồ cùng reo." },
    landing: () => `<div class="land-in"><div class="yw"></div><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div>`,
    start(root) { PcaYct.mount("tower", $(".yw", root), U.lessons[0], false); },
    nav: (p, cur, i) => `<i class="ck-b" style="--h:${(i + 7) * 30}deg" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "pair", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["clocks", "game", "silly", "room", "strokes", "practice"], 4: ["story", "tale", "strokes", "practice"], 5: ["hear3", "match", "chars", "tricky", "strokes", "practice"] },
  }); };
