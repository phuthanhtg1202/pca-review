/* HSK 1 Lesson 13: a café. One paper menu, one tray: choose a drink and a dish, the order is spoken. The parts are menu boards on a rail. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), at = { drink: 0, food: 0 };
  const BADGE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const col = (g, name) => `<div class="mn-c"><h3>${zh(g === "drink" ? "喝" : "吃")} ${name}</h3>${U.menu[g].map(([w], i) => `<button type="button" data-g="${g}" data-i="${i}" aria-pressed="${at[g] === i}">${U.icon(w)}${zh(w)}<span>${esc(U.menu[g][i][2].replace(/^(một|hai|nửa) (tách|cốc|cái|quả|cân) /, ""))}</span></button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi vào quán gọi một bữa sáng."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "吃早饭", vi: "Bữa sáng ở quán" },
    landing: () => `<div class="hl"><div class="hl-aw" aria-hidden="true"></div><div class="hl-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><div class="hl-tr"></div></div>
      <div class="mn"><div class="mn-g"></div><p class="mn-s" aria-live="polite"></p></div></div>`,
    start(root) { const g = $(".mn-g", root), s = $(".mn-s", root), t = $(".hl-tr", root), draw = () => { g.innerHTML = col("drink", "Đồ uống") + col("food", "Đồ ăn"); t.innerHTML = U.tray(at.drink, at.food); const o = U.order(at.drink, at.food); s.innerHTML = `<button type="button" data-say="${o}">${zh(o)}</button><span>${esc(U.orderVi(at.drink, at.food))}</span>`; };
      g.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; at[b.dataset.g] = +b.dataset.i; draw(); K.say([[U.order(at.drink, at.food)], ["好的。"]]); $(`[data-g="${b.dataset.g}"][data-i="${b.dataset.i}"]`, g).focus(); }); draw(); },
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-tx"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "count", "grammar", "strokes", "practice"], 4: ["fill", "look", "pair", "strokes", "practice"] },
    parts: {
      /* dumplings by weight: a jin is forty, half a jin is twenty */
      count: () => `<section class="field on-main" data-part="count"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">多少个？</span> Đĩa sủi cảo</h3></div><div class="ct"><div class="ct-p"></div><div class="ct-t"></div></div></div></section>`,
    },
    wire: {
      count(sec) { const T = [["一斤饺子四十个。", "Một cân sủi cảo là bốn mươi cái.", 40, "一斤"], ["四十个太多了，我要一半吧。", "Bốn mươi cái nhiều quá, tôi lấy một nửa thôi.", 20, "一半"], ["半斤饺子二十个。", "Nửa cân sủi cảo là hai mươi cái.", 20, "半斤"]]; let n = 0;
        const one = PCA_PIC("one-jiaozi", 88, 60);
        const draw = () => { const t = T[n]; $(".ct-p", sec).innerHTML = Array.from({ length: 40 }, (_, i) => `<i class="${i < t[2] ? "" : "is-off"}">${one}</i>`).join(""); $(".ct-t", sec).innerHTML = `<button type="button" class="ct-s" data-say="${t[0]}">${zh(t[0])}</button><p>${esc(t[1])}</p><div class="ct-b">${T.map((x, i) => `<button type="button" class="btn" data-n="${i}" aria-pressed="${i === n}">${zh(x[3])}</button>`).join("")}</div>`; };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (b) { n = +b.dataset.n; draw(); K.say(T[n][0]); $(`[data-n="${n}"]`, sec).focus(); } }); draw(); },
    },
  };
};
