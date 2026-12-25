/* YCT 4 Lesson 7: a play mat with one bus line. The landing is the line itself under the title; the parts are bus stops on the road. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "开车", vi: "Đón khách ở sáu trạm" }, heads: { review: "Lật các thẻ từ, rồi lái xe đi đón khách." },
    landing: () => `<div class="land-in"><div class="land-top"><div class="land-text"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("busline", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "busline", "maker", "strokes", "practice"], 2: ["talk", "words", "grammar", "cards", "game", "strokes", "practice"], 3: ["song", "paint", "match", "strokes", "practice"], 4: ["pattern", "strokes", "practice"], 5: ["test", "tricky", "practice"] },
  }); };
