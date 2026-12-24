/* HSK 3 Lesson 2: a blue-and-white table. The chopsticks bring whatever you tap. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const FLOWER = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M3 16h42q0 26-21 28Q3 42 3 16z"/><path class="p" d="M24 38q-13-9 0-20 13 11 0 20z"/><path class="l" d="M10 10L44 2M12 14L46 8" stroke-width="3.500"/></svg>';
  const table = (box) => { let at = 0; const draw = (say) => { const w = U.want(at), b = U.both(at);
      $(".tb-w", box).innerHTML = `<button type="button" data-say="${w.zh}">${zh(w.zh)}</button><p>${esc(w.vi)}</p><button type="button" class="is-2" data-say="${b.zh}">${zh(b.zh)}</button><p>${esc(b.vi)}</p>`;
      $(".tb-b", box).innerHTML = U.bowl(at); $(".tb-b", box).classList.toggle("is-new", !!say);
      $(".tb-d", box).innerHTML = U.dishes.map((d, i) => `<button type="button" data-dish="${i}" aria-pressed="${i === at}">${U.plate(i)}<b>${zh(d[0])}</b></button>`).join(""); if (say) K.say(w.zh); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-dish]"); if (!b) return; at = +b.dataset.dish; draw(true); $(`[data-dish="${at}"]`, box).focus({ preventScroll: true }); }); draw(); };
  const inner = '<div class="tb-w" aria-live="polite"></div><div class="tb-b"></div><div class="tb-d" role="group" aria-label="Chọn món"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi gọi đủ sáu món cho cả bàn."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: FLOWER, walk: { zh: "一起吃饭", vi: "Một bữa ăn cùng bạn" },
    landing: () => `<div class="tbl"><div class="tb-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${inner}</div>`,
    start: (root) => table($(".tbl", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-b"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "table", "strokes", "practice"], 4: ["words", "talk", "fill", "look", "pair", "strokes", "practice"] },
    parts: { table: () => `<section class="field" data-part="table"><div class="tbl is-in">${inner}</div></section>` },
    wire: { table: (s) => table($(".tbl", s)) },
  };
};
