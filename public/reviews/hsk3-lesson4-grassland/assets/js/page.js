/* HSK 3 Lesson 4: a tent hotel on the grassland. What is out there tonight? */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const SHEEP = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const night = (box) => { let s = [1, 0, 0, 1]; const draw = (say) => { const w = U.see(s);
      $(".gl-s", box).innerHTML = `<button type="button" data-say="${w[0]}">${zh(w[0])}</button><p>${esc(w[1])}</p>`;
      const v = $(".gl-v", box); if (!v.firstChild) v.innerHTML = U.view(s); else v.querySelectorAll(".m, .a").forEach((g) => { const i = g.matches(".m") ? 3 : [...v.querySelectorAll(".a")].indexOf(g); g.classList.toggle("is-away", !s[i]); });
      $(".gl-b", box).innerHTML = U.out.map((o, i) => `<button type="button" data-out="${i}" aria-pressed="${!!s[i]}"><b>${zh(o[0])}</b><span>${o[1]}</span></button>`).join(""); if (say) K.say(w[0]); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-out]"); if (!b) return; const i = +b.dataset.out; s[i] = s[i] ? 0 : 1; draw(true); $(`[data-out="${i}"]`, box).focus({ preventScroll: true }); }); draw(); };
  const scene = `<div class="gl-t"><p class="q">${zh("外面有什么？")}</p><div class="gl-s" aria-live="polite"></div></div><div class="gl-v"></div><div class="gl-b" role="group" aria-label="Có gì ngoài kia"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi gọi đủ sáu con cừu về lều."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SHEEP, walk: { zh: "去草原", vi: "Chuyến đi thảo nguyên" },
    landing: () => `<div class="gl"><div class="gl-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => night($(".gl", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "night", "strokes", "practice"], 4: ["words", "talk", "fill", "look", "pair", "strokes", "practice"] },
    parts: { night: () => `<section class="field" data-part="night"><div class="gl is-in">${scene}</div></section>` },
    wire: { night: (s) => night($(".gl", s)) },
  };
};
