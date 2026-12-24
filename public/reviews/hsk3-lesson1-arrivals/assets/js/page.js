/* HSK 3 Lesson 1: the arrivals hall. Each clue makes the crowd step back until one traveller is left. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const SIGN = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="l" d="M14 2v12M34 2v12" stroke-width="3"/><rect class="o" x="3" y="12" width="42" height="28" rx="6"/><path class="p" d="M12 24h14v-6l11 8-11 8v-6H12z"/></svg>';
  const hall = (box) => { let t = -1, h = -1;
    const draw = (say) => { const s = U.who(t, h);
      $(".hl-c", box).innerHTML = U.crowd(t, h, "button");
      $(".hl-t", box).innerHTML = U.tops.map((x, i) => `<button type="button" data-top="${i}" aria-pressed="${i === t}"><i style="background:${x[2]}"></i>${zh(`${x[0]}衣服`)}</button>`).join("");
      $(".hl-h", box).innerHTML = U.hairs.map((x, i) => `<button type="button" data-hair="${i}" aria-pressed="${i === h}">${zh(`${x[0]}头发`)}</button>`).join("");
      $(".hl-s", box).innerHTML = `<button type="button" data-say="${s.zh}">${s.parts.map((x) => `<span>${zh(x)}</span>`).join("")}</button><p>${esc(s.vi)}</p>`; if (say) K.say(s.zh); };
    box.addEventListener("click", (e) => { const g = (a) => e.target.closest(`[data-${a}]`), a = g("top"), b = g("hair"), c = g("man"); if (!a && !b && !c) return;
      if (a) t = t === +a.dataset.top ? -1 : +a.dataset.top; if (b) h = h === +b.dataset.hair ? -1 : +b.dataset.hair; if (c) [t, h] = c.dataset.man.split("-").map(Number); draw(true);
      $(a ? `[data-top="${a.dataset.top}"]` : b ? `[data-hair="${b.dataset.hair}"]` : `[data-man="${c.dataset.man}"]`, box).focus({ preventScroll: true }); }); draw(); };
  const inner = '<div class="hl-s" aria-live="polite"></div><div class="hl-k"><div class="hl-t" role="group" aria-label="Màu áo"></div><div class="hl-h" role="group" aria-label="Mái tóc"></div></div><div class="hl-c" role="group" aria-label="Đám đông"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi từ tấm ảnh ở nhà đến cửa ra sân bay."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SIGN, walk: { zh: "接人", vi: "Đi đón bạn" },
    landing: () => `<div class="hl"><div class="hl-top"><h1>${rich(M.title)}</h1><div><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div>${inner}</div>`,
    start: (root) => hall($(".hl", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["words", "talk", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "hall", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { hall: () => `<section class="field" data-part="hall"><div class="hl is-in"><div class="h3"><h3>Người nào là bạn mình?</h3></div>${inner}</div></section>` },
    wire: { hall: (s) => hall($(".hl", s)) },
  };
};
