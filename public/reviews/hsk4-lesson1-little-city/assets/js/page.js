/* HSK 4 Lesson 1: the campus is a little city. Tap a building: its windows light up and 要是 …… 就 …… says when to go there */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const HOUSE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const town = (box) => { const f = $(".lc-c", box), bs = [...f.querySelectorAll("[data-go-b]")];
    const tell = (z, v) => { $(".lc-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    const go = (i) => { f.querySelectorAll(".bl").forEach((g) => g.classList.toggle("is-lit", +g.dataset.b === i)); bs.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); const r = U.campus[i]; tell(r[1], r[2]); K.say(r[1]); };
    f.addEventListener("click", (e) => { const b = e.target.closest("[data-go-b]"), g = e.target.closest(".bl"); if (b) go(+b.dataset.goB); else if (g) go(+g.dataset.b); });
    tell("学校就像一座小城市！", "Trường giống như một thành phố nhỏ!"); };
  const panel = `<div class="lc-s" aria-live="polite"></div>`;
  const city = `<div class="lc-c" role="group" aria-label="Sáu toà nhà">${U.city()}${U.campus.map((r, i) => `<button type="button" data-go-b="${i}" aria-pressed="false" style="left:${U.plates[i][0]}%;top:${U.plates[i][1]}%">${zh(r[0])}</button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi thắp sáng đủ sáu toà nhà."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: HOUSE, walk: { zh: "六座楼", vi: "Sáu toà nhà" },
    landing: () => `<div class="lc"><div class="lc-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div>${city}${panel}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>`,
    start: (root) => town($(".lc", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "town", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { town: () => `<section class="field" data-part="town"><div class="lc is-in">${city}${panel}</div></section>` },
    wire: { town: (s) => town($(".lc", s)) },
  };
};
