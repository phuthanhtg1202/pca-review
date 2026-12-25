/* HSK 1 Lesson 14: a train. Tap a window, hear what the passenger did, or did not do. The parts are stations on one line. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id); let at = 0, no = false;
  const BADGE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi một chuyến tàu sáu ga."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "在火车上", vi: "Chuyến tàu sáu ga" },
    landing: () => `<div class="hl">
      <div class="hl-t"><div><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="hl-r"><div class="hl-in"><div class="hl-tr"></div>${U.train.map((t, i) => `<button type="button" class="tw" data-i="${i}" style="left:${(36 + i * 206 + (i > 2 ? 14 : 0)) / 13.04}%" aria-label="Cửa sổ ${i + 1}"></button>`).join("")}</div></div>
      <div class="hl-b"><p class="hl-s" aria-live="polite"></p><div class="sw" role="group"><button type="button" data-no="0">${zh("了")} đã làm</button><button type="button" data-no="1">${zh("没")} không làm</button></div></div></div>`,
    start(root) { const s = $(".hl-s", root), draw = () => { $(".hl-tr", root).innerHTML = U.trainSvg(at, no); const t = U.train[at], x = no ? t.no : t.yes; s.innerHTML = `<button type="button" data-say="${x}">${zh(x)}</button><span class="vi">${esc(t.vi[+no])}</span>`; $$(".tw", root).forEach((b, i) => b.setAttribute("aria-pressed", i === at)); $$("[data-no]", root).forEach((b) => b.setAttribute("aria-pressed", !!+b.dataset.no === no)); };
      root.addEventListener("click", (e) => { const w = e.target.closest(".tw"), n = e.target.closest("[data-no]"); if (!w && !n) return; if (w) at = +w.dataset.i; else no = !!+n.dataset.no; draw(); K.say(no ? U.train[at].no : U.train[at].yes); }); draw(); },
    nav: (p) => `<i></i><b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-w"><img src="${img}" alt=""></div><div class="l-tx"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "hands", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["fill", "look", "pair", "strokes", "practice"] },
    parts: {
      /* four students: tap to raise a hand; all, some or none decides the sentence */
      hands: () => `<section class="field on-main" data-part="hands"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">都会写吗？</span> Ai biết viết thì giơ tay</h3></div><p>Chạm vào từng bạn để giơ tay hoặc hạ tay.</p><div class="hd"></div><div class="hd-t" aria-live="polite"></div></div></section>`,
    },
    wire: {
      hands(sec) { const up = [true, false, true, true], WHO = ["anni", "tian", "jiayue", "liwen"];
        const kid = (i) => PCA_PIC(`../_cast/assets/img/face-${WHO[i]}.webp`, 160, 160);
        const line = () => { const n = up.filter(Boolean).length; return U.hands[n === 4 ? 2 : n ? 1 : 0]; };
        const draw = () => { $(".hd", sec).innerHTML = up.map((u, i) => `<button type="button" data-h="${i}" aria-pressed="${u}" aria-label="Bạn ${i + 1}">${kid(i)}</button>`).join(""); const [s, v] = line(); $(".hd-t", sec).innerHTML = `<button type="button" data-say="${s}">${zh(s)}</button><p>${esc(v)}</p>`; };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (!b) return; const i = +b.dataset.h; up[i] = !up[i]; draw(); K.say(line()[0]); $(`[data-h="${i}"]`, sec).focus(); }); draw(); },
    },
  };
};
