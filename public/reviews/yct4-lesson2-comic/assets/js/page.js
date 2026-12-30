/* YCT 4 Lesson 2: a comic book. The landing is a comic page of three panels; the parts are tilted panels. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "翻一翻", vi: "Lật sáu trang truyện" }, heads: { review: "Lật các thẻ từ, rồi đọc lại sáu trang truyện." },
    landing: () => `<div class="land-in"><div class="pan pan-1"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="pan pan-2"><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></div><div class="pan pan-3"><p>${esc(M.line)}</p><div class="yw"></div></div></div>`,
    start(root) { PcaYct.mount("robot", $(".yw", root), U.lessons[1], false); },
    nav: (p) => `<b class="no">${++n}</b><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "game", "strokes", "practice"], 2: ["talk", "words", "robot", "grammar", "match", "strokes", "practice"], 3: ["song", "maker", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
