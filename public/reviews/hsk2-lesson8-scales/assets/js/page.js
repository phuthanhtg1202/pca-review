/* HSK 2 Lesson 8: the page is two halves with a brass scale between. Tap the side you prefer, 比 says it. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), [a1, a2] = M.title.split("，");
  const SCALE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M22 6h4v32h10v4H12v-4h10zM4 10l20-4 20 4v3L24 11 4 13z"/><path class="p" d="M1 26h16q-1 8-8 8t-8-8zM31 26h16q-1 8-8 8t-8-8z"/></svg>';
  const scale = (box) => { let t = 0, s = 0, more = 0;
    const say = () => K.say(U.cmp(t, s, more));
    const text = () => { const p = U.pairs[t]; $(".sl-t", box).innerHTML = U.pairs.map((x, i) => `<button type="button" data-topic="${i}" aria-pressed="${i === t}">${zh(x[0])}</button>`).join(""); [0, 1].forEach((i) => { const b = $(`[data-side="${i}"]`, box); b.setAttribute("aria-pressed", i === s); b.innerHTML = zh(p[1 + i]); }); const m = $(".sl-m", box); m.setAttribute("aria-pressed", !!more); $(".sl-z", box).innerHTML = `<button type="button" data-say="${U.cmp(t, s, more)}">${zh(U.cmp(t, s, more))}</button><p>${esc(U.cmpVi(t, s, more))}</p>`; };
    const draw = () => { $(".sl-c", box).innerHTML = U.scale(t, U.tip(s, more)); text(); };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-topic]"), b = e.target.closest("[data-side],[data-pan]"), m = e.target.closest(".sl-m"); if (a) { t = +a.dataset.topic; draw(); $(`[data-topic="${t}"]`, box).focus(); say(); } else if (b) { s = +(b.dataset.side || b.dataset.pan); text(); U.setTip(box, U.tip(s, more)); say(); } else if (m) { more ^= 1; text(); U.setTip(box, U.tip(s, more)); say(); } }); draw(); };
  const kit = `<div class="sl-c"></div><button type="button" class="sl-a" data-side="0"></button><button type="button" class="sl-b" data-side="1"></button><div class="sl-l"><div class="sl-z" aria-live="polite"></div><div class="sl-o"><div class="sl-t" role="group" aria-label="So sánh cái gì"></div><button type="button" class="sl-m">${zh("更")} còn hơn nữa</button></div></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi lại một buổi hẹn."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SCALE, walk: { zh: "过生日", vi: "Buổi hẹn sinh nhật" },
    landing: () => `<div class="sl"><h1><span>${rich(`${a1}，`)}</span><span>${rich(a2)}</span></h1><p class="sl-p">${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><div class="sl-k">${kit}</div></div>`,
    start: (root) => scale($(".sl-k", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2></div><img src="${img}" alt=""><div class="l-u"><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "scale", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "grammar", "words", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { scale: () => `<section class="field" data-part="scale"><div class="wrap"><div class="h3"><h3>Bạn thích bên nào hơn?</h3></div><div class="sl-k">${kit}</div></div></section>` },
    wire: { scale: (s) => scale($(".sl-k", s)) },
  };
};
