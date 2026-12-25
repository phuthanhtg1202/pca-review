/* HSK 3 Lesson 3: moving day. Send the truck to a day: early is 就, late is 才. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const BOX = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const road = (box) => { let at = 2; const draw = (say) => { const w = U.when(at);
      $(".mv-s", box).innerHTML = `<button type="button" data-say="${w.zh}">${w.w ? w.p.map((x) => (x === w.w ? `<em>${zh(x)}</em>` : zh(x))).join("") : zh(w.zh)}</button><p>${esc(w.vi)}</p>`;
      $(".mv-t", box).style.setProperty("--i", at); $(".mv-t", box).innerHTML = U.truck(at); $(".mv-t", box).classList.toggle("is-go", !!say);
      $(".mv-d", box).innerHTML = U.days.map((d, i) => `<button type="button" data-day="${i}" aria-pressed="${i === at}"><b>${zh(d[0])}</b><span>${d[1]}</span></button>`).join(""); if (say) K.say(w.zh); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-day]"); if (!b) return; at = +b.dataset.day; draw(true); $(`[data-day="${at}"]`, box).focus({ preventScroll: true }); }); draw(); };
  const scene = `<div class="mv-r"><div class="mv-h">${U.home}</div><div class="mv-t"></div></div><div class="mv-d" role="group" aria-label="Ngày chuyển nhà"></div>`;
  const label = `<div class="mv-l"><p class="q">${zh("你们什么时候搬家？")}</p><div class="mv-s" aria-live="polite"></div></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi xếp đủ sáu thùng lên xe."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BOX, walk: { zh: "搬家那天", vi: "Từ lúc tìm nhà đến ngày dọn đi" },
    landing: () => `<div class="mv"><div class="mv-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${label}${scene}</div>`,
    start: (root) => road($(".mv", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-b"><i></i><i></i><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["words", "talk", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "grammar", "road", "words", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { road: () => `<section class="field" data-part="road"><div class="mv is-in">${label}${scene}</div></section>` },
    wire: { road: (s) => road($(".mv", s)) },
  };
};
