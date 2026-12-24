/* HSK 2 Lesson 14: a red papercut street. Light a lantern, see who is there. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const LAMP = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="p" d="M16 3h16v6H16zM16 35h16v5H16zM20 40h8v8h-8z"/><path class="o" d="M14 9h20q12 5 12 13T34 35H14Q2 30 2 22T14 9z"/></svg>';
  const street = (box) => { const on = U.lamps.map(() => 0); let last = -1;
    const draw = () => { const all = on.every(Boolean), s = last < 0 ? U.alone : [U.lamps[last][1], U.lamps[last][2]];
      $(".nt-h", box).innerHTML = U.lamps.map((l, i) => `<button type="button" data-lamp="${i}" aria-pressed="${!!on[i]}">${U.lantern}<b>${zh(l[0])}</b></button>`).join("");
      $(".nt-s", box).innerHTML = U.street(on);
      $(".nt-l", box).innerHTML = `<button type="button" data-say="${s[0]}">${zh(s[0])}</button><p>${esc(s[1])}</p>${all ? `<button type="button" class="is-all" data-say="${U.party[0]}">${zh(U.party[0])}</button>` : ""}`; };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-lamp]"); if (!b) return; last = +b.dataset.lamp; const full = on.every(Boolean); on[last] = 1; if (last === 1) on[0] = 1; draw(); $(`[data-lamp="${last}"]`, box).focus(); K.say(!full && on.every(Boolean) ? U.party[0] : U.lamps[last][1]); }); draw(); };
  const stairs = (box) => { let up = 1, top = 1; const draw = () => { const s = U.stairs[`${up}${top}`]; box.innerHTML = `<div class="sr-m">${U.steps(!!up, !!top)}</div><div class="sr-t"><div class="sr-w" role="group" aria-label="Em bé chạy hướng nào"><button type="button" data-up="1" aria-pressed="${!!up}">Em bé chạy lên</button><button type="button" data-up="0" aria-pressed="${!up}">Em bé chạy xuống</button></div><div class="sr-w" role="group" aria-label="Mình đứng ở đâu"><button type="button" data-top="1" aria-pressed="${!!top}">Mình ở trên tầng</button><button type="button" data-top="0" aria-pressed="${!top}">Mình ở dưới nhà</button></div><button type="button" class="sr-l" data-say="${s[0]}">${zh(s[0])}</button><p>${esc(s[1])}</p></div>`; };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-up]"), b = e.target.closest("[data-top]"); if (!a && !b) return; if (a) up = +a.dataset.up; else top = +b.dataset.top; draw(); $(a ? `[data-up="${up}"]` : `[data-top="${top}"]`, box).focus(); K.say(U.stairs[`${up}${top}`][0]); }); draw(); };
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đón khách chiều cuối năm."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: LAMP, walk: { zh: "过年了", vi: "Chiều cuối năm có khách" },
    landing: () => `<div class="nt"><div class="nt-h" role="group" aria-label="Thắp đèn lồng"></div><div class="nt-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><div class="nt-l" aria-live="polite"></div></div><div class="nt-s"></div></div>`,
    start: (root) => street($(".nt", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "stairs", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { stairs: () => `<section class="field" data-part="stairs"><div class="wrap"><div class="h3"><h3>${rich("Lên hay xuống, 来 hay 去?")}</h3></div><div class="sr"></div></div></section>` },
    wire: { stairs: (s) => stairs($(".sr", s)) },
  };
};
