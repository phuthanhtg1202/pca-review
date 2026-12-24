/* HSK 2 Lesson 7: a painted court. Choose the sport and how well; the shot shows what 得 means. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const BALL = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="21"/><path class="p" d="M3 22.500h42v3H3zM22.500 3h3v42h-3zM9 9q13 15 0 30l2 2q15-17 0-34zM39 9q-13 15 0 30l-2 2q-15-17 0-34z"/></svg>';
  const court = (box) => { let s = 0, l = 0;
    const draw = (go) => { $(".cb-f", box).innerHTML = U.court(s, l); $(".cb-s", box).innerHTML = U.sports.map((x, i) => `<button type="button" data-sport="${i}" aria-pressed="${i === s}">${zh(x[0])}</button>`).join(""); $(".cb-l", box).innerHTML = U.sports[s][3].map((x, i) => `<button type="button" data-level="${i}" aria-pressed="${i === l}">${zh(x[0])}</button>`).join(""); $(".cb-z", box).innerHTML = `<button type="button" data-say="${U.sp(s, l)}">${zh(U.sp(s, l))}</button><p>${esc(U.spVi(s, l))}</p>`; if (go) { U.play(box, s, l); K.say(U.sp(s, l)); } };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-sport]"), b = e.target.closest("[data-level]"); if (a) { s = +a.dataset.sport; draw(true); $(`[data-sport="${s}"]`, box).focus(); } if (b) { l = +b.dataset.level; draw(true); $(`[data-level="${l}"]`, box).focus(); } }); draw(); };
  const board = '<div class="cb-s" role="group" aria-label="Môn thể thao"></div><div class="cb-z" aria-live="polite"></div><div class="cb-l" role="group" aria-label="Chơi thế nào"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi sống lại một ngày trên sân."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BALL, walk: { zh: "运动的一天", vi: "Một ngày trên sân" },
    landing: () => `<div class="cb"><div class="cb-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="cb-f"></div><div class="cb-b">${board}</div></div>`,
    start: (root) => court($(".cb", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["words", "talk", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "court", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { court: () => `<section class="field on-main" data-part="court"><div class="wrap"><div class="h3"><h3>Bạn ấy chơi thế nào?</h3></div><div class="cb-in"><div class="cb-f"></div><div class="cb-b">${board}</div></div></div></section>` },
    wire: { court: (s) => court($(".cb-in", s)) },
  };
};
