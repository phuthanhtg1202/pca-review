/* HSK 4 Lesson 4: a metro line past six small acts of help. Tap a station: the train rides along the line to it */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const HEART = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M20 36C6 26 2 19 2 13A9 9 0 0 1 20 9a9 9 0 0 1 18 4c0 6-4 13-18 23z"/><path class="t" d="M12 20l6 6 11-12" fill="none"/></svg>';
  const metro = (box) => { const f = $(".ml-m", box), bs = [...f.querySelectorAll("[data-st]")], line = f.querySelector(".l1"), tr = f.querySelector(".tr"), len = line.getTotalLength();
    const pos = U.dots.map(([x, y]) => { let best = 0, d = 1e9; for (let s = 0; s <= len; s += 6) { const p = line.getPointAtLength(s), q = Math.hypot(p.x - x, p.y - y); if (q < d) { d = q; best = s; } } return best; });
    let at = 20, run = 0; const put = (s) => { const a = line.getPointAtLength(Math.max(0, s - 2)), b = line.getPointAtLength(Math.min(len, s + 2)); tr.setAttribute("transform", `translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI})`); };
    const ride = (to) => { const from = at, t0 = performance.now(), me = ++run, T = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 500 + Math.abs(to - from) * .8; const tick = (t) => { if (me !== run) return; const k = Math.min(1, (t - t0) / T), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; at = from + (to - from) * e; put(at); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
    const tell = (z, v) => { $(".ml-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    const go = (i) => { f.querySelectorAll(".st").forEach((g, k) => g.classList.toggle("is-on", k === i)); bs.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); ride(pos[i]); const r = U.stops6[i]; tell(r[1], r[2]); K.say(r[1]); };
    f.addEventListener("click", (e) => { const b = e.target.closest("[data-st]"), g = e.target.closest(".st"); if (b) go(+b.dataset.st); else if (g) go(+g.dataset.s); });
    put(at); tell("你要去哪儿？", "Bạn muốn đi đâu? Chạm vào một ga."); };
  const map = `<div class="ml-m" role="group" aria-label="Sáu ga trên tuyến">${U.map()}${U.stops6.map((r, i) => `<button type="button" data-st="${i}" aria-pressed="false" class="s${i}">${zh(r[0])}</button>`).join("")}</div>`, panel = `<div class="ml-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi một tuyến sáu ga."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: HEART, walk: { zh: "帮助六个人", vi: "Giúp sáu người" },
    landing: () => `<div class="ml">${map}<div class="ml-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div><div class="ml-b">${panel}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div></div>`,
    start: (root) => metro($(".ml", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "metro", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { metro: () => `<section class="field" data-part="metro"><div class="ml is-in">${map}${panel}</div></section>` },
    wire: { metro: (s) => metro($(".ml", s)) },
  };
};
