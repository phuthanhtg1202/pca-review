/* HSK 4 Lesson 2: a flat to let, seen from above. Tap a room: its furniture takes colour and the room says what it has */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const SOFA = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const plan = (box) => { const f = $(".fp-m", box), bs = [...f.querySelectorAll("[data-room]")];
    const tell = (z, v) => { $(".fp-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    const go = (i) => { f.querySelector(`.r${i}`).classList.add("is-on"); bs.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); const r = U.rooms[i]; tell(r[1], r[2]); K.say(r[1]); };
    f.addEventListener("click", (e) => { const b = e.target.closest("[data-room]"), g = e.target.closest(".rm"); if (b) go(+b.dataset.room); else if (g) go(+g.dataset.r); });
    tell("你想租什么样的房子？", "Bạn muốn thuê căn nhà như thế nào?"); };
  const flat = `<div class="fp-m" role="group" aria-label="Các phòng trong nhà">${U.flat()}${U.rooms.map((r, i) => `<button type="button" data-room="${i}" aria-pressed="false" style="left:${U.plates[i][0]}%;top:${U.plates[i][1]}%">${zh(r[0])}</button>`).join("")}</div>`, panel = `<div class="fp-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi sắm đủ sáu món đồ cho căn nhà."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SOFA, walk: { zh: "六件家具", vi: "Sáu món đồ" },
    landing: () => `<div class="fp"><div class="fp-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p>${panel}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${flat}</div>`,
    start: (root) => plan($(".fp", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><div class="l-p"><img src="${img}" alt=""></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "home", "words", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { home: () => `<section class="field" data-part="home"><div class="fp is-in">${panel}${flat}</div></section>` },
    wire: { home: (s) => plan($(".fp", s)) },
  };
};
