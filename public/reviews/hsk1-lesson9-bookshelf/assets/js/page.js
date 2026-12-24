/* HSK 1 Lesson 9: a bookshelf. The lesson lies open as a book, the parts are spines; pulling a book out says which one it is. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), COLOR = ["#0f6e66", "#c43d2b", "#2b4c9b", "#7a2d6d", "#1f6b3a", "#9a5b00", "#2a1609", "#0b6482"], TALL = [86, 97, 80, 92, 100, 84, 95, 88]; let out = 1;
  const BADGE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M9 6h26a4 4 0 0 1 4 4v32H13a4 4 0 0 1-4-4z"/><path class="p" d="M13 35h26M18 16h13" fill="none" stroke-width="3.500" stroke-linecap="round"/></svg>';
  const spines = (n, on, attr) => U.nth.slice(0, n).map((x, i) => `<button type="button" ${attr}="${i}" class="${i === on ? "is-out" : ""}" style="--c:${COLOR[i]};--t:${TALL[i]}%" aria-label="Quyển thứ ${i + 1}"><b lang="zh-CN">第${x}本</b></button>`).join("");
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi xếp sáu quyển sách về giá."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "六本书", vi: "Sáu quyển sách về giá" },
    landing: () => `<div class="lib"><div class="bk"><div class="bk-l"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><img src="${U.hero.image}" alt=""></div>
      <div class="sh"><div class="sh-b"></div><button type="button" class="sh-s" aria-live="polite"></button></div></div>`,
    start(root) { const b = $(".sh-b", root), s = $(".sh-s", root), draw = () => { b.innerHTML = spines(8, out, "data-bk"); const t = `这是第${U.nth[out]}本书。`; s.innerHTML = `${zh(t)}<span>Đây là quyển thứ ${["nhất", "hai", "ba", "tư", "năm", "sáu", "bảy", "tám"][out]}.</span>`; s.dataset.say = t; };
      b.addEventListener("click", (e) => { const x = e.target.closest("[data-bk]"); if (!x) return; out = +x.dataset.bk; draw(); K.say(s.dataset.say); $(`[data-bk="${out}"]`, b).focus(); }); draw(); },
    nav: (p, on, i) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-book"><img src="${img}" alt=""><div class="l-page"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "nth", "strokes", "practice"], 3: ["words", "talk", "grammar", "plan", "strokes", "practice"], 4: ["look", "fill", "pair", "strokes", "practice"] },
    parts: {
      /* listen to "the third book" and pull out the right one */
      nth: () => `<section class="field on-main" data-part="nth"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">第几本？</span> Lấy đúng quyển</h3></div><p class="nt-m" aria-live="polite"></p><div class="sh-b"></div></div></section>`,
      /* when, where and with whom: one sentence built by choosing */
      plan: () => `<section class="field on-main" data-part="plan"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">你做什么？</span> Kể cuối tuần của mình</h3></div><div class="tr"><div class="tr-pick"></div><div class="tr-out" aria-live="polite"></div></div></div></section>`,
    },
    wire: {
      nth(sec) { const Q = [2, 0, 4, 1, 5, 3]; let i = 0, on = -1; const m = $(".nt-m", sec), b = $(".sh-b", sec), ask = () => `<button type="button" class="${btn.a}" data-say="第${U.nth[Q[i]]}本">Nghe quyển cần lấy</button>`;
        const draw = (t) => { b.innerHTML = spines(6, on, "data-n"); m.innerHTML = `${ask()} <span>${t}</span>`; }; draw("Đếm từ trái sang.");
        b.addEventListener("click", (e) => { const x = e.target.closest("[data-n]"); if (!x) return; on = +x.dataset.n; const ok = on === Q[i]; K.say(`第${U.nth[on]}本`); if (ok) i = (i + 1) % Q.length; draw(ok ? "Đúng rồi! Nghe tiếp quyển sau." : `Đó là quyển thứ ${on + 1}. Nghe lại nhé.`); $(`[data-n="${on}"]`, b).focus(); }); },
      plan(sec) { let w = 0, d = 2; const draw = (snd) => { const s = `我${U.when[w]}${U.do[d][0]}。`, b = (k, v, on, z) => `<button type="button" data-${k}="${v}" aria-pressed="${on}">${zh(z)}</button>`; $(".tr-pick", sec).innerHTML = `<p>Khi nào?</p><div>${U.when.map((x, i) => b("w", i, i === w, x)).join("")}</div><p>Ở đâu, với ai, làm gì?</p><div>${U.do.map((x, i) => b("d", i, i === d, x[0])).join("")}</div>`; $(".tr-out", sec).innerHTML = `<button type="button" class="bubble" data-say="${s}">${zh(s)}</button><p>${U.whenVi[w]} tôi ${U.do[d][1]}.</p>`; if (snd) K.say(s); };
        sec.addEventListener("click", (e) => { const x = e.target.closest("[data-w],[data-d]"); if (!x) return; const [k, v] = Object.entries(x.dataset)[0]; if (k === "w") w = +v; else d = +v; draw(true); $(`[data-${k}="${v}"]`, sec).focus(); }); draw(); },
    },
  };
};
