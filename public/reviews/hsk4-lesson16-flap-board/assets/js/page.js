/* HSK 4B Lesson 16: a split-flap board on a station wall. Tap a plan and its tiles flip into what really happened */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const FLAP = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const tiles = (t, n) => zh(t) + "<i></i>".repeat(n - t.length);
  const board = (box) => { const bs = [...box.querySelectorAll("[data-k]")], s = $(".fp-s", box);
    const tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${zh(z)}</button><p>${esc(v)}</p>`; };
    bs.forEach((b, i) => { const r = U.board[i], line = $(".to", b); b.onclick = () => { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); line.innerHTML = tiles(on ? r[2] : r[1], 5); line.classList.remove("is-flip"); void line.offsetWidth; line.classList.add("is-flip"); if (on) { tell(r[3], r[4]); K.say(r[3]); } else { tell(r[1], "Kế hoạch ban đầu đây. Chạm lại để xem chuyện đã đổi."); K.say(r[1]); } }; });
    tell("你有什么计划？", "Bảng ghi sáu kế hoạch. Chạm vào một dòng để lật."); };
  const rows = `<div class="fp-b" role="group" aria-label="Sáu kế hoạch">${U.board.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false"><span class="tm">${tiles(r[0], 4)}</span><span class="to">${tiles(r[1], 5)}</span></button>`).join("")}</div>`, say = `<div class="fp-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi qua sáu ngày đổi kế hoạch."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: FLAP, walk: { zh: "六天，六次变化", vi: "Sáu ngày, sáu lần đổi" },
    landing: () => `<div class="fp">${rows}<div class="fp-l"><div><h1>${rich(M.title)}</h1><p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${say}</div></div>`,
    start: (root) => board($(".fp", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "grammar", "words", "strokes", "practice"], 4: ["words", "talk", "board", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { board: () => `<section class="field" data-part="board"><div class="fp is-in">${rows}${say}</div></section>` },
    wire: { board: (s) => board($(".fp", s)) },
  };
};
