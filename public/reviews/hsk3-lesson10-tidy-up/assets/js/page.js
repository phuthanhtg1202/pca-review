/* HSK 3 Lesson 10: a messy study corner. Pick a thing, touch a place, say 把 */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const PEN = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const room = (box, start) => { let t = 0; const at = [...start]; $(".td-c", box).insertAdjacentHTML("afterbegin", U.room(at));
    const mark = () => { box.querySelectorAll("[data-pick]").forEach((b, i) => b.setAttribute("aria-pressed", i === t)); box.querySelectorAll(".th").forEach((g, i) => g.classList.toggle("is-on", i === t)); };
    const tell = (m) => { $(".td-s", box).innerHTML = `<button type="button" data-say="${m[0]}">${zh(m[0])}</button><p>${esc(m[1])}</p>`; };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-pick]"), g = e.target.closest(".th"), b = e.target.closest("[data-spot]");
      if (a || g) { t = +(a ? a.dataset.pick : g.dataset.th); mark(); K.say(U.things[t][0]); }
      if (b) { const p = +b.dataset.spot, m = U.put(t, p); at[t] = p; box.querySelector(`[data-th="${t}"]`).style.cssText = U.at(t, p); tell(m); K.say(m[0]); const next = at.indexOf(null); if (next > -1) { t = next; mark(); } } });
    tell(at.some((x) => x !== null) ? U.put(0, at[0]) : ["放在哪儿？", "Cất vào đâu đây?"]); mark(); };
  const scene = `<div class="td-s" aria-live="polite"></div><div class="td-c"><div class="td-p" role="group" aria-label="Chọn chỗ cất">${U.spots.map((s, i) => `<button type="button" data-spot="${i}">${zh(i === 3 ? "给老师" : s[0])}</button>`).join("")}</div></div><div class="td-t" role="group" aria-label="Chọn món đồ">${U.things.map((s, i) => `<button type="button" data-pick="${i}">${zh(s[0])}<small>${esc(s[1])}</small></button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi cất đủ sáu món về đúng chỗ."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PEN, walk: { zh: "都放好了！", vi: "Dọn góc học" },
    landing: () => `<div class="td"><div class="td-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => room($(".td", root), [null, null, null, null]),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["words", "talk", "grammar", "room", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "grammar", "words", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { room: () => `<section class="field" data-part="room"><div class="td is-in">${scene}</div></section>` },
    wire: { room: (s) => room($(".td", s), [null, null, null, null]) },
  };
};
