/* HSK 3 Lesson 5: point the camera, take the photo, read what has just come along. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const PIC = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M5 5h38v38H5z"/><path class="p" d="M9 9h30v24H9z"/><path class="l" d="M9 33l10-14 8 9 5-5 7 10z"/><circle class="c" cx="31" cy="16" r="4"/></svg>';
  const cam = (box) => { let at = 2; const draw = (say) => { const s = U.spots[at];
      if (!$(".vf", box)) $(".ca-v", box).innerHTML = U.hill(at); $(".vf", box).style.transform = `translate(${s[3]}px,${s[4]}px)`;
      $(".ca-p", box).innerHTML = `<div class="pp${say ? " is-new" : ""}">${U.shot(at)}<button type="button" data-say="${s[1]}">${zh(s[1])}</button><p>${esc(s[2])}</p></div>`;
      $(".ca-b", box).innerHTML = U.spots.map((d, i) => `<button type="button" data-spot="${i}" aria-pressed="${i === at}">${zh(d[0])}</button>`).join(""); if (say) K.say(s[1]); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-spot]"); if (!b) return; at = +b.dataset.spot; draw(true); $(`[data-spot="${at}"]`, box).focus({ preventScroll: true }); }); draw(); };
  const scene = '<div class="ca-v"></div><div class="ca-p" aria-live="polite"></div><div class="ca-b" role="group" aria-label="Chọn chỗ để chụp"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi chụp đủ sáu tấm ảnh."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PIC, walk: { zh: "爬山拍照", vi: "Một buổi leo núi chụp ảnh" },
    landing: () => `<div class="ca"><div class="ca-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => cam($(".ca", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-b"><img src="${img}" alt=""><i></i></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "grammar", "words", "strokes", "practice"], 3: ["words", "talk", "grammar", "cam", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { cam: () => `<section class="field" data-part="cam"><div class="ca is-in">${scene}</div></section>` },
    wire: { cam: (s) => cam($(".ca", s)) },
  };
};
