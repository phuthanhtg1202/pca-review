/* HSK 2 Lesson 12: two windows, two cities, one long thermometer. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, C = U.cities, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const SUN = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 0l5 8 9-3 1 9 9 3-5 7 5 8-9 2-1 10-9-3-5 7-5-7-9 3-1-10-9-2 5-8-5-7 9-3 1-9 9 3z"/><circle class="p" cx="24" cy="24" r="12"/></svg>';
  const deg = (n) => `${n < 0 ? "−" : ""}${Math.abs(n)}°`;
  const cities = (box) => { let on = [0, 1];
    const draw = () => { on.forEach((c, i) => { const w = $$(".tc-v", box)[i]; if (w.dataset.city !== String(c)) { w.dataset.city = c; w.innerHTML = `<div class="tc-f">${U.view(c)}</div><p><b>${zh(C[c][0])}</b><i>${deg(C[c][2])}</i><span>${zh(C[c][3])}</span></p>`; } });
      const s = U.versus(on[0], on[1]); $(".tc-l", box).innerHTML = `<button type="button" data-say="${s[0]}">${zh(s[0])}</button><p>${esc(s[1])}</p>`;
      $(".tc-c", box).innerHTML = C.map((c, i) => `<button type="button" data-pickcity="${i}" aria-pressed="${on.includes(i)}">${zh(c[0])}<i>${deg(c[2])}</i></button>`).join(""); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-pickcity]"); if (!b) return; const i = +b.dataset.pickcity; if (i !== on[0]) on = [i, on[0]]; draw(); $(`[data-pickcity="${i}"]`, box).focus(); K.say(U.versus(on[0], on[1])[0]); }); draw(); };
  const way = (box) => { const k = U.ways.map(() => 0); const draw = () => { box.innerHTML = U.ways.map((w, i) => { const a = k[i] ? [0, 2, 1, 3] : [0, 1, 2, 3]; return `<button type="button" data-way="${i}">${a.map((n) => `<span class="${n === 1 ? "is-bi" : ""}">${zh(w[n])}</span>`).join("")}<small>${esc(w[4])}</small></button>`; }).join(""); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-way]"); if (!b) return; const i = +b.dataset.way; k[i] = 1 - k[i]; draw(); $(`[data-way="${i}"]`, box).focus(); K.say(U.way(i, k[i])); }); draw(); };
  const tube = '<div class="tc-t"><div class="tc-g" aria-hidden="true"></div><div class="tc-c" role="group" aria-label="Chọn hai thành phố để so"></div></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi từ ngày tuyết đến ngày nắng."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SUN, walk: { zh: "下雪了，晴天了", vi: "Từ ngày tuyết đến ngày nắng" },
    landing: () => `<div class="tc"><div class="tc-h"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div><div class="tc-v"></div><div class="tc-v"></div><div class="tc-l" aria-live="polite"></div>${tube}</div>`,
    start: (root) => cities($(".tc", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><svg class="l-s" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true"><path d="M0 110C200 20 420 30 620 90S1000 150 1200 60V220H0z"/></svg><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "ways", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { ways: () => `<section class="field" data-part="ways"><div class="wrap"><div class="h3"><h3>Chạm để dời 比</h3></div><div class="wy"></div></div></section>` },
    wire: { ways: (s) => way($(".wy", s)) },
  };
};
