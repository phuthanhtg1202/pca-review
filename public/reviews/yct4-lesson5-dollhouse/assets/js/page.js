/* YCT 4 Lesson 5: a doll's house. The landing is the open house with its roof; the parts are small front doors. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "开灯", vi: "Bật đèn sáu căn phòng" }, heads: { review: "Lật các thẻ từ, rồi bật đèn từng căn phòng." },
    landing: () => `<div class="land-in"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("house", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "house", "strokes", "practice"], 2: ["talk", "words", "grammar", "game", "maker", "strokes", "practice"], 3: ["survey", "strokes", "practice"], 4: ["song", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
