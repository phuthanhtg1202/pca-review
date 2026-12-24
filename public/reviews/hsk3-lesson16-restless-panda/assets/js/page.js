/* HSK 3 Lesson 16: one enormous panda. Pick a pair: it does the first thing, then the second, in turn */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const STALK = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M13 3h14v34H13z"/><path class="l" d="M10 13h20M10 26h20" stroke-width="3"/><path class="t" d="M27 12q3-9 11-9 0 9-11 9z"/></svg>';
  const panda = (box) => { const bs = [...box.querySelectorAll("[data-turn]")], pd = $(".pz-p", box); let timer = 0;
    const tell = (z, v) => { $(".pz-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; }, show = (k) => { pd.innerHTML = U.panda(k); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-turn]"); if (!b) return; const t = U.turns[+b.dataset.turn]; clearInterval(timer); bs.forEach((x) => { x.setAttribute("aria-pressed", x === b); x.dataset.now = ""; });
      let n = 0; const step = () => { show(t[3 + (n % 2)]); b.dataset.now = n % 2 ? "b" : "a"; n++; if (n > 5) clearInterval(timer); }; step(); timer = setInterval(step, 1500); tell(U.turnSay(t), t[2]); K.say(U.turnSay(t)); });
    show("look"); tell("大熊猫在做什么？", "Gấu trúc đang làm gì?"); };
  const parts = `<div class="pz-s" aria-live="polite"></div><div class="pz-b" role="group" aria-label="Gấu trúc làm gì">${U.turns.map((t, i) => `<button type="button" data-turn="${i}" aria-pressed="false"><b>${zh(t[0])}</b><b>${zh(t[1])}</b></button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi cho gấu trúc ăn đủ sáu cây trúc."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: STALK, walk: { zh: "大熊猫吃竹子", vi: "Cho gấu trúc ăn" },
    landing: () => `<div class="pz"><div class="pz-p"></div><div class="pz-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div>${parts}</div></div>`,
    start: (root) => panda($(".pz", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><div class="ear"><img src="${img}" alt=""></div></header>`,
    order: { 1: ["talk", "words", "grammar", "panda", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { panda: () => `<section class="field" data-part="panda"><div class="pz is-in"><div class="pz-p"></div><div class="pz-a">${parts}</div></div></section>` },
    wire: { panda: (s) => panda($(".pz", s)) },
  };
};
