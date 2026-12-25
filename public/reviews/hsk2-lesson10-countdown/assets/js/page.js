/* HSK 2 Lesson 10: an open notebook. Move time from not yet to about to to done, the picture follows. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const TICK = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const WHEN = ["Chưa đâu", "Sắp rồi", "Xong rồi"];
  const page = (box) => { let e = 0, t = 1; const draw = () => { const x = U.events[e][2][t]; $(".nb-d", box).innerHTML = U.doodle(e, t); $(".nb-e", box).innerHTML = U.events.map((v, i) => `<button type="button" data-event="${i}" aria-pressed="${i === e}">${zh(v[0])}</button>`).join(""); $(".nb-w", box).innerHTML = WHEN.map((v, i) => `<button type="button" data-when="${i}" aria-pressed="${i === t}">${v}</button>`).join(""); $(".nb-l", box).innerHTML = `<button type="button" data-say="${x[0]}">${zh(x[0])}</button><p>${esc(x[1])}</p>`; };
    box.addEventListener("click", (ev) => { const a = ev.target.closest("[data-event]"), b = ev.target.closest("[data-when]"); if (!a && !b) return; if (a) { e = +a.dataset.event; t = 0; } else t = +b.dataset.when; draw(); $(a ? `[data-event="${e}"]` : `[data-when="${t}"]`, box).focus(); K.say(U.events[e][2][t][0]); }); draw(); };
  const right = '<div class="nb-e" role="group" aria-label="Việc gì"></div><div class="nb-d"></div><div class="nb-w" role="group" aria-label="Lúc nào"></div><div class="nb-l" aria-live="polite"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi từ khai giảng đến lúc thi xong."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: TICK, walk: { zh: "就要考试了", vi: "Trước ngày thi" },
    landing: () => `<div class="nb"><div class="nb-b"><div class="nb-1"><h1>${rich(M.title)}</h1><h2>${esc(M.titleVi)}</h2><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><i class="nb-s" aria-hidden="true"></i><div class="nb-2">${right}</div></div></div>`,
    start: (root) => page($(".nb-2", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><div class="l-p"><img src="${img}" alt=""></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "soon", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { soon: () => `<section class="field on-main" data-part="soon"><div class="wrap"><div class="h3"><h3>Chưa, sắp, hay rồi?</h3></div><div class="nb-2 nb-in">${right}</div></div></section>` },
    wire: { soon: (s) => page($(".nb-2", s)) },
  };
};
