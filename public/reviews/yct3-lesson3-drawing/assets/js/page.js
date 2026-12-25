/* YCT 3 Lesson 3: a children's art studio. The landing is six covered easels; the parts are paint dabs on a wooden palette. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  const DAB = ["#e8553d", "#ffc233", "#3a9d5d", "#2f7fd1", "#7a3fb5"]; let n = 0;
  return PcaYct.page(h, {
    walk: { zh: "六幅画", vi: "Tô màu sáu bức tranh" }, heads: { review: "Lật các thẻ từ, rồi tô màu đủ sáu bức tranh." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-kicker">YCT 3 · Bài 3</p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="land-wall"><img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"><div class="yw"></div></div></div>`,
    start(root) { PcaYct.mount("easels", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="dab" style="--dab:${DAB[n++ % 5]}"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "easels", "game", "strokes", "practice"], 2: ["talk", "words", "grammar", "maker", "strokes", "practice"], 3: ["grammar", "match", "alibi", "game", "strokes", "practice"], 4: ["story", "grammar", "cards", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
