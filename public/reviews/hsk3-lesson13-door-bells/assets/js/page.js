/* HSK 3 Lesson 13: a red street wall with six front doors. Knock: the door opens on somebody doing two things at once */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const BELL = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><rect class="o" x="7" y="2" width="26" height="36" rx="13"/><circle class="l" cx="20" cy="20" r="8"/><circle class="t" cx="20" cy="20" r="4"/></svg>';
  const street = (box) => { const doors = [...box.querySelectorAll("[data-door]")], tell = (z, v) => { $(".st-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    const open = (i, say) => { doors.forEach((d, n) => d.setAttribute("aria-pressed", n === i)); tell(U.both(U.doors[i]), U.doors[i][3]); if (say) K.say(U.both(U.doors[i])); };
    box.addEventListener("click", (e) => { const d = e.target.closest("[data-door]"); if (d) open(+d.dataset.door, true); }); tell("有人在家吗？", "Có ai ở nhà không?"); };
  const scene = `<div class="st-s" aria-live="polite"></div><div class="st-r" role="group" aria-label="Gõ cửa">${U.doors.map((d, i) => `<button type="button" class="dr dr-${i}" data-door="${i}" aria-pressed="false"><span class="dr-f">${U.door(d, i)}</span><b>${zh(d[0])}</b></button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi gõ đủ sáu cánh cửa."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BELL, walk: { zh: "去邻居家做客", vi: "Đi chơi nhà hàng xóm" },
    landing: () => `<div class="st"><div class="st-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => street($(".st", root)),
    nav: (p) => `<i></i><b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-d"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "street", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { street: () => `<section class="field" data-part="street"><div class="st is-in">${scene}</div></section>` },
    wire: { street: (s) => street($(".st", s)) },
  };
};
