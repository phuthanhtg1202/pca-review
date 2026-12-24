/* HSK 1 Lesson 14: a train. Tap a window, hear what the passenger did, or did not do. The parts are stations on one line. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id); let at = 0, no = false;
  const BADGE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M10 6h28q6 0 6 6v20q0 6-6 6H10q-6 0-6-6V12q0-6 6-6z"/><path class="p" d="M10 13h11v11H10zM27 13h11v11H27z" stroke="none"/><path class="l" d="M12 38l-6 7M36 38l6 7" fill="none" stroke-width="4" stroke-linecap="round"/></svg>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi một chuyến tàu sáu ga."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "在火车上", vi: "Chuyến tàu sáu ga" },
    landing: () => `<div class="hl"><svg class="hl-bg" viewBox="0 0 1400 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 150c200-120 420-90 640-10s480 60 760-70v330H0z" fill="#9fcf4a"/><path d="M0 250c320-90 760-60 1400-20v170H0z" fill="#7db733"/></svg>
      <div class="hl-t"><div><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="hl-r"><div class="hl-in"><div class="hl-tr"></div>${U.train.map((t, i) => `<button type="button" class="tw" data-i="${i}" style="left:${(36 + i * 206 + (i > 2 ? 14 : 0)) / 15}%" aria-label="Cửa sổ ${i + 1}"></button>`).join("")}</div></div>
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
      hands(sec) { const up = [true, false, true, true], C = [["#2b1b12", "#c9ec6a"], ["#a5522a", "#ffd34d"], ["#1c1c24", "#ff9ec4"], ["#5a3a22", "#fff"]];
        const kid = (i) => `<svg viewBox="-80 -140 160 220" aria-hidden="true">${up[i] ? `<path d="M34 34C62 10 58-50 52-96" fill="none" stroke="${C[i][1]}" stroke-width="22" stroke-linecap="round"/><circle cx="52" cy="-110" r="15" fill="#f3c9a5"/>` : ""}<path d="M-54 80c0-50 22-66 54-66s54 16 54 66z" fill="${C[i][1]}"/><circle cy="-32" r="38" fill="#f3c9a5"/><path d="M-40-34c-4-34 18-48 40-48s44 14 40 48c-24-2-56-6-80 0z" fill="${C[i][0]}"/><circle cx="-14" cy="-24" r="4.500" fill="#101c40"/><circle cx="14" cy="-24" r="4.500" fill="#101c40"/><path d="${up[i] ? "M-11-10q11 10 22 0" : "M-9-6h18"}" fill="none" stroke="#101c40" stroke-width="4" stroke-linecap="round"/></svg>`;
        const line = () => { const n = up.filter(Boolean).length; return U.hands[n === 4 ? 2 : n ? 1 : 0]; };
        const draw = () => { $(".hd", sec).innerHTML = up.map((u, i) => `<button type="button" data-h="${i}" aria-pressed="${u}" aria-label="Bạn ${i + 1}">${kid(i)}</button>`).join(""); const [s, v] = line(); $(".hd-t", sec).innerHTML = `<button type="button" data-say="${s}">${zh(s)}</button><p>${esc(v)}</p>`; };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (!b) return; const i = +b.dataset.h; up[i] = !up[i]; draw(); K.say(line()[0]); $(`[data-h="${i}"]`, sec).focus(); }); draw(); },
    },
  };
};
