/* YCT 5 Lesson 13: a bright dental clinic. The landing is the dental chair with the open mouth; the parts are a row of teeth. */
window.PCA_PAGE = (h) => { const { U, esc, rich, btn, $ } = h, M = U.meta;
  return PcaYct.page(h, {
    walk: { zh: "六颗牙", vi: "Đánh sạch sáu chiếc răng" }, heads: { review: "Lật các thẻ từ, rồi đánh sạch sáu chiếc răng." },
    landing: () => `<div class="land-in"><div class="land-text"><p class="land-tag">${rich("牙医")}<span>Phòng khám nha khoa</span></p><h1><button type="button" data-say="${M.hero}">${rich(M.title)}</button><small>${esc(M.titleVi)}</small></h1><p>${esc(M.line)}</p><div class="land-go"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="yw"></div></div>`,
    start(root) { PcaYct.mount("chair", $(".yw", root), U.lessons[0], false); },
    nav: (p) => `<i class="tooth" aria-hidden="true"></i><time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    order: { 1: ["talk", "words", "grammar", "chair", "pair", "strokes", "practice"], 2: ["talk", "words", "grammar", "night", "cards", "strokes", "practice"], 3: ["xian", "sort", "chart", "strokes", "practice"], 4: ["song", "riddle", "game", "strokes", "practice"], 5: ["listen", "test", "pinyin", "tricky", "strokes", "practice"] },
  }); };
