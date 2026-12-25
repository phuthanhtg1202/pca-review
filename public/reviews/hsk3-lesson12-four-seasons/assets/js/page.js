/* HSK 3 Lesson 12: one tree stands behind the page. Turn the season, start the wind, the rain or the snow */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const LEAF = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const year = (box, s0) => { let s = s0, k = -1; const draw = (m, say) => { $(".yr-c", box).innerHTML = U.tree(s, k); box.dataset.season = s; box.classList.toggle("is-dark", k === 1 || k === 2);
      box.querySelectorAll("[data-season-pick]").forEach((b, i) => b.setAttribute("aria-pressed", i === s)); box.querySelectorAll("[data-sky]").forEach((b, i) => b.setAttribute("aria-pressed", i === k));
      $(".yr-s", box).innerHTML = `<button type="button" data-say="${m[1]}">${zh(m[1])}</button><p>${esc(m[2])}</p>`; if (say) K.say(m[1]); };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-season-pick]"), b = e.target.closest("[data-sky]"); if (a) { s = +a.dataset.seasonPick; k = -1; draw(U.seasons[s], true); } if (b) { k = +b.dataset.sky; if (k === 2) s = 3; draw(U.skies[k], true); } }); draw(U.seasons[s]); };
  const scene = `<div class="yr-c"></div><div class="yr-s" aria-live="polite"></div><div class="yr-k"><div role="group" aria-label="Chọn mùa">${U.seasons.map((x, i) => `<button type="button" data-season-pick="${i}">${zh(x[0])}</button>`).join("")}</div><div class="is-sky" role="group" aria-label="Chọn thời tiết">${U.skies.map((x, i) => `<button type="button" data-sky="${i}">${zh(x[0])}</button>`).join("")}</div></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi nhặt đủ sáu chiếc lá."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: LEAF, walk: { zh: "天气变化真快", vi: "Một ngày trời thay đổi" },
    landing: () => `<div class="yr"><div class="yr-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => year($(".yr", root), 2),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "year", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { year: () => `<section class="field" data-part="year"><div class="yr is-in">${scene}</div></section>` },
    wire: { year: (s) => year($(".yr", s), 0) },
  };
};
