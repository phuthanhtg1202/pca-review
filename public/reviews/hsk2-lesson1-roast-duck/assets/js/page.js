/* HSK 2 Lesson 1: a round table seen from above. Tap a dish and the lazy Susan turns until it stands in front of you. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const DISH = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi hết một ngày ở Bắc Kinh."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: DISH, walk: { zh: "在北京的一天", vi: "Một ngày ở Bắc Kinh" },
    landing: () => `<div class="hl"><div class="hl-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div>
      <div class="hl-s" aria-live="polite"></div><div class="hl-b" role="group" aria-label="Chọn món trên bàn"></div></div>
      <div class="hl-w"><div class="hl-ls"></div></div></div>`,
    start(root) {
      let at = 0; const W = $(".hl-ls", root), B = $(".hl-b", root), N = U.table.length, i = () => ((at % N) + N) % N;
      W.innerHTML = U.susan(0);
      const draw = () => { const s = U.treat(i()); $(".hl-s", root).innerHTML = `<button type="button" data-say="${s}">${zh(s)}</button><p>${esc(U.treatVi(i()))}</p>`; B.innerHTML = U.table.map(([, w, v], k) => `<button type="button" data-dish="${k}" aria-pressed="${k === i()}" title="${esc(v)}">${zh(w)}</button>`).join(""); };
      const turn = (k) => { let d = ((k - i()) % N + N) % N; if (d > N / 2) d -= N; at += d; $(".ls-w", W).style.transform = `rotate(${-60 * at}deg)`; $$(".ls-d", W).forEach((g, j) => { g.style.transform = `rotate(${60 * at}deg)`; g.classList.toggle("is-on", j === k); }); draw(); K.say(U.treat(k)); };
      W.addEventListener("click", (e) => { const g = e.target.closest("[data-d]"); if (g) turn(+g.dataset.d); });
      B.addEventListener("click", (e) => { const b = e.target.closest("[data-dish]"); if (b) { turn(+b.dataset.dish); $(`[data-dish="${b.dataset.dish}"]`, B).focus(); } }); draw();
    },
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "ask", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { ask: () => `<section class="field on-main" data-part="ask"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">是……的</span> Hỏi thăm chuyến đi</h3></div><p class="lead">Chọn điều muốn hỏi, nghe câu hỏi rồi câu trả lời.</p><div class="aq"><div class="aq-b" role="group" aria-label="Điều muốn hỏi">${U.ask.map((x, i) => `<button type="button" data-q="${i}" aria-pressed="${!i}">${esc(x[1])}</button>`).join("")}</div><div class="aq-t" aria-live="polite"></div></div></div></section>` },
    wire: { ask(sec) { const draw = (i) => { const [q, , a, v] = U.ask[i]; $(".aq-t", sec).innerHTML = `<button type="button" class="aq-q" data-say="${q}">${zh(q)}</button><button type="button" class="aq-a" data-say="${a}">${zh(a)}</button><p>${esc(v)}</p>`; $$("[data-q]", sec).forEach((b, k) => b.setAttribute("aria-pressed", k === i)); }; sec.addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (b) { const x = U.ask[b.dataset.q]; draw(+b.dataset.q); K.say([[x[0]], [x[2]]]); } }); draw(0); } },
  };
};
