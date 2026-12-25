/* HSK 1 Lesson 12: one hill in five kinds of weather. Buttons change the sky; the parts are a forecast strip. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), KEYS = Object.keys(U.sky); let at = "snow";
  const icon = (k, c = "wi") => PCA_PIC(U.skyPic(k), 48, 48, { cls: c }), ORD = ["rain", "cold", "hot", "snow", "good", "good", "rain"];
  const BADGE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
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
