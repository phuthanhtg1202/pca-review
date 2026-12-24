/* HSK 1 Lesson 12: one hill in five kinds of weather. Buttons change the sky; the parts are a forecast strip. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), KEYS = Object.keys(U.sky); let at = "snow";
  const I = { good: '<circle cx="24" cy="24" r="9" fill="#e59a00"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" stroke="#e59a00" stroke-width="4" stroke-linecap="round"/>', rain: '<path d="M14 27C4 27 3 14 13 13c2-10 18-11 21-1 11-1 13 15 2 15z" fill="#5b6b80"/><path d="M16 33l-3 8M25 33l-3 8M34 33l-3 8" stroke="#2f7fb5" stroke-width="4" stroke-linecap="round"/>', snow: '<path d="M24 5v38M7.500 14.500l33 19M7.500 33.500l33-19M24 12l-5-5M24 12l5-5M24 36l-5 5M24 36l5 5" stroke="#3c86b0" stroke-width="4" stroke-linecap="round" fill="none"/>', hot: '<path d="M19 8a5 5 0 0 1 10 0v19a9 9 0 1 1-10 0z" fill="#fff" stroke="#1b2432" stroke-width="3"/><path d="M24 14v20" stroke="#d2452f" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="34" r="5.500" fill="#d2452f"/>', cold: '<path d="M19 8a5 5 0 0 1 10 0v19a9 9 0 1 1-10 0z" fill="#fff" stroke="#1b2432" stroke-width="3"/><path d="M24 30v4" stroke="#2f7fb5" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="34" r="5.500" fill="#2f7fb5"/>' };
  const icon = (k, c = "wi") => `<svg class="${c}" viewBox="0 0 48 48" aria-hidden="true">${I[k]}</svg>`, ORD = ["rain", "cold", "hot", "snow", "good", "good", "rain"];
  const BADGE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M3 25C5 1 43 1 45 25q-5-5-10.500 0-5-5-10.500 0-5-5-10.500 0Q8 20 3 25z"/><path class="p" d="M24 22v17c0 6-9 6-9 0" fill="none" stroke-width="4" stroke-linecap="round"/></svg>';
  const picks = (attr) => KEYS.map((k) => `<button type="button" ${attr}="${k}" aria-pressed="${k === at}">${icon(k)}${zh(U.sky[k][2])}</button>`).join("");
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi qua một tuần đủ kiểu trời."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "天气怎么样？", vi: "Một tuần đủ kiểu trời" },
    landing: () => `<div class="hl"><div class="hl-sky"></div><div class="hl-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="btn btn-w" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="hl-b"><p class="hl-s" aria-live="polite"></p><div class="hl-p"></div></div></div>`,
    start(root) { const sky = $(".hl-sky", root), p = $(".hl-p", root), s = $(".hl-s", root), draw = () => { sky.innerHTML = U.weather(at); sky.parentNode.style.background = U.skyColor(at); p.innerHTML = picks("data-k"); const t = `今天${U.sky[at][0]}`; s.innerHTML = `<button type="button" data-say="${t}">${zh(t)}</button><span>Hôm nay ${esc(U.sky[at][1])}</span>`; };
      p.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; at = b.dataset.k; draw(); K.say(`今天${U.sky[at][0]}`); $(`[data-k="${at}"]`, p).focus(); }); draw(); },
    nav: (p, on, i) => `${icon(ORD[i] || "good")}<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-cl"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "report", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["fill", "look", "pair", "strokes", "practice"] },
    parts: {
      /* yesterday and today: choose the weather of each day, listen to the report */
      report: () => `<section class="field on-main" data-part="report"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">天气怎么样？</span> Bản tin thời tiết</h3><button type="button" class="${btn.a}" data-all>Đọc bản tin</button></div><div class="rp"></div></div></section>`,
    },
    wire: {
      report(sec) { const D = [["昨天", "Hôm qua", "snow"], ["今天", "Hôm nay", "cold"]], box = $(".rp", sec), text = (d) => `${d[0]}${U.sky[d[2]][0]}`;
        const draw = () => { box.innerHTML = D.map((d, i) => `<div><div class="rp-w">${U.weather(d[2])}</div><button type="button" class="rp-s" data-say="${text(d)}">${zh(text(d))}</button><p>${d[1]} ${esc(U.sky[d[2]][1])}</p><div class="rp-p">${KEYS.map((k) => `<button type="button" data-d="${i}" data-k="${k}" aria-pressed="${k === d[2]}" aria-label="${esc(U.sky[k][1])}">${icon(k)}</button>`).join("")}</div></div>`).join(""); };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) { const d = D[+b.dataset.d]; d[2] = b.dataset.k; draw(); K.say(text(d)); $(`[data-d="${b.dataset.d}"][data-k="${d[2]}"]`, sec).focus(); } if (e.target.closest("[data-all]")) K.say(D.map((d) => [text(d)])); }); draw(); },
    },
  };
};
