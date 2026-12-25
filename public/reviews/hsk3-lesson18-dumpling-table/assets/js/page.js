/* HSK 3 Lesson 18: tap the round dough, it folds and lands in the steamer, and the count goes 两三个, 三四个 … */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const DUMP = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const DOUGH = `<span class="dz-a">${PCA_PIC("d-mianpi", 400, 400)}</span><span class="dz-b">${PCA_PIC("d-jiaozi", 400, 400)}</span>`;
  const table = (box) => { let n = 0, t = 0; const st = $(".dz-t", box), d = $(".dz-d", box);
    const tell = (z, v) => { $(".dz-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    const land = () => { t = 0; d.classList.remove("is-fold"); n = n > 8 ? 1 : n + 1; st.innerHTML = U.steam(n); const r = U.tray[n - 1]; tell(r[1], r[2]); K.say(r[1]); };
    d.addEventListener("click", () => { if (t) { clearTimeout(t); land(); return; } d.classList.add("is-fold"); t = setTimeout(land, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 520); });
    st.innerHTML = U.steam(0); tell("我们一起包饺子吧！", "Mình cùng gói sủi cảo nhé!"); };
  const scene = () => `<div class="dz-p"><span class="dz-t"></span><button type="button" class="dz-d" aria-label="Gói một chiếc sủi cảo">${DOUGH}</button></div>`, panel = `<div class="dz-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi gói đủ sáu chiếc bánh."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: DUMP, walk: { zh: "六个饺子", vi: "Sáu chiếc sủi cảo" },
    landing: () => `<div class="dz"><div class="dz-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p>${panel}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${scene()}</div>`,
    start: (root) => table($(".dz", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><div class="l-p"><img src="${img}" alt=""></div></header>`,
    order: { 1: ["talk", "words", "grammar", "table", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { table: () => `<section class="field" data-part="table"><div class="dz is-in"><div class="dz-a">${panel}</div>${scene()}</div></section>` },
    wire: { table: (s) => table($(".dz", s)) },
  };
};
