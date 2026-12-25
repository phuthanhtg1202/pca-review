/* HSK 1 Lesson 11: an apartment house at night. Tapping a window switches the light on and says what the person is doing; the parts are windows too. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id); let on = 0; const lit = new Set([0]);
  const BADGE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const win = (i, cls, attr) => `<button type="button" ${attr}="${i}" class="wn ${cls}" aria-label="Ô cửa ${i + 1}">${U.room(U.rooms[i][0])}</button>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi thắp đèn cho sáu nhà."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "六个家", vi: "Thắp đèn cho sáu nhà" },
    landing: () => `<div class="hs"><div class="hs-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><div class="hs-say" aria-live="polite"></div></div>
      <div class="hs-b"><div class="hs-roof"></div><div class="hs-w"></div></div></div>`,
    start(root) { const w = $(".hs-w", root), s = $(".hs-say", root), draw = () => { w.innerHTML = U.rooms.map((r, i) => win(i, lit.has(i) ? `is-lit${i === on ? " is-now" : ""}` : "", "data-r")).join(""); const r = U.rooms[on]; s.innerHTML = `<button type="button" data-say="${r[1]}">${zh(r[1])}</button><p>${esc(r[2])} ${lit.size < 8 ? "Chạm một ô cửa tối để bật đèn." : "Cả tòa nhà đã sáng đèn!"}</p>`; };
      w.addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (!b) return; on = +b.dataset.r; lit.add(on); draw(); K.say(U.rooms[on][1]); $(`[data-r="${on}"]`, w).focus(); }); draw(); },
    nav: (p) => `<i aria-hidden="true"></i><b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-win"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "win", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["look", "fill", "pair", "strokes", "practice"] },
    parts: {
      /* hear what somebody is doing and find the window */
      win: () => `<section class="field on-main" data-part="win"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">在哪里？</span> Nghe rồi tìm ô cửa</h3></div><p class="wi-m" aria-live="polite"></p><div class="wi"></div></div></section>`,
    },
    wire: {
      win(sec) { const Q = [2, 5, 0, 7, 3, 6, 1, 4], ok = new Set(); let i = 0; const m = $(".wi-m", sec), w = $(".wi", sec);
        const draw = (t, miss) => { const r = U.rooms[Q[i % 8]]; m.innerHTML = `<button type="button" class="${btn.a}" data-say="${r[1]}">Nghe câu</button> <span>${t}</span>`; w.innerHTML = U.rooms.map((x, k) => win(k, `${ok.has(k) ? "is-lit" : "is-dim"}${miss === k ? " is-miss" : ""}`, "data-w")).join(""); };
        draw("Nghe một câu, rồi chạm vào đúng người.");
        w.addEventListener("click", (e) => { const b = e.target.closest("[data-w]"); if (!b) return; const k = +b.dataset.w, r = U.rooms[Q[i % 8]]; if (ok.size === 8) ok.clear(); if (k === Q[i % 8]) { ok.add(k); i++; K.say(r[1]); draw(ok.size === 8 ? "Cả tám ô cửa đã sáng đèn!" : `Đúng rồi: ${esc(r[2])} Nghe câu tiếp nhé.`); } else draw("Không phải người này. Nghe lại nhé.", k); $(`[data-w="${k}"]`, w).focus(); }); },
    },
  };
};
