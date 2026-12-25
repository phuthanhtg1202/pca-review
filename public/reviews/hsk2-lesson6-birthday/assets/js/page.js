/* HSK 2 Lesson 6: a birthday table. Doubled adjectives choose the cake. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const CANDLE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const cake = (box) => { let s = 0, c = 0;
    const draw = () => { $(".bd-c", box).innerHTML = U.cake(s, c); $(".bd-s", box).innerHTML = U.sizes.map((x, i) => `<button type="button" data-size="${i}" aria-pressed="${i === s}">${zh(x[0])}</button>`).join(""); $(".bd-k", box).innerHTML = U.colors.map((x, i) => `<button type="button" data-ice="${i}" aria-pressed="${i === c}">${zh(x[0])}</button>`).join("");
      $(".bd-l", box).innerHTML = `<button type="button" data-say="${U.say(s, c)}">${zh(U.say(s, c))}</button><p>${esc(U.vi(s, c))}</p>`; };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-size]"), b = e.target.closest("[data-ice]"); let f = "";
      if (a) { s = +a.dataset.size; f = `[data-size="${s}"]`; } else if (b) { c = +b.dataset.ice; f = `[data-ice="${c}"]`; } else return;
      draw(); $(f, box).focus(); K.say(U.say(s, c)); }); draw(); };
  const tools = '<div class="bd-s" role="group" aria-label="Cỡ bánh"></div><div class="bd-c"></div><div class="bd-k" role="group" aria-label="Màu bánh"></div><div class="bd-l" aria-live="polite"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi sống lại một ngày sinh nhật."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: CANDLE, walk: { zh: "过生日", vi: "Một ngày sinh nhật" },
    landing: () => `<div class="bd"><div class="bd-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="bd-b">${tools}</div></div>`,
    start: (root) => cake($(".bd-b", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "cake", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { cake: () => `<section class="field" data-part="cake"><div class="wrap"><div class="h3"><h3>Trang trí chiếc bánh</h3></div><div class="bd-b">${tools}</div></div></section>` },
    wire: { cake: (s) => cake($(".bd-b", s)) },
  };
};
