/* HSK 2 Lesson 13: a blackboard. Pick a gift from the ledge, pick who gets it. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const FLOWER = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><g class="o"><circle cx="24" cy="10" r="9"/><circle cx="37" cy="20" r="9"/><circle cx="32" cy="36" r="9"/><circle cx="16" cy="36" r="9"/><circle cx="11" cy="20" r="9"/></g><circle class="p" cx="24" cy="24" r="8"/></svg>';
  const board = (box) => { let p = 0, g = 0; const draw = () => { const s = U.give(p, g);
      $(".bd-p", box).innerHTML = U.people.map((x, i) => `<button type="button" data-person="${i}" aria-pressed="${i === p}">${U.person(i)}${i === p ? U.gift(g) : ""}<b>${zh(x[0])}</b></button>`).join("");
      $(".bd-l", box).innerHTML = `<button type="button" data-say="${s[0]}">${zh(s[0])}</button><p>${esc(s[1])}</p>`;
      $(".bd-g", box).innerHTML = U.gifts.map((x, i) => `<button type="button" data-gift="${i}" aria-pressed="${i === g}">${U.gift(i)}<b>${zh(x[0])}</b></button>`).join(""); };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-person]"), b = e.target.closest("[data-gift]"); if (!a && !b) return; if (a) p = +a.dataset.person; else g = +b.dataset.gift; draw(); $(a ? `[data-person="${p}"]` : `[data-gift="${g}"]`, box).focus(); K.say(U.give(p, g)[0]); }); draw(); };
  const pens = (box) => { let i = 0; const draw = () => { const [a, b] = U.pens[i], s = U.more(i); box.innerHTML = `<div class="pe-2"><span lang="zh-CN">${a}</span><span lang="zh-CN">${b}</span></div><div><div class="pe-w">${U.pens.map((x, k) => `<button type="button" data-pens="${k}" aria-pressed="${k === i}" lang="zh-CN">${x[0]} ${x[1]}</button>`).join("")}</div><button type="button" class="pe-l" data-say="${s}">${zh(s)}</button></div>`; };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-pens]"); if (!b) return; i = +b.dataset.pens; draw(); $(`[data-pens="${i}"]`, box).focus(); K.say(U.more(i)); }); draw(); };
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi sống lại ngày học cuối năm."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: FLOWER, walk: { zh: "新年快乐", vi: "Ngày học cuối năm" },
    landing: () => `<div class="bd">${U.chalk}<div class="bd-b"><div class="bd-h"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="bd-l" aria-live="polite"></div><div class="bd-p" role="group" aria-label="Tặng ai"></div></div><div class="bd-g" role="group" aria-label="Tặng gì"></div></div>`,
    start: (root) => board($(".bd", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["words", "talk", "grammar", "strokes", "practice"], 2: ["talk", "words", "pens", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { pens: () => `<section class="field on-main" data-part="pens"><div class="wrap"><div class="h3"><h3>Hơn nhau mấy nét?</h3></div><div class="pe"></div></div></section>` },
    wire: { pens: (s) => pens($(".pe", s)) },
  };
};
