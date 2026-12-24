/* HSK 3 Lesson 17: six roads meet. Choose one: the big white arrow swings round to it */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const POST = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="t" d="M17 4h6v34h-6z"/><path class="o" d="M3 8h25l9 9-9 9H3z"/><path class="l" d="M10 17h15" stroke-width="4" stroke-linecap="round"/></svg>';
  const roads = (box) => { const f = $(".sx-f", box), bs = [...f.querySelectorAll("[data-road]")], aw = $(".sx-w", f), svg = $(".sx-l", f); let on = -1, angs = [];
    const draw = () => { const r = f.getBoundingClientRect(), a = aw.getBoundingClientRect(); if (!r.width) return; const px = aw.offsetLeft, py = aw.offsetTop; svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`); const w = Math.min(76, r.width * .1);
      angs = bs.map((b) => { const x = b.offsetLeft + b.offsetWidth / 2, y = b.offsetTop + b.offsetHeight * .42; return [x, y, Math.atan2(x - px, py - y) * 180 / Math.PI]; });
      svg.innerHTML = angs.map(([x, y], i) => `<path d="M${px} ${py}L${x} ${y}" stroke="${i === on ? "#ffe45c" : "#ffc48a"}" stroke-width="${w}" stroke-linecap="round"/>`).join("") + angs.map(([x, y]) => `<path d="M${px} ${py}L${x} ${y}" stroke="#fff" stroke-width="5" stroke-dasharray="18 20"/>`).join(""); };
    const tell = (z, v) => { $(".sx-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-road]"); if (!b) return; on = +b.dataset.road; bs.forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); aw.style.rotate = `${angs[on][2]}deg`; tell(U.roads[on][1], U.roads[on][2]); K.say(U.roads[on][1]); });
    tell("你想向哪边走？", "Bạn muốn đi hướng nào?"); draw(); new ResizeObserver(draw).observe(f); };
  const panel = `<div class="sx-s" aria-live="polite"></div>`;
  const fan = `<div class="sx-f" role="group" aria-label="Sáu con đường"><svg class="sx-l" fill="none" aria-hidden="true"></svg><span class="sx-w">${U.arrow}</span>${U.roads.map((r, i) => `<button type="button" class="rd rd-${i}" data-road="${i}" aria-pressed="false"><i>${U.sign(r[3])}</i><b>${zh(r[0])}</b></button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi mở đủ sáu con đường."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: POST, walk: { zh: "六条路", vi: "Sáu con đường" },
    landing: () => `<div class="sx"><div class="sx-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div>${fan}<div class="sx-g"><a class="${btn.m}" href="#lesson-1">Vào bài học</a>${panel}<a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>`,
    start: (root) => roads($(".sx", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "roads", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { roads: () => `<section class="field" data-part="roads"><div class="sx is-in">${fan}${panel}</div></section>` },
    wire: { roads: (s) => roads($(".sx", s)) },
  };
};
