/* HSK 4B Lesson 15: a big oval mirror the evening before an interview. Six small jobs, each one shows another picture in it */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const TIE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  const glass = (box) => { const bs = [...box.querySelectorAll("[data-k]")], s = $(".mi-s", box), m = $(".gl", box), done = new Set();
    const tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${zh(z)}</button><p>${esc(v)}</p>`; };
    bs.forEach((b, i) => { b.onclick = () => { const all = done.size === 6; done.add(i); m.innerHTML = U.mirror(i + 1); b.classList.add("is-got"); bs.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); const r = U.jobs[i]; tell(r[1], done.size === 6 && !all ? `${r[2]} Xong cả sáu việc, sẵn sàng rồi!` : r[2]); K.say(r[1]); }; });
    tell("明天要面试了，怎么准备？", "Mai phỏng vấn rồi, chuẩn bị thế nào? Chạm vào từng việc."); };
  const mirror = `<div class="mir"><div class="gl">${U.mirror(0)}</div></div>`;
  const jobs = `<div class="mi-j" role="group" aria-label="Sáu việc trước buổi phỏng vấn">${U.jobs.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div>`, say = `<div class="mi-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi hết sáu bước xin việc."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: TIE, walk: { zh: "六步去应聘", vi: "Sáu bước xin việc" },
    landing: () => `<div class="mi">${mirror}<div class="mi-r"><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p>${jobs}${say}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div></div>`,
    start: (root) => glass($(".mi", root)),
    nav: (p) => `<i></i><b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><figure><img src="${img}" alt=""></figure><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "glass", "grammar", "words", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { glass: () => `<section class="field" data-part="glass"><div class="mi is-in">${mirror}<div class="mi-r">${jobs}${say}</div></div></section>` },
    wire: { glass: (s) => glass($(".mi", s)) },
  };
};
