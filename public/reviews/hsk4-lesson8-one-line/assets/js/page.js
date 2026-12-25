/* HSK 4 Lesson 8: from tense to relaxed. Drag from 加班 to 放松: one picture fades into the next */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), E = U.ease;
  const HILL = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const relax = (box) => { const ps = [...box.querySelectorAll(".ea-p img")], rg = $("input", box), bs = [...box.querySelectorAll("[data-k]")]; let said = -1;
    const set = (v, sound) => { const i = Math.round(v), r = E[i]; box.style.setProperty("--k", v / 4); box.dataset.i = i; rg.setAttribute("aria-valuetext", r[2]); bs.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); ps.forEach((m, k) => { m.style.opacity = k <= v ? 1 : Math.max(0, 1 - (k - v)); });
      if (i !== said) { said = i; $(".ea-s", box).innerHTML = `<button type="button" data-say="${esc(r[1])}">${zh(r[1])}</button><p>${esc(r[2])}</p>`; }
      if (sound) K.say(r[1]); };
    rg.oninput = () => set(+rg.value); rg.onchange = () => { rg.value = Math.round(rg.value); set(+rg.value, true); }; bs.forEach((b, k) => { b.onclick = () => { rg.value = k; set(k, true); }; }); set(0); };
  const pic = `<div class="ea-p">${U.easePics.map((n) => `<img src="${PCA_SRC(n)}" alt="">`).join("")}</div>`;
  const side = `<div class="ea-s" aria-live="polite"></div><div class="ea-c"><input type="range" min="0" max="4" step="0.02" value="0" aria-label="Kéo từ căng thẳng sang thư giãn"><div class="ea-k" role="group" aria-label="Năm nấc từ căng thẳng đến thư giãn">${E.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi thư giãn từng bước."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: HILL, walk: { zh: "学会放松", vi: "Sáu bước thư giãn" },
    landing: () => `<div class="ea"><div class="ea-t"><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p></div>${pic}<div class="ea-b">${side}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div></div>`,
    start: (root) => relax($(".ea", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["ease", "words", "talk", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { ease: () => `<section class="field" data-part="ease"><div class="ea is-in">${pic}<div class="ea-b">${side}</div></div></section>` },
    wire: { ease: (s) => relax($(".ea", s)) },
  };
};
