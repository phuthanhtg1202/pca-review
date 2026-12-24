/* HSK 2 Lesson 9: the road is a straw, each pearl is five minutes on foot. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const CUP = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="p" d="M25 1h5l-3 12h-5z"/><path class="o" d="M8 11h32v5h-3l-4 30H15l-4-30H8z"/><g fill="#3a1a08"><circle cx="19" cy="40" r="3"/><circle cx="26" cy="41" r="3"/><circle cx="23" cy="34" r="3"/><circle cx="30" cy="35" r="3"/></g></svg>';
  const town = (box) => { let on = 0; const btns = () => { $(".bt-w", box).innerHTML = U.places.map((p, i) => `<button type="button" data-place="${i}" aria-pressed="${i === on}">${zh(p[0])}</button>`).join(""); const p = U.places[on]; $(".bt-l", box).innerHTML = `<button type="button" data-say="${p[2]}">${zh(p[2])}</button><p>${esc(p[3])}</p>`; };
    $(".bt-m", box).innerHTML = U.town(0); btns();
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-place]"); if (!b) return; on = +b.dataset.place; const n = U.places[on][1]; $(".bt-m", box).innerHTML = U.town(on); $$(".pl", box).forEach((c, i) => { if (i < n) { c.classList.remove("is-in"); void c.getBBox(); c.classList.add("is-in"); } }); U.stroll(box, on); btns(); $(`button[data-place="${on}"]`, box).focus(); K.say(U.places[on][2]); }); };
  const ctl = '<div class="bt-c"><p class="bt-q">Từ nhà mình đi đâu? Một hạt trân châu là năm phút đi bộ.</p><div class="bt-w" role="group" aria-label="Nơi muốn đến"></div><div class="bt-l" aria-live="polite"></div></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi phố một buổi chiều."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: CUP, walk: { zh: "走回家", vi: "Một buổi chiều đi phố" },
    landing: () => `<div class="bt"><div class="bt-m"></div><div class="bt-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div>${ctl}</div></div>`,
    start: (root) => town($(".bt", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "town", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { town: () => `<section class="field" data-part="town"><div class="wrap"><div class="h3"><h3>Gần hay xa?</h3></div><div class="bt-in"><div class="bt-m"></div>${ctl}</div></div></section>` },
    wire: { town: (s) => town($(".bt-in", s)) },
  };
};
