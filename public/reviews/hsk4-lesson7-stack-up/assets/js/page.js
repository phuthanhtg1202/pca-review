/* HSK 4 Lesson 7: a building site. Tap a block: the crane sets it on the tower and the worker stands higher */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const HAT = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M3 28C3 12 11 6 20 6s17 6 17 22z"/><path class="o" d="M1 29h38v5H1z"/><path class="t" d="M12 21l6 5 10-11" fill="none"/></svg>';
  const site = (box) => { const bs = [...box.querySelectorAll("[data-k]")], bl = [...box.querySelectorAll(".bk")];
    const go = (i, quiet) => { const n = i + 1; bl.forEach((g, k) => g.classList.toggle("is-in", k <= i)); bs.forEach((b, k) => { b.setAttribute("aria-pressed", k === i); b.classList.toggle("is-in", k <= i); });
      $(".man", box).style.transform = `translateY(${-n * 74}px)`; $(".hook", box).style.transform = `translateY(${Math.max(0, 386 - n * 74)}px)`;
      if (quiet) return; const r = U.blocks6[i]; $(".cr-s", box).innerHTML = `<button type="button" data-say="${esc(r[1])}">${zh(r[1])}</button><p>${esc(r[2])}</p>`; K.say(r[1]); };
    bs.forEach((b, k) => { b.onclick = () => go(k); }); bl.forEach((g, k) => { g.onclick = () => go(k); }); go(-1, true); $(".cr-s", box).innerHTML = `<button type="button" data-say="你想先学什么？">${zh("你想先学什么？")}</button><p>Bạn muốn học gì trước? Chạm vào một khối.</p>`; };
  const pic = `<div class="cr-p">${U.site()}</div>`, side = `<div class="cr-s" aria-live="polite"></div><div class="cr-k" role="group" aria-label="Sáu khối từ dưới lên">${U.blocks6.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi xây sáu tầng."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: HAT, walk: { zh: "上班第一天", vi: "Xây sáu tầng" },
    landing: () => `<div class="cr"><div class="cr-l"><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p>${side}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${pic}</div>`,
    start: (root) => site($(".cr", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["site", "words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { site: () => `<section class="field" data-part="site"><div class="cr is-in"><div class="cr-l">${side}</div>${pic}</div></section>` },
    wire: { site: (s) => site($(".cr", s)) },
  };
};
