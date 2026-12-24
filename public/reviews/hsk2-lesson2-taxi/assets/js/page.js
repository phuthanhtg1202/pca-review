/* HSK 2 Lesson 2: one long road across the page. Tap a reason; the better way to travel drives in and says the sentence. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const TAXI = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M4 34V25q0-4 4-5l5-1 6-8q1-2 4-2h9q3 0 5 2l6 8q3 1 3 5v10z"/><path class="p" d="M17 19l4-6h4v6zM28 13h4l5 6h-9zM8 24h34v4H8z"/><circle cx="14" cy="35" r="5" fill="#0b2140"/><circle cx="36" cy="35" r="5" fill="#0b2140"/></svg>';
  const numbers = (n) => `<p class="nm-n">${n[0]}<sup>+</sup></p><button type="button" data-say="${n[1]}">${zh(n[1])}</button><p>${esc(n[2])}</p>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi từ khách sạn tới Bắc Đại."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: TAXI, walk: { zh: "去北大", vi: "Đường đến Bắc Đại" },
    landing: () => `<div class="rl"><div class="rl-t"><h1>${rich(M.title)}</h1><div><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div>
      <div class="rl-q"><div class="rl-b" role="group" aria-label="Chọn lý do">${U.ways.map((w, i) => `<button type="button" data-way="${i}">${zh(w[0])}<small>${esc(w[1])}</small></button>`).join("")}</div><div class="rl-s" aria-live="polite"></div></div><div class="rl-r"></div></div>`,
    start(root) {
      const R = $(".rl-r", root), draw = (i) => { const w = U.ways[i]; $(".rl-s", root).innerHTML = `<button type="button" data-say="${w[2]}">${zh(w[2])}</button><p>${esc(w[3])}</p>`; $$("[data-way]", root).forEach((b, k) => b.setAttribute("aria-pressed", k === i)); };
      const go = (i, move) => { draw(i); R.innerHTML = U.road(U.ways[i][4], move ? -200 : 690); if (move) { const c = $(".rd-c", R); c.getBoundingClientRect(); c.style.transform = "translateX(690px)"; } };
      root.addEventListener("click", (e) => { const b = e.target.closest("[data-way]"); if (b) { const w = U.ways[b.dataset.way]; go(+b.dataset.way, true); K.say([[w[0]], [w[2]]]); } }); go(0);
    },
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "nums", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { nums: () => `<section class="field on-main" data-part="nums"><div class="wrap nm"><div><div class="h3"><h3><span lang="zh-CN">多</span> Hơn bao nhiêu?</h3></div><p class="lead">Chạm vào một con số rồi đọc to.</p><div class="nm-b" role="group" aria-label="Con số">${U.nums.map((n, i) => `<button type="button" data-num="${i}" aria-pressed="${!i}">${n[0]}</button>`).join("")}</div></div><div class="nm-t" aria-live="polite">${numbers(U.nums[0])}</div></div></section>` },
    wire: { nums(sec) { sec.addEventListener("click", (e) => { const b = e.target.closest("[data-num]"); if (!b) return; $(".nm-t", sec).innerHTML = numbers(U.nums[b.dataset.num]); $$("[data-num]", sec).forEach((x) => x.setAttribute("aria-pressed", x === b)); K.say(U.nums[b.dataset.num][1]); }); } },
  };
};
