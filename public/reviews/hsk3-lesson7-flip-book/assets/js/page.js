/* HSK 3 Lesson 7: a mix-and-match flip book. Top strip = the action, bottom strip = the pose: 站着吃西瓜 */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const SLICE = '<svg class="flower" viewBox="0 0 48 40" aria-hidden="true"><path class="o" d="M2 8a22 22 0 0044 0z"/><path class="l" d="M6 8a18 18 0 0036 0z"/><path class="p" d="M9 8a15 15 0 0030 0z"/><path class="c" d="M17 12h3v5h-3zM28 12h3v5h-3zM23 16h3v5h-3z"/></svg>';
  const book = (box) => { let a = 0, w = 0; const st = (top) => $(top ? ".flp-t" : ".flp-l", box);
    const opts = (top) => (top ? U.acts : U.ways).map((x, i) => `<button type="button" data-${top ? "act" : "way"}="${i}" aria-pressed="${i === (top ? a : w)}">${zh(x[0])}</button>`).join("");
    const text = (say) => { const m = U.mix(a, w); $(".flp-s", box).innerHTML = `<button type="button" data-say="${m[0]}">${zh(m[0])}</button><p>${esc(m[1])}</p>`; if (say) K.say(m[0]); };
    const page = (top, old) => { const s = st(top); $(".flp-p", s).innerHTML = U.strip(top, top ? a : w); if (old !== undefined) { const o = document.createElement("div"); o.className = "flp-p is-off"; o.innerHTML = U.strip(top, old); s.append(o); o.addEventListener("animationend", () => o.remove()); setTimeout(() => o.remove(), 900); } s.querySelectorAll("[aria-pressed]").forEach((b, i) => b.setAttribute("aria-pressed", i === (top ? a : w))); };
    $(".flp-k", box).innerHTML = `<div class="flp-t"><div class="flp-p"></div><div class="flp-o" role="group" aria-label="Đang làm gì">${opts(1)}</div></div><div class="flp-l"><div class="flp-p"></div><div class="flp-o" role="group" aria-label="Dáng thế nào">${opts(0)}</div></div>`; page(1); page(0); text();
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-act], [data-way]"), p = e.target.closest(".flp-p"); if (!b && !p) return; const top = b ? b.dataset.act !== undefined : !!p.closest(".flp-t"), old = top ? a : w, n = (top ? U.acts : U.ways).length, v = b ? +(top ? b.dataset.act : b.dataset.way) : (old + 1) % n; if (top) a = v; else w = v; if (v !== old) page(top, old); text(true); }); };
  const scene = '<div class="flp-s" aria-live="polite"></div><div class="flp-k"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi mua sắm một ngày."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SLICE, walk: { zh: "去买东西", vi: "Một ngày mua sắm" },
    landing: () => `<div class="flp"><div class="flp-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => book($(".flp", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["talk", "words", "grammar", "flip", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { flip: () => `<section class="field" data-part="flip"><div class="flp is-in">${scene}</div></section>` },
    wire: { flip: (s) => book($(".flp", s)) },
  };
};
