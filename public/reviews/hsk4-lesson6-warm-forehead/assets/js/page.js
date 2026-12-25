/* HSK 4 Lesson 6: a fever from morning to the next morning. Pick a moment: the mercury falls and the face gets better */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), num = (t) => t.toFixed(1).replace(".", ",");
  const PILL = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const fever = (box) => { const bs = [...box.querySelectorAll("[data-d]")];
    const go = (i, quiet) => { const r = U.day6[i]; box.dataset.s = i; bs.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); $(".hg", box).style.width = `${U.tx(r[1]) - 20}px`; $(".fv-f", box).innerHTML = U.face(i); $(".fv-n", box).textContent = `${num(r[1])} °C`; $(".fv-s", box).innerHTML = `<button type="button" data-say="${esc(r[2])}">${zh(r[2])}</button><p>${esc(r[3])}</p>`; if (!quiet) K.say(r[2]); };
    bs.forEach((b, k) => { b.onclick = () => go(k); }); go(0, true); };
  const s1 = `<div class="fv-f">${U.face()}</div><div class="fv-x"><p class="fv-n" aria-live="polite"></p><div class="fv-s"></div></div>`, s2 = `<div class="fv-t">${U.thermo(39.5)}</div><div class="fv-d" role="group" aria-label="Một ngày bị ốm">${U.day6.map((r, i) => `<button type="button" data-d="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi hạ sốt sáu nấc."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PILL, walk: { zh: "体温降下来", vi: "Hạ sốt sáu nấc" },
    landing: () => `<div class="fv"><div class="fv-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div>${s1}${s2}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>`,
    start: (root) => fever($(".fv", root)),
    nav: (p) => `<i aria-hidden="true"></i><b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "fever", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { fever: () => `<section class="field" data-part="fever"><div class="fv is-in">${s1}${s2}</div></section>` },
    wire: { fever: (s) => fever($(".fv", s)) },
  };
};
