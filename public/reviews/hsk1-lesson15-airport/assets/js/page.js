/* HSK 1 Lesson 15: one travel ticket. Choose where, how and when; the ticket says the sentence. The parts are luggage tags. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, T = U.trip, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), at = { to: 0, by: 0, at: 0 };
  const BADGE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M3 27l4-3 9 4 9-7L10 9l6-2 20 8 5-4q5-3 5 1-1 4-6 7L18 37l-6 1z"/><path class="p" d="M8 44h32" fill="none" stroke-width="4" stroke-linecap="round"/></svg>';
  const row = (g, q, v) => `<div class="tk-r"><p>${zh(q)} <span>${v}</span></p><div>${T[g].map(([w, m], i) => `<button type="button" data-g="${g}" data-i="${i}" aria-pressed="${at[g] === i}" title="${esc(m)}">${zh(w)}</button>`).join("")}</div></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi một chuyến Bắc Kinh sáu chặng."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "去北京！", vi: "Chuyến đi Bắc Kinh" },
    landing: () => `<div class="hl"><div class="hl-t"><div><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="tk"><div class="tk-s"></div><div class="tk-o"></div><p class="tk-l" aria-live="polite"></p></div></div>`,
    start(root) { const o = $(".tk-o", root), draw = () => { const a = [at.to, at.by, at.at], s = U.go(...a); $(".tk-s", root).innerHTML = U.scene(...a); o.innerHTML = row("to", "去哪儿？", "Đi đâu?") + row("by", "坐什么？", "Đi bằng gì?") + row("at", "几点到？", "Mấy giờ đến?"); $(".tk-l", root).innerHTML = `<button type="button" data-say="${s}">${zh(s)}</button><span class="vi">${esc(U.goVi(...a))}</span>`; };
      o.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; const { g, i } = b.dataset; at[g] = +i; draw(); K.say(U.go(at.to, at.by, at.at)); $(`[data-g="${g}"][data-i="${i}"]`, o).focus(); }); draw(); },
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-k"><img src="${img}" alt=""><div class="l-st"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "both", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["fill", "look", "pair", "strokes", "practice"] },
    parts: {
      /* two dishes on the table: this one, and also that one */
      both: () => `<section class="field on-main" data-part="both"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">你爱吃什么？</span> Chọn hai món</h3></div><div class="bo"></div><div class="bo-t" aria-live="polite"></div></div></section>`,
    },
    wire: {
      both(sec) { let two = [0, 2]; const draw = () => { $(".bo", sec).innerHTML = U.dishes.map(([w, m], i) => `<button type="button" data-f="${i}" aria-pressed="${two.includes(i)}">${U.food[i]}${zh(w)}<span>${esc(m)}</span></button>`).join(""); const s = two.length === 2 ? U.both(...two) : ""; $(".bo-t", sec).innerHTML = s ? `<button type="button" data-say="${s}">${zh(s)}</button><p>Tôi thích ăn ${esc(U.dishes[two[0]][1])}, cũng thích ăn ${esc(U.dishes[two[1]][1])}.</p>` : "<p>Chọn thêm một món nữa.</p>"; };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (!b) return; const i = +b.dataset.f; two = two.includes(i) ? two.filter((x) => x !== i) : [...two, i].slice(-2); draw(); if (two.length === 2) K.say(U.both(...two)); $(`[data-f="${i}"]`, sec).focus(); }); draw(); },
    },
  };
};
