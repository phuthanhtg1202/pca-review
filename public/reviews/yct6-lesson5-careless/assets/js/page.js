/* YCT 6 Lesson 5: a lost and found desk. The landing is a notebook line with a wrong character and six hooks for the keys. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六把钥匙", vi: "Trả sáu chiếc chìa khóa" }, heads: { review: "Lật các thẻ từ, rồi trả chìa khóa cho sáu người." },
    landing: () => `<div class="land-in"><div class="tag"><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("redpen", $(".yw", root), U.lessons[2], false); },
    nav: (p) => `<i class="hook" aria-hidden="true">${PcaYct.badge}</i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "pair", "strokes", "practice"], 2: ["talk", "stairs", "words", "grammar", "game", "pair", "maker", "strokes", "practice"], 3: ["redpen", "match", "cards", "clocks", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["hear3", "readq", "compose", "tricky", "strokes", "practice"] },
  }); };
