/* HSK 4B Lesson 17: a giant sports watch. Each healthy act lights one part of the ring */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const RING = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><circle class="t" cx="20" cy="20" r="14" fill="none"/><path class="o" d="M20 28c-7-5-9-8-9-11 0-3 2-5 4-5 2 0 4 1 5 3 1-2 3-3 5-3 2 0 4 2 4 5 0 3-2 6-9 11z"/></svg>';
  const watch = (box) => { const bs = [...box.querySelectorAll("[data-k]")], s = $(".sw-s", box), w = $(".sw-w", box), lit = [];
    const tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${zh(z)}</button><p>${esc(v)}</p>`; };
    bs.forEach((b, i) => { b.onclick = () => { const full = lit.length === 6; if (!lit.includes(i)) lit.push(i); w.innerHTML = U.watch(lit, i); w.classList.toggle("is-full", lit.length === 6); b.classList.add("is-got"); bs.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); const r = U.ring[i]; tell(r[1], lit.length === 6 && !full ? `${r[2]} Vòng khép kín rồi!` : r[2]); K.say(r[1]); }; });
    w.innerHTML = U.watch([], null); tell("今天你运动了吗？", "Hôm nay bạn vận động chưa? Chạm vào từng việc."); };
  const face = `<div class="sw-w"></div>`, acts = `<div class="sw-j" role="group" aria-label="Sáu việc cho một ngày khoẻ">${U.ring.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div>`, say = `<div class="sw-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi hết sáu chặng tập luyện."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: RING, walk: { zh: "六步变健康", vi: "Sáu chặng khoẻ hơn" },
    landing: () => `<div class="sw"><div class="sw-l"><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p>${say}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${face}${acts}</div>`,
    start: (root) => watch($(".sw", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><figure><img src="${img}" alt=""></figure></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "ring", "words", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { ring: () => `<section class="field" data-part="ring"><div class="sw is-in">${face}<div>${acts}${say}</div></div></section>` },
    wire: { ring: (s) => watch($(".sw", s)) },
  };
};
