/* HSK 4 Lesson 9: one picture in two halves. Choose a meeting: the halves slide together and fit */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), T = U.meets;
  const DISC = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const halves = (i) => `<div class="yu-h">${U.half(i, 0)}</div><div class="yu-h">${U.half(i, 1)}</div>`;
  const meet = (box) => { const st = $(".yu-p", box), bs = [...box.querySelectorAll("[data-k]")]; let t = 0;
    bs.forEach((b, k) => { b.onclick = () => { clearTimeout(t); const r = T[k], first = st.classList.contains("is-met"); bs.forEach((x, j) => x.setAttribute("aria-pressed", j === k)); st.classList.remove("is-met");
      const join = () => { st.innerHTML = halves(k); void st.offsetWidth; st.classList.add("is-met"); $(".yu-s", box).innerHTML = `<button type="button" data-say="${esc(r[1])}">${zh(r[1])}</button><p>${esc(r[2])}</p>`; K.say(r[1]); };
      if (first && !matchMedia("(prefers-reduced-motion: reduce)").matches) t = setTimeout(join, 650); else join(); }; }); };
  const pic = `<div class="yu-p">${halves(0)}</div>`;
  const side = `<div class="yu-s" aria-live="polite"><p class="ln">${esc(M.line)}</p></div><div class="yu-k" role="group" aria-label="Năm lần gặp gỡ">${T.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div>`;
  const [a, b] = M.title.split("，");
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đưa hai người bạn đến gần nhau."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô đỏ là câu đã làm đúng."] },
    },
    badge: DISC, walk: { zh: "越走越近", vi: "Gặp nhau giữa đường" },
    landing: () => `<div class="yu"><h1><span>${rich(`${a}，`)}</span><span>${rich(b)}</span></h1>${pic}<div class="yu-b">${side}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div></div>`,
    start: (root) => meet($(".yu", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["meet", "words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { meet: () => `<section class="field" data-part="meet"><div class="yu is-in">${pic}<div class="yu-b">${side}</div></div></section>` },
    wire: { meet: (s) => meet($(".yu", s)) },
  };
};
