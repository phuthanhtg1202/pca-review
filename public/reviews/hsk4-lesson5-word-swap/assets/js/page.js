/* HSK 4 Lesson 5: 不怕辣 / 怕不辣. The same three characters swap places, the meaning changes and the chilli gets redder */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), PY = { "不": "bú", "怕": "pà", "辣": "là" };
  const HOT = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M8 12c-6 14 8 27 28 24-8-3-12-10-13-20-1-6-13-10-15-4z"/><path class="c" d="M7 13c2 3 4 0 6 2 2-3 5-2 7 0 1-5-3-8-6-8 0-2-2-5-5-5 1 2 1 4 1 5-2 1-3 3-3 6z" fill="#3f8f3a"/><path class="t" d="M13 22l4 5 7-7" fill="none"/></svg>';
  const swap = (box) => { const tiles = [...box.querySelectorAll("[data-c]")], bs = [...box.querySelectorAll("[data-w]")]; let at = 0;
    const go = (i, quiet) => { at = i; const r = U.swaps[i]; tiles.forEach((t) => t.style.setProperty("--at", r[0].indexOf(t.dataset.c))); bs.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); $(".sw-c", box).dataset.h = r[4]; $(".sw-t", box).setAttribute("aria-label", r[0]); $(".hot", box).style.transform = `scaleX(${[.06, .4, .68, 1][r[4]]})`; $(".sw-m", box).textContent = r[1]; $(".sw-s", box).innerHTML = `<button type="button" data-say="${esc(r[2])}">${zh(r[2])}</button><p>${esc(r[3])}</p>`; if (!quiet) K.say(r[0]); };
    $(".sw-t", box).onclick = () => go((at + 1) % U.swaps.length); bs.forEach((b, k) => { b.onclick = () => go(k); }); go(0, true); };
  const board = `<div class="sw-b"><button type="button" class="sw-t">${["不", "怕", "辣"].map((c, i) => `<span data-c="${c}" style="--at:${i}"><i>${PY[c]}</i><b lang="zh-CN">${c}</b></span>`).join("")}</button><p class="sw-m" aria-live="polite"></p><div class="sw-c">${U.chilli(1)}</div></div><div class="sw-p" role="group" aria-label="Ba cách xếp">${U.swaps.map((r, i) => `<button type="button" data-w="${i}" aria-pressed="false" lang="zh-CN">${r[0]}</button>`).join("")}</div><div class="sw-s"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi nếm sáu món."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: HOT, walk: { zh: "尝六道菜", vi: "Nếm sáu món" },
    landing: () => `<div class="sw"><div class="sw-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div>${board}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>`,
    start: (root) => swap($(".sw", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["swap", "talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { swap: () => `<section class="field" data-part="swap"><div class="sw is-in">${board}</div></section>` },
    wire: { swap: (s) => swap($(".sw", s)) },
  };
};
