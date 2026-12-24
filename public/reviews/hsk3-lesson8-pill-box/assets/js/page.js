/* HSK 3 Lesson 8: a pill box. Pick a medicine, tap a lid: 红色的药睡前吃 */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const PILL = '<svg class="flower" viewBox="0 0 48 32" aria-hidden="true"><rect class="o" x="2" y="5" width="44" height="22" rx="11"/><path class="p" d="M24 5h11a11 11 0 010 22H24z"/><path class="l" d="M12 11h9"/></svg>';
  const box = (root) => { const has = [[0, 0, 0], [0, 1, 1], [0, 1, 1], [0, 1, 1], [1, 0, 0]]; let p = 0, open = 4, last = [0, 4, 1];
    $(".pb-m", root).innerHTML = U.pills.map((x, i) => `<button type="button" data-pill="${i}">${U.pillIcon(i)}<span>${zh(x[0])}</span></button>`).join("");
    $(".pb-c", root).innerHTML = U.lids.map((x, i) => `<button type="button" data-lid="${i}" style="--c:${x[2]};--k:${x[3]}"><span class="cell"></span><b>${zh(x[0])}<small>${esc(x[1])}</small></b></button>`).join("");
    const draw = (say) => { const m = U.dose(...last); $(".pb-s", root).innerHTML = `<button type="button" data-say="${m[0]}">${zh(m[0])}</button><p>${esc(m[1])}</p>`;
      root.querySelectorAll("[data-pill]").forEach((b, i) => b.setAttribute("aria-pressed", i === p));
      root.querySelectorAll("[data-lid]").forEach((b, i) => { const key = has[i].join(""), c = b.firstChild; if (c.dataset.k !== key) { c.innerHTML = U.cell(i, has[i]); c.dataset.k = key; } requestAnimationFrame(() => b.classList.toggle("is-open", i === open)); }); if (say) K.say(m[0]); };
    root.addEventListener("click", (e) => { const a = e.target.closest("[data-pill]"), l = e.target.closest("[data-lid]"); if (a) { p = +a.dataset.pill; draw(); } if (l) { open = +l.dataset.lid; has[open][p] = 1 - has[open][p]; last = [p, open, has[open][p]]; draw(true); } }); draw(); };
  const scene = '<div class="pb-s" aria-live="polite"></div><div class="pb-m" role="group" aria-label="Chọn thuốc"></div><div class="pb-c" role="group" aria-label="Chạm vào nắp để bỏ thuốc vào hoặc lấy ra"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi theo Thiên Trung đến ngày ra viện."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PILL, walk: { zh: "天中出院了", vi: "Ngày Thiên Trung ra viện" },
    landing: () => `<div class="pb"><div class="pb-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => box($(".pb", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-card"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["words", "talk", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["words", "talk", "dose", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { dose: () => `<section class="field" data-part="dose"><div class="pb is-in">${scene}</div></section>` },
    wire: { dose: (s) => box($(".pb", s)) },
  };
};
