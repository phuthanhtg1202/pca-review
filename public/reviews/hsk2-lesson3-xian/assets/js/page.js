/* HSK 2 Lesson 3: verbs are clay soldiers. Pick a verb, then a form; the twin steps out beside it. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const HEAD = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M8 24Q6 6 24 6q3-7 9-4 4 3 0 8 9 5 7 16-2 18-16 20Q10 44 8 24z"/><path class="p" d="M12 24q2-9 12-9t12 9q-1 14-12 17-11-3-12-17z"/><path d="M17 25h4M27 25h4M20 34q4-3 8 0" stroke="#2a120a" stroke-width="2.500" fill="none" stroke-linecap="round"/></svg>';
  /* one army machine, used on the landing and in lesson 2 */
  const machine = (box) => { let v = 1, f = 2;
    const draw = (say) => { const V = U.verbs[v], F = V[2][f]; box.querySelector(".ar-v").innerHTML = U.verbs.map((x, i) => `<button type="button" data-verb="${i}" aria-pressed="${i === v}">${zh(x[0])}<small>${esc(x[1])}</small></button>`).join(""); box.querySelector(".ar-f").innerHTML = V[2].map((x, i) => `<button type="button" data-form="${i}" aria-pressed="${i === f}">${zh(x[0].replaceAll(" ", ""))}</button>`).join(""); box.querySelector(".ar-s").innerHTML = U.army(F[0]); box.querySelector(".ar-l").innerHTML = `<button type="button" data-say="${F[1]}">${zh(F[1])}</button><p>${esc(F[2])}</p>`; if (say) K.say(F[1]); };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-verb]"), b = e.target.closest("[data-form]"); if (a) { v = +a.dataset.verb; f = Math.min(f, U.verbs[v][2].length - 1); draw(true); box.querySelector(`[data-verb="${v}"]`).focus(); } if (b) { f = +b.dataset.form; draw(true); box.querySelector(`[data-form="${f}"]`).focus(); } }); draw(); };
  const parts = '<div class="ar-v" role="group" aria-label="Động từ"></div><div class="ar-f" role="group" aria-label="Dạng lặp"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi từ bữa cơm tối đến chuyến đi Tây An."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: HEAD, walk: { zh: "去西安", vi: "Đường đến Tây An" },
    landing: () => `<div class="xl"><div class="ar-s"></div><div class="xl-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div>${parts}<div class="ar-l" aria-live="polite"></div></div></div>`,
    start: (root) => machine($(".xl", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "army", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { army: () => `<section class="field on-main" data-part="army"><div class="wrap ar"><div><div class="h3"><h3>Xếp hàng động từ</h3></div><p class="lead">Chọn động từ, rồi chọn cách lặp. Đọc theo.</p>${parts}<div class="ar-l" aria-live="polite"></div></div><div class="ar-s"></div></div></section>` },
    wire: { army: (sec) => machine(sec) },
  };
};
