/* YCT 3 Lesson 2: a school sports day. The landing is the book's sports wheel on the green field; the parts are five lanes of a red running track. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六块奖牌", vi: "Giành đủ sáu huy chương" }, heads: { review: "Lật các thẻ từ, rồi chạy hết sáu chặng để giành sáu huy chương." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-day"><span lang="zh-CN">运动会</span> · Ngày hội thể thao</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("wheel", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i>${p.id}</i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "pair", "strokes", "practice"], 3: ["match", "guess", "strokes", "practice"], 4: ["song", "words", "story", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
