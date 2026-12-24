/* HSK 1 Lesson 6: a phone. The landing keypad reads every digit; the parts are apps in a dock at the bottom of the screen. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, SAY = [..."零幺二三四五六七八九"], lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id); let num = "13552721160";
  const BADGE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 22C6 12 14 6 24 6s18 6 18 15-8 15-18 15c-2 0-5 0-7-1l-9 6 2-9c-3-3-4-6-4-10z"/><path class="p" d="M15 21l6 6 12-12" fill="none" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const screen = () => (num ? `<p class="dl-n">${[...num].map((c) => `<ruby>${c}<rt>${K.pinyinOf(SAY[c])}</rt></ruby>`).join("")}</p>` : `<p class="dl-n is-empty">Bấm số của bạn</p>`);
  const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "call"];
  return {
    names: {
      review: { time: "复习", zh: "短信", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi trả lời sáu tin nhắn đang chờ."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "六条短信", vi: "Trả lời sáu tin nhắn" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt=""><div class="hm"><div class="hm-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="ph"><div class="dl" aria-live="polite">${screen()}</div><div class="keys">${KEYS.map((k) => (k === "del" ? '<button type="button" data-k="del" class="is-del" aria-label="Xóa một số">⌫</button>' : k === "call" ? '<button type="button" data-k="call" class="is-call" aria-label="Nghe đọc cả số">▶</button>' : `<button type="button" data-k="${k}">${k}<small>${K.pinyinOf(SAY[k])}</small></button>`)).join("")}</div></div></div>`,
    start(root) { root.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const k = b.dataset.k; if (k === "call") { if (num) K.say([...num].map((c) => [SAY[c]]), { each: (i) => $$(".dl ruby", root).forEach((r, j) => r.classList.toggle("is-now", i === j)), onEnd: () => $$(".dl ruby", root).forEach((r) => r.classList.remove("is-now")) }); return; } if (k === "del") num = num.slice(0, -1); else { if (num.length >= 11) num = ""; num += k; K.say(SAY[k]); } $(".dl", root).innerHTML = screen(); }); },
    nav: (p) => `<i lang="zh-CN">${lesson(p) ? lesson(p).icon : { review: "信", games: "玩" }[p.id] || "写"}</i><b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text, stop }) => `<header class="l-head"><img src="${img}" alt=""><div class="toast"><i lang="zh-CN">${(lesson(stop) || {}).icon || [...stop.zh][0]}</i><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "trip", "strokes", "practice"], 4: ["look", "fill", "pair", "strokes", "practice"] },
    parts: {
      /* where, what for, and how: the learner builds the whole sentence by choosing */
      trip: () => `<section class="field on-main" data-part="trip"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">我想去…</span> Tự lên kế hoạch</h3></div><div class="tr"><div class="tr-pick"></div><div class="tr-out" aria-live="polite"></div></div></div></section>`,
    },
    wire: {
      trip(sec) { let p = 0, d = 0, t = 1; const b = (k, v, on, html) => `<button type="button" data-${k}="${v}" aria-pressed="${on}">${html}</button>`;
        const draw = (sound) => { const P = U.places[p], D = P[2][d], s = U.trip(P[0], D[0], t); $(".tr-pick", sec).innerHTML = `<p>Đi đâu?</p><div>${U.places.map((x, i) => b("p", i, i === p, zh(x[0]))).join("")}</div><p>Để làm gì?</p><div>${P[2].map((x, i) => b("d", i, i === d, zh(x[0]))).join("")}</div><p>Đi bằng gì?</p><div>${b("t", 1, !!t, zh("坐出租车"))}${b("t", 0, !t, "không nói")}</div>`;
          $(".tr-out", sec).innerHTML = `<button type="button" class="bubble" data-say="${s}">${zh(s)}</button><p>Tôi muốn ${t ? "đi taxi " : "đi "}${t ? "đến " : ""}${P[1]} ${D[1]}.</p>`; if (sound) K.say(s); };
        sec.addEventListener("click", (e) => { const x = e.target.closest("[data-p],[data-d],[data-t]"); if (!x) return; const [k, v] = Object.entries(x.dataset)[0]; if (k === "p") { p = +v; d = 0; } else if (k === "d") d = +v; else t = +v; draw(true); $(`[data-${k}="${v}"]`, sec).focus(); }); draw(); },
    },
  };
};
