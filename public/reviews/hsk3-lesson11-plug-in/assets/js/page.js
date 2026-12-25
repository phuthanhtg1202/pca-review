/* HSK 3 Lesson 11: plug a clue into the big screen, the screen lights up and says 看来 */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const PLUG = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const desk = (box) => { const svg = $(".pg-w", box), scr = $(".pg-s", box), list = [...box.querySelectorAll("[data-clue]")]; let now = -1;
    const cable = () => { const b = $(".pg-b", box).getBoundingClientRect(), s = scr.getBoundingClientRect(); svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
      svg.innerHTML = list.map((k, i) => { const r = k.getBoundingClientRect(), wide = s.left > r.right - 4, on = i === now; const x = wide ? r.right - b.left - 2 : r.left - b.left + r.width / 2, y = wide ? r.top - b.top + r.height / 2 : r.top - b.top + 4;
        const X = wide ? s.left - b.left : s.left - b.left + s.width / 2, Y = wide ? s.bottom - b.top - 46 : s.bottom - b.top; const d = on ? (wide ? `M${x} ${y}C${x + 90} ${y} ${X - 110} ${Y} ${X + 4} ${Y}` : `M${x} ${y}C${x} ${y - 26} ${X} ${Y + 26} ${X} ${Y - 2}`) : wide ? `M${x} ${y}q26 0 30 16` : ""; return `<path class="${on ? "is-on" : ""}" pathLength="100" d="${d}"/>`; }).join(""); };
    const pick = (i, say) => { now = i; const c = U.clues[i]; list.forEach((k, n) => k.setAttribute("aria-pressed", n === i)); scr.classList.add("is-lit"); cable();
      $(".pg-i", box).innerHTML = U.pic(i); $(".pg-t", box).innerHTML = `<button type="button" data-say="${c[2]}">${zh(c[2])}</button><p>${esc(c[3])}</p>`; if (say) K.say(c[0] + c[2]); };
    box.addEventListener("click", (e) => { const k = e.target.closest("[data-clue]"); if (k) pick(+k.dataset.clue, true); });
    new ResizeObserver(cable).observe($(".pg-b", box)); cable(); };
  const scene = `<div class="pg-b"><svg class="pg-w" aria-hidden="true"></svg><div class="pg-l" role="group" aria-label="Chọn dấu hiệu">${U.clues.map((c, i) => `<button type="button" data-clue="${i}" aria-pressed="false">${zh(c[0])}<small>${esc(c[1])}</small></button>`).join("")}</div><div class="pg-s"><div class="pg-i"><svg class="cp" viewBox="0 0 200 150" aria-hidden="true"><path d="M100 30v44" stroke="#6b5580" stroke-width="11" stroke-linecap="round"/><path d="M70 48a42 42 0 1 0 60 0" fill="none" stroke="#6b5580" stroke-width="11" stroke-linecap="round"/></svg></div><div class="pg-t" aria-live="polite"><button type="button" data-say="什么都看不见！">${zh("什么都看不见！")}</button><p>Chẳng thấy gì cả!</p></div></div></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi cắm đủ sáu sợi dây cho buổi họp."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PLUG, walk: { zh: "接好了！", vi: "Chuẩn bị buổi họp" },
    landing: () => `<div class="pg"><div class="pg-a"><h1>${rich(M.title)}</h1><div><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div></div>${scene}</div>`,
    start: (root) => desk($(".pg", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-s"><img src="${img}" alt=""></div><h2>${esc(title)}</h2><p>${rich(text)}</p></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "plug", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { plug: () => `<section class="field" data-part="plug"><div class="pg is-in">${scene}</div></section>` },
    wire: { plug: (s) => desk($(".pg", s)) },
  };
};
