/* HSK 4B Lesson 18: a room-high 3D printer. Pick a technology on the panel and its picture comes up layer by layer */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const CUBE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const lab = (box) => { const bs = [...box.querySelectorAll("[data-k]")], s = $(".pr-s", box), m = $(".pr-m", box);
    const tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${rich(z)}</button><p>${esc(v)}</p>`; };
    bs.forEach((b, i) => { b.onclick = () => { m.innerHTML = U.printer(i); bs.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); tell(U.print[i][1], U.print[i][2]); K.say(U.print[i][1]); }; });
    m.innerHTML = U.printer(null); tell("你想打印什么？", "Bạn muốn in gì? Bấm một nút trên máy."); };
  const machine = `<div class="pr-m"></div>`, panel = `<div class="pr-j" role="group" aria-label="Sáu món để in">${U.print.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div>`, say = `<div class="pr-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi qua một ngày dùng công nghệ."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: CUBE, walk: { zh: "科技的一天", vi: "Một ngày dùng công nghệ" },
    landing: () => `<div class="pr"><div class="pr-l"><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p><p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${machine}${say}${panel}</div>`,
    start: (root) => lab($(".pr", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><figure><img src="${img}" alt=""></figure><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "lab", "grammar", "words", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { lab: () => `<section class="field" data-part="lab"><div class="pr is-in">${machine}${say}${panel}</div></section>` },
    wire: { lab: (s) => lab($(".pr", s)) },
  };
};
