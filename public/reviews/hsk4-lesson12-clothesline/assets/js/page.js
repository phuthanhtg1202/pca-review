/* HSK 4B Lesson 12: a clothesline against the sky, one garment for every person at home. Tap one: it swings and tells about its owner */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const PEG = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="t" d="M2 13q18 8 36 0" fill="none"/><path class="o" d="M13 4h6v32l-7-3zM21 4h6l1 29-7 3z"/></svg>';
  const line = (box) => { const gs = [...box.querySelectorAll("[data-k]")], s = $(".cl-s", box), tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${zh(z)}</button><p>${esc(v)}</p>`; };
    gs.forEach((b, i) => { b.onclick = () => { gs.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); const r = U.line6[i]; tell(r[1], r[2]); K.say(r[1]); }; });
    tell("这是谁的衣服？", "Đây là quần áo của ai? Chạm vào một món trên dây."); };
  const rope = `<div class="cl-l" role="group" aria-label="Sáu món đồ trên dây phơi"><svg class="rope" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q500 78 1000 8" vector-effect="non-scaling-stroke"/></svg>${U.line6.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${U.garment(i)}<span>${zh(r[0])}</span></button>`).join("")}</div>`, say = `<div class="cl-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi phơi đủ sáu chiếc cho cả nhà."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PEG, walk: { zh: "一家人的衣服", vi: "Quần áo cả nhà" },
    landing: () => `<div class="cl">${rope}<div class="cl-t"><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p><p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${say}</div>`,
    start: (root) => line($(".cl", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><figure><img src="${img}" alt=""></figure><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "line", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { line: () => `<section class="field" data-part="line"><div class="cl is-in">${rope}${say}</div></section>` },
    wire: { line: (s) => line($(".cl", s)) },
  };
};
