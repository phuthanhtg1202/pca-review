/* HSK 3 Lesson 9: the net stands in the middle of the word. 得 = over the net, 不 = into the net */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const BALL = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const net = (box) => { let i = 0, ok = 1; $(".nt-c", box).insertAdjacentHTML("afterbegin", U.court());
    $(".nt-o", box).innerHTML = U.shots.map((s, n) => `<button type="button" data-shot="${n}">${zh(s[0] + s[1])}</button>`).join("");
    const ball = $(".ball", box), draw = (say) => { const m = U.shot(i, ok), s = U.shots[i]; $(".nt-s", box).innerHTML = `<button type="button" data-say="${m[0]}">${zh(m[0])}</button><p>${esc(m[1])}</p>`;
      $(".nt-w", box).innerHTML = `<span>${zh(s[0])}</span><b class="${ok ? "is-ok" : ""}">${ok ? "得" : "不"}</b><span>${zh(s[1])}</span>`;
      box.querySelectorAll("[data-shot]").forEach((b, n) => b.setAttribute("aria-pressed", n === i)); box.querySelectorAll("[data-ok]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.ok === ok));
      ball.className = "ball"; void ball.offsetWidth; ball.classList.add(ok ? "is-over" : "is-net"); if (say) { ball.classList.add("is-go"); K.say(m[0]); } };
    box.addEventListener("click", (e) => { const a = e.target.closest("[data-shot]"), b = e.target.closest("[data-ok]"); if (a) i = +a.dataset.shot; if (b) ok = +b.dataset.ok; if (a || b) draw(true); }); draw(); };
  const scene = `<div class="nt-s" aria-live="polite"></div><div class="nt-c"><div class="nt-w" aria-hidden="true"></div></div><div class="nt-k"><div class="nt-y" role="group" aria-label="Qua lưới hay không"><button type="button" data-ok="1">${zh("得")}<small>được</small></button><button type="button" data-ok="0">${zh("不")}<small>không được</small></button></div><div class="nt-o" role="group" aria-label="Chọn động từ"></div></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi ghi đủ sáu điểm ở hội thao."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BALL, walk: { zh: "运动会", vi: "Một ngày ở hội thao" },
    landing: () => `<div class="nt"><div class="nt-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>${scene}</div>`,
    start: (root) => net($(".nt", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "net", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { net: () => `<section class="field" data-part="net"><div class="nt is-in">${scene}</div></section>` },
    wire: { net: (s) => net($(".nt", s)) },
  };
};
