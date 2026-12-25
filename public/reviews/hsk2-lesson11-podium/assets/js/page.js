/* HSK 2 Lesson 11: a podium as wide as the page. Your favourite climbs to the top step. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const CUP = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const SPOT = ["is-1", "is-2", "is-3"];
  const podium = (box) => { let c = 0, rank = [0, 1, 2];
    const say = () => { const x = U.best[c][3][rank[0]]; $(".po-l", box).innerHTML = `<button type="button" data-say="${x[1]}">${zh(x[1])}</button><p>${esc(x[2])}</p>`; };
    const spots = () => box.querySelectorAll(".po-i").forEach((b, i) => { b.className = `po-i ${SPOT[rank.indexOf(i)]}`; b.setAttribute("aria-pressed", String(rank[0] === i)); });
    const items = () => { $(".po-s", box).innerHTML = U.best[c][3].map((x, i) => `<button type="button" class="po-i" data-best="${i}">${U.icon(c, i)}<b>${zh(x[0])}</b></button>`).join(""); spots(); };
    const tabs = () => { $(".po-c", box).innerHTML = U.best.map((b, i) => `<button type="button" data-kind="${i}" aria-pressed="${i === c}">${zh(b[0])}</button>`).join(""); $(".po-q", box).innerHTML = `${zh(U.best[c][1])}`; };
    box.addEventListener("click", (e) => { const k = e.target.closest("[data-kind]"), b = e.target.closest("[data-best]");
      if (k) { c = +k.dataset.kind; rank = [0, 1, 2]; items(); tabs(); say(); $(`[data-kind="${c}"]`, box).focus(); K.say(U.best[c][1]); }
      else if (b) { const i = +b.dataset.best, at = rank.indexOf(i); [rank[0], rank[at]] = [rank[at], rank[0]]; spots(); say(); K.say(U.best[c][3][i][1]); } });
    items(); tabs(); say(); };
  const room = (box) => { const s = [1, 1, 1, 0]; const draw = (i) => { $(".rm-m", box).innerHTML = U.room(s); $(".rm-w", box).innerHTML = U.states.map((x, k) => `<button type="button" data-state="${k}" aria-pressed="${!!s[k]}">${zh(x[s[k] ? 1 : 3])}<span class="vi">${esc(x[s[k] ? 2 : 4])}</span></button>`).join(""); if (i !== undefined) { $(`button[data-state="${i}"]`, box).focus(); K.say(U.states[i][s[i] ? 1 : 3]); } };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-state]"); if (!b) return; const i = +b.dataset.state; s[i] = s[i] ? 0 : 1; draw(i); }); draw(); };
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi chăm một người bạn bị ốm."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: CUP, walk: { zh: "快请进", vi: "Chăm bạn ốm" },
    landing: () => `<div class="po"><h1>${rich(M.title)}</h1><div class="po-s"></div>
      <div class="po-b po-b2"><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="po-b po-b1"><div class="po-l" aria-live="polite"></div></div>
      <div class="po-b po-b3"><p class="po-q"></p><div class="po-c" role="group" aria-label="Bạn thích gì nhất"></div></div></div>`,
    start: (root) => podium($(".po", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "room", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { room: () => `<section class="field" data-part="room"><div class="wrap"><div class="h3"><h3>Chạm vào tranh, đổi trạng thái</h3></div><div class="rm-in"><div class="rm-m"></div><div class="rm-w"></div></div></div></section>` },
    wire: { room: (s) => room($(".rm-in", s)) },
  };
};
