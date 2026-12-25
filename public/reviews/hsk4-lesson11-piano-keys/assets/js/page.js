/* HSK 4B Lesson 11: a piano, every white key is an age. Press a key: that person steps into the light and speaks */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const NOTE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M14 6l21-4v7l-17 3.500v18.500a7 6 0 1 1-4-5.400z"/><path class="t" d="M31 9v15" fill="none"/><ellipse class="o" cx="27" cy="27" rx="7" ry="6"/></svg>';
  const piano = (box) => { const ks = [...box.querySelectorAll("[data-k]")], s = $(".pn-s", box), tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${zh(z)}</button><p>${esc(v)}</p>`; };
    ks.forEach((b, i) => { b.onclick = () => { ks.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); const r = U.ages[i]; tell(r[1], r[2]); K.say(r[1]); }; });
    tell("你多大？多大都行！", "Bạn bao nhiêu tuổi? Tuổi nào cũng được! Chạm vào một phím."); };
  const keys = `<div class="pn-k" role="group" aria-label="Sáu phím, sáu tuổi">${U.ages.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${U.person(i)}<span class="key">${zh(r[0])}</span></button>`).join("")}</div>`, say = `<div class="pn-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi theo ông nội đi học một ngày."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: NOTE, walk: { zh: "爷爷上学的一天", vi: "Một ngày ông đi học" },
    landing: () => `<div class="pn"><div class="pn-t"><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p><p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${say}${keys}</div>`,
    start: (root) => piano($(".pn", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "piano", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { piano: () => `<section class="field" data-part="piano"><div class="pn is-in">${say}${keys}</div></section>` },
    wire: { piano: (s) => piano($(".pn", s)) },
  };
};
