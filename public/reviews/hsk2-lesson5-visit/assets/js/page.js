/* HSK 2 Lesson 5: a house cut open. Choose where you stand, call your friend; 来 or 去 depends on you. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const DOOR = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 3l21 18h-5v24H8V21H3z"/><path class="p" d="M18 45V27h12v18z"/><circle cx="27" cy="36" r="1.800" fill="#17330f"/></svg>';
  const house = (box) => { let s = 1, c = 2;
    const text = () => { const C = U.spots[s][1]; $(".hc-s", box).innerHTML = U.spots.map((x, i) => `<button type="button" data-spot="${i}" aria-pressed="${i === s}">${esc(x[0])}</button>`).join(""); $(".hc-w", box).innerHTML = C.map((x, i) => `<button type="button" data-call="${i}" aria-pressed="${i === c}">${zh(x[0])}</button>`).join(""); $(".hc-l", box).innerHTML = c < 0 ? "<p>Giờ gọi bạn đi!</p>" : `<button type="button" data-say="${U.call(C[c][0])}">${zh(U.call(C[c][0]))}</button><p>${esc(C[c][1])}</p>`; };
    const draw = () => { $(".hc-h", box).innerHTML = U.house(s, U.spots[s][1][Math.max(c, 0)][c < 0 ? 2 : 3]); text(); };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-spot]"), b = e.target.closest("[data-call]"); if (a) { s = +a.dataset.spot; c = -1; draw(); $(`button[data-spot="${s}"]`, box).focus(); } if (b) { c = +b.dataset.call; const x = U.spots[s][1][c]; text(); U.go(box, x[2], x[3]); K.say(U.call(x[0])); $(`[data-call="${c}"]`, box).focus(); } }); draw(); };
  const ctl = '<p class="hc-q">Mình đứng ở đâu?</p><div class="hc-s" role="group" aria-label="Chỗ mình đứng"></div><p class="hc-q">Gọi bạn áo xanh:</p><div class="hc-w" role="group" aria-label="Lời gọi"></div><div class="hc-l" aria-live="polite"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi làm khách một buổi."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: DOOR, walk: { zh: "去朋友家", vi: "Một buổi làm khách" },
    landing: () => `<div class="vl"><div class="vl-t"><h1>${rich(M.title)}</h1><div class="vl-g"><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div><div class="vl-b"><div class="hc-h"></div><div class="hc">${ctl}</div></div></div>`,
    start: (root) => house($(".vl-b", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["talk", "words", "house", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { house: () => `<section class="field on-main" data-part="house"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">来</span> hay <span lang="zh-CN">去</span>?</h3></div><div class="vl-b"><div class="hc-h"></div><div class="hc">${ctl}</div></div></div></section>` },
    wire: { house },
  };
};
