/* HSK 2 Lesson 15: a big suitcase. Tap a city to stick one more label on it. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const TAG = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M9 12h30q6 0 6 6v20q0 6-6 6H9q-6 0-6-6V18q0-6 6-6z"/><path class="h" d="M16 12V8q0-4 4-4h8q4 0 4 4v4" fill="none" stroke-width="4"/><circle class="p" cx="24" cy="28" r="9"/></svg>';
  const bag = (box) => { const n = [2, 1, 0, 1]; let at = 0; const draw = () => { const s = U.been(at, n[at]);
      $(".sc-l", box).innerHTML = `<button type="button" data-say="${s[0]}">${zh(s[0])}</button><p>${esc(s[1])}</p>`;
      $(".sc-b", box).innerHTML = U.cities.map((c, i) => `<button type="button" data-city="${i}" aria-label="${esc(c[1])}, ${n[i]} lần"${i === at ? ' class="is-on"' : ""}><span class="lbs">${[0, 1, 2].map((k) => (k < n[i] ? U.label(i) : '<i class="no"></i>')).join("")}</span><b>${zh(c[0])}</b></button>`).join(""); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-city]"); if (!b) return; at = +b.dataset.city; n[at] = (n[at] + 1) % 4; draw(); $(`[data-city="${at}"]`, box).focus(); K.say(U.been(at, n[at])[0]); }); draw(); };
  const acts = (box) => { let a = 0, n = 1; const draw = () => { const s = U.act(a, n); box.innerHTML = `<div class="ac-w" role="group" aria-label="Việc gì">${U.acts.map((x, i) => `<button type="button" data-act="${i}" aria-pressed="${i === a}">${zh(x[0] + x[1])}</button>`).join("")}</div><div class="ac-w" role="group" aria-label="Mấy lần">${["一次", "两次", "三次"].map((x, i) => `<button type="button" data-num="${i + 1}" aria-pressed="${i + 1 === n}">${zh(x)}</button>`).join("")}</div><button type="button" class="ac-t" data-say="${s.zh}"><span>${zh("我")}</span>${s.parts.map((p, i) => `<span${i === s.at ? ' class="is-n"' : ""}>${zh(p)}</span>`).join("")}</button><p>${esc(s.vi)}</p>`; };
    box.addEventListener("click", (e) => { const x = e.target.closest("[data-act]"), y = e.target.closest("[data-num]"); if (!x && !y) return; if (x) a = +x.dataset.act; else n = +y.dataset.num; draw(); $(x ? `[data-act="${a}"]` : `[data-num="${n}"]`, box).focus(); K.say(U.act(a, n).zh); }); draw(); };
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi từ phòng thi ra sân bay."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: TAG, walk: { zh: "出门了", vi: "Từ phòng thi ra sân bay" },
    landing: () => `<div class="sc"><div class="sc-h"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="sc-l" aria-live="polite"></div><div class="sc-g" aria-hidden="true"></div><div class="sc-b" role="group" aria-label="Dán nhãn lên vali"></div></div>`,
    start: (root) => bag($(".sc", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="tk"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "acts", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { acts: () => `<section class="field on-main" data-part="acts"><div class="wrap"><div class="h3"><h3>${rich("一次 đứng ở đâu?")}</h3></div><div class="ac"></div></div></section>` },
    wire: { acts: (s) => acts($(".ac", s)) },
  };
};
