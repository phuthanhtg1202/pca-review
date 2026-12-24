/* HSK 3 Lesson 6: a window seat. Turn speed, passengers and weather up or down: 越来越 … */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const WIN = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M8 6h32q6 0 6 6v24q0 6-6 6H8q-6 0-6-6V12q0-6 6-6z"/><path class="p" d="M6 32q18-10 36 0v2q0 4-4 4H10q-4 0-4-4z"/><circle class="c" cx="32" cy="17" r="5"/></svg>';
  const ride = (box) => { const a = [1, 1, 2]; let last = [0, 1]; const draw = (say) => { const w = U.grow(...last);
      $(".rd-s", box).innerHTML = `<button type="button" data-say="${w[0]}">${zh(w[0])}</button><p>${esc(w[1])}</p>`;
      $(".rd-v", box).innerHTML = U.cabin(a); $(".rd-v", box).classList.toggle("is-run", !!say);
      $(".rd-b", box).innerHTML = U.dials.map((d, i) => `<div><b>${d.vi}</b><button type="button" data-dial="${i},0" aria-label="${d.vi}: giảm"${a[i] ? "" : " disabled"}>${zh(d.down[0])}</button><i style="--n:${a[i]}"></i><button type="button" data-dial="${i},1" aria-label="${d.vi}: tăng"${a[i] < 4 ? "" : " disabled"}>${zh(d.up[0])}</button></div>`).join(""); if (say) K.say(w[0]); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-dial]"); if (!b) return; const [i, up] = b.dataset.dial.split(",").map(Number); a[i] += up ? 1 : -1; last = [i, up]; draw(true); ($(`[data-dial="${i},${up}"]:not(:disabled)`, box) || $(`[data-dial="${i},${1 - up}"]`, box)).focus({ preventScroll: true }); }); draw(); };
  const scene = '<div class="rd-s" aria-live="polite"></div><div class="rd-v"></div><div class="rd-b" role="group" aria-label="Tăng hoặc giảm"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi thắp sáng đủ sáu ô cửa toa tàu."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: WIN, walk: { zh: "去上海", vi: "Chuyến tàu đi Thượng Hải" },
    landing: () => `<div class="rd"><div class="rd-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => ride($(".rd", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-b"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["words", "talk", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "ride", "grammar", "words", "strokes", "practice"], 4: ["words", "talk", "fill", "look", "pair", "strokes", "practice"] },
    parts: { ride: () => `<section class="field" data-part="ride"><div class="rd is-in">${scene}</div></section>` },
    wire: { ride: (s) => ride($(".rd", s)) },
  };
};
