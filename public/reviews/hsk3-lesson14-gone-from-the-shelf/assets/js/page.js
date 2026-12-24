/* HSK 3 Lesson 14: a library shelf. Tap a thing: it is gone, and a stamped loan card says who took it */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const CARD = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><rect class="o" x="4" y="2" width="32" height="36" rx="3"/><path class="l" d="M9 10h22M9 17h22" stroke-width="3"/><circle class="t" cx="25" cy="28" r="7"/></svg>';
  const shelf = (box) => { const all = [...box.querySelectorAll("[data-gone]")], tell = (z, v) => { $(".gs-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-gone]"); if (!b) return; const g = U.gone[+b.dataset.gone], back = b.getAttribute("aria-pressed") === "true" && b.classList.contains("is-now");
      all.forEach((x) => x.classList.remove("is-now")); if (back) { b.setAttribute("aria-pressed", "false"); tell(`${g[0]}呢？`, "Trả lại rồi. Chạm lần nữa xem ai lấy."); return; }
      b.setAttribute("aria-pressed", "true"); b.classList.add("is-now"); tell(U.goneSay(g), g[3]); K.say(U.goneSay(g)); });
    tell("东西都在。", "Mọi thứ vẫn còn đủ."); };
  const scene = `<div class="gs-s" aria-live="polite"></div><div class="gs-r" role="group" aria-label="Đồ trên kệ">${U.gone.map((g, i) => `<button type="button" class="gb" data-gone="${i}" aria-pressed="false"><span class="gb-t">${U.thing(g[4])}<i lang="zh-CN">${zh("被" + g[1])}</i></span><b>${zh(g[0])}</b></button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đóng dấu đủ sáu tấm thẻ."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: CARD, walk: { zh: "六张借书卡", vi: "Sáu tấm thẻ mượn sách" },
    landing: () => `<div class="gs"><div class="gs-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => shelf($(".gs", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="bk"><i></i><i></i><i></i><img src="${img}" alt=""><i></i><i></i></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "shelf", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "grammar", "words", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { shelf: () => `<section class="field" data-part="shelf"><div class="gs is-in">${scene}</div></section>` },
    wire: { shelf: (s) => shelf($(".gs", s)) },
  };
};
