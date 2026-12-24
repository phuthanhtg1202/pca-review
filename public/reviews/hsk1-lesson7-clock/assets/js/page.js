/* HSK 1 Lesson 7: one day. The landing clock follows a sun you drag; the menu is a row of clocks from morning to night. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), CLOCKS = { review: [20, 0], games: [21, 0], bank: [22, 0] }, at = (p) => (lesson(p) || {}).clock || CLOCKS[p.id];
  const hm = ([h, m]) => `${h}:${String(m).padStart(2, "0")}`; let T = 8 * 60 + 40;
  const SKY = { "早上": ["#ffd9a8", "sáng sớm"], "上午": ["#bfe3f7", "buổi sáng"], "中午": ["#8fd0f5", "buổi trưa"], "下午": ["#ffcf6b", "buổi chiều"], "晚上": ["#1b1f4a", "buổi tối"] };
  const BADGE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="20"/><path class="p" d="M15 25l6 6 12-13" fill="none" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return {
    names: {
      review: { time: "复习", zh: "晚上好", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi qua sáu lúc trong một ngày."] },
      games: { time: "游戏", zh: "玩一玩", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "我的一天", vi: "Sáu lúc trong ngày" },
    landing: () => `<div class="sky"><img class="land-pic" src="${U.hero.image}" alt=""><div class="dy"><div class="dy-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="dy-c"><div class="dy-face"></div><button type="button" class="dy-say" aria-live="polite"></button></div></div>
      <label class="dy-day"><span>Kéo mặt trời để đổi giờ</span><input type="range" min="360" max="1430" step="5" value="${T}" aria-label="Giờ trong ngày"><i aria-hidden="true">${["6:00", "9:00", "12:00", "15:00", "18:00", "21:00", "24:00"].map((x) => `<b>${x}</b>`).join("")}</i></label></div>`,
    start(root) {
      const inp = $("input", root), draw = () => { const h = (T / 60) | 0, m = T % 60, P = U.pieces(h, m); $(".dy-face", root).innerHTML = U.clock(h, m); $(".dy-say", root).innerHTML = `${zh(`现在${P.join("")}。`)}<span>${hm([h, m])}, ${SKY[P[0]][1]}</span>`; $(".sky", root).style.setProperty("--sky", SKY[P[0]][0]); $(".sky", root).classList.toggle("is-night", P[0] === "晚上"); inp.setAttribute("aria-valuetext", `${hm([h, m])}, ${SKY[P[0]][1]}`); };
      const tell = () => K.say([["现在"], ...U.pieces((T / 60) | 0, T % 60).map((x) => [x])]);
      inp.addEventListener("input", () => { T = +inp.value; draw(); }); inp.addEventListener("change", tell); $(".dy-say", root).addEventListener("click", tell); draw();
    },
    nav: (p) => `${U.clock(...at(p), { nums: false, rim: 12 })}<span class="tx"><time>${hm(at(p))}</time><b lang="zh-CN">${p.zh}</b></span>`,
    head: ({ img, title, text, stop }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-band"><div class="wrap"><div class="l-clock">${U.clock(...at(stop))}</div><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["look", "fill", "myday", "pair", "strokes", "practice"] },
    parts: {
      /* the book's class activity: when do you eat, rest and finish? */
      myday: () => `<section class="field on-main" data-part="myday"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">我的一天</span> Lịch của mình</h3></div><p>Chỉnh giờ cho đúng với bạn rồi chạm vào câu để nghe.</p><ul class="md"></ul></div></section>`,
    },
    wire: {
      myday(sec) { const V = U.plan.map((x) => x[2] * 2), ul = $(".md", sec), part = (v) => { const h = v >> 1; return [U.hour(h) + (v % 2 ? "半" : ""), h, v % 2 ? 30 : 0]; };
        const draw = () => { ul.innerHTML = U.plan.map(([z, vi], i) => { const [t, h, m] = part(V[i]); return `<li>${U.clock(h, m)}<div class="md-b"><button type="button" data-d="-1" data-i="${i}" aria-label="${vi}: sớm hơn nửa tiếng">−</button><b>${hm([h, m])}</b><button type="button" data-d="1" data-i="${i}" aria-label="${vi}: muộn hơn nửa tiếng">+</button></div><button type="button" class="bubble" data-md="${i}">${zh(`我${t}${z}。`)}</button><span>${hm([h, m])} tôi ${vi}</span></li>`; }).join(""); };
        sec.addEventListener("click", (e) => { const d = e.target.closest("[data-d]"), s = e.target.closest("[data-md]"); if (d) { const i = +d.dataset.i, k = d.dataset.d; V[i] = Math.max(12, Math.min(47, V[i] + +k)); draw(); $(`[data-i="${i}"][data-d="${k}"]`, ul).focus(); } if (s) { const i = +s.dataset.md; K.say([["我"], [part(V[i])[0]], [U.plan[i][0]]]); } }); draw(); },
    },
  };
};
