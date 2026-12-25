/* HSK 4 Lesson 10: one winter day, five cities. 往北走 slides the pictures one city north, the temperature drops ten degrees */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), T = U.trip, calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DISC = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const travel = (box) => { const [south, north] = box.querySelectorAll("[data-go-to]"), num = $(".nb-n", box), ps = [...box.querySelectorAll(".nb-p img")]; let at = 0, shown = T[0][1], t = 0;
    const count = (to) => { clearInterval(t); if (calm()) { shown = to; num.textContent = U.deg(to); return; } t = setInterval(() => { if (shown === to) return clearInterval(t); shown += to > shown ? 1 : -1; num.textContent = U.deg(shown); }, 70); };
    const go = (i, sound) => { at = i; const r = T[i]; box.style.setProperty("--i", i); box.style.setProperty("--c", r[4]); south.disabled = i === 0; north.disabled = i === T.length - 1; ps.forEach((m, k) => m.classList.toggle("is-here", k === i)); count(r[1]);
      $(".nb-s", box).innerHTML = `<button type="button" data-say="${esc(r[2])}">${zh(r[2])}</button><p>${esc(r[3])}</p>`; if (sound) K.say(r[2]); };
    south.onclick = () => go(at - 1, true); north.onclick = () => go(at + 1, true); go(0); };
  const pic = `<div class="nb-p" data-clip><div class="nb-r">${U.tripPics.map((n) => `<img src="${PCA_SRC(n)}" alt="">`).join("")}</div></div>`;
  const temp = `<p class="nb-n" aria-live="polite">${U.deg(T[0][1])}</p>`;
  const side = `<button type="button" class="nb-g" data-go-to="south"><i aria-hidden="true">‹</i>${zh("往南走")}</button><div class="nb-s" aria-live="polite"></div><button type="button" class="nb-g" data-go-to="north">${zh("往北走")}<i aria-hidden="true">›</i></button>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi lên tàu đi sáu ga."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô cam là câu đã làm đúng."] },
    },
    badge: DISC, walk: { zh: "坐火车去北方", vi: "Sáu ga lên phía bắc" },
    landing: () => `<div class="nb"><div class="nb-t"><div><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p></div>${temp}</div>${pic}<div class="nb-b">${side}</div><p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>`,
    start: (root) => travel($(".nb", root)),
    nav: (p) => `<b lang="zh-CN">${esc({ "lesson-1": "南方和北方", "lesson-2": "寒假去哪儿", "lesson-3": "花城和冰城", "lesson-4": "绿色生活" }[p.id] || p.zh)}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["trip", "words", "talk", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { trip: () => `<section class="field" data-part="trip"><div class="nb is-in"><div class="nb-t">${temp}</div>${pic}<div class="nb-b">${side}</div></div></section>` },
    wire: { trip: (s) => travel($(".nb", s)) },
  };
};
