/* HSK 3 Lesson 15: a page in two halves with one long river. Tap a place: the boat floats there and the people tell their opinion */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), Y = [.12, .2, .43, .51, .74, .82];
  const STONE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M4 24C3 12 12 6 22 6s15 8 14 17-8 13-17 12S5 33 4 24z"/><path class="l" d="M11 20q4-7 11-8" stroke-width="3.500" stroke-linecap="round"/></svg>';
  const river = (box) => { const bs = [...box.querySelectorAll("[data-pl]")], boat = $(".bo", box), wet = $(".wet", box); let at = .16, raf = 0;
    const put = (y) => { at = y; boat.style.top = `${y * 100}%`; boat.style.left = `${U.rx(y)}%`; wet.style.clipPath = `inset(0 0 ${100 - y * 100}% 0)`; };
    const go = (to) => { cancelAnimationFrame(raf); if (matchMedia("(prefers-reduced-motion: reduce)").matches) return put(to); const from = at, t0 = performance.now(), d = 500 + Math.abs(to - from) * 1500; const f = (t) => { const k = Math.min(1, (t - t0) / d), e = k * k * (3 - 2 * k); put(from + (to - from) * e); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    const tell = (z, v) => { $(".hr-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-pl]"); if (!b) return; const i = +b.dataset.pl; bs.forEach((x) => x.setAttribute("aria-pressed", x === b)); go(Y[i]); tell(U.view(U.places[i]), U.places[i][3]); K.say(U.view(U.places[i])); });
    put(.16); tell("你想去哪儿？", "Bạn muốn đi đâu?"); };
  const panel = `<div class="hr-s" aria-live="polite"></div>`;
  const map = `<div class="hr-m" role="group" aria-label="Những nơi bên sông">${U.river(75)}<div class="wet">${U.river(75)}</div>${U.places.map((p, i) => `<button type="button" class="pl pl-${i % 2}" style="top:${Y[i] * 100}%" data-pl="${i}" aria-pressed="false">${U.spot(p[4])}<b>${zh(p[0])}</b></button>`).join("")}<span class="bo">${U.boat}</span></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi bước qua sáu hòn đá sang bờ bên kia."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: STONE, walk: { zh: "过河", vi: "Qua sông" },
    landing: () => `<div class="hr"><div class="hr-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div>${panel}</div>${map}</div>`,
    start: (root) => river($(".hr", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><div class="l-p"><img src="${img}" alt=""></div><div class="l-r">${U.river(160)}</div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "river", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { river: () => `<section class="field" data-part="river"><div class="hr is-in">${panel}${map}</div></section>` },
    wire: { river: (s) => river($(".hr", s)) },
  };
};
