/* HSK 4B Lesson 20: one long handscroll. Press a seal and the painting rolls to that place while the traveller walks */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const PEAK = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M1 36C9 32 11 10 17 10s7 10 10 14 6 10 12 12z"/><circle class="t" cx="31" cy="10" r="5" fill="none"/></svg>';
  const roll = (box) => { const bs = [...box.querySelectorAll("[data-k]")], s = $(".sc-s", box), w = $(".sc-w", box); let t;
    const tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${rich(z)}</button><p>${esc(v)}</p>`; };
    bs.forEach((b, i) => { b.onclick = () => { w.classList.toggle("is-back", i < +w.style.getPropertyValue("--i")); w.style.setProperty("--i", i); w.classList.add("is-on"); clearTimeout(t); t = setTimeout(() => w.classList.remove("is-on"), 1800); b.classList.add("is-got"); bs.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); tell(U.places[i][1], U.places[i][2]); K.say(U.places[i][1]); }; });
    tell("你想去哪儿？", "Bạn muốn đi đâu? Bấm một con dấu đỏ."); };
  const paint = `<div class="sc-r"><div class="sc-w" style="--i:1.45">${U.scroll()}${U.walker}</div></div>`, say = `<div class="sc-s" aria-live="polite"></div>`, seals = `<div class="sc-j" role="group" aria-label="Sáu nơi trên bức tranh">${U.places.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi hết vạn dặm đường."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PEAK, walk: { zh: "行万里路", vi: "Đi vạn dặm đường" },
    landing: () => `<div class="sc"><div class="sc-t"><div><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p></div>${say}</div>${paint}<div class="sc-b">${seals}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div></div>`,
    start: (root) => roll($(".sc", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><figure><img src="${img}" alt=""></figure></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "roll", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { roll: () => `<section class="field" data-part="roll"><div class="sc is-in">${seals}${paint}${say}</div></section>` },
    wire: { roll: (s) => roll($(".sc", s)) },
  };
};
