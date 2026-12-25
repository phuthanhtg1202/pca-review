/* HSK 4B Lesson 19: a stage-high opera face. Six paint pots are six people who do well; each paints one part of the face */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const MASK = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M20 3C9 3 5 10 5 18c0 11 7 19 15 19s15-8 15-19C35 10 31 3 20 3z"/><path class="t" d="M10 18q4-5 7 0M23 18q3-5 7 0M14 28q6 4 12 0" fill="none"/></svg>';
  const stage = (box) => { const bs = [...box.querySelectorAll("[data-k]")], s = $(".st-s", box), f = $(".st-f", box), on = [];
    const tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${rich(z)}</button><p>${esc(v)}</p>`; };
    bs.forEach((b, i) => { b.onclick = () => { if (!on.includes(i)) on.push(i); f.innerHTML = U.face(on, i); b.classList.add("is-got"); bs.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); const all = on.length === 6; box.classList.toggle("is-full", all); tell(U.stars[i][1], U.stars[i][2] + (all ? " Mặt nạ đã tô xong!" : "")); K.say(U.stars[i][1]); }; });
    f.innerHTML = U.face([], null); tell("你想请谁来？", "Bạn muốn mời ai lên sân khấu? Chọn một hũ màu."); };
  const face = `<div class="st-f"></div>`, say = `<div class="st-s" aria-live="polite"></div>`, pots = `<div class="st-p" role="group" aria-label="Sáu hũ màu">${U.stars.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false" style="--c:${U.paint[i][0]};--t:${U.paint[i][1]}">${zh(r[0])}</button>`).join("")}</div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi qua một ngày ở nhà hát."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: MASK, walk: { zh: "剧院的一天", vi: "Một ngày ở nhà hát" },
    landing: () => `<div class="st"><div class="st-l"><h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p>${pots}${say}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${face}</div>`,
    start: (root) => stage($(".st", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><img src="${img}" alt=""></header>`,
    order: { 1: ["words", "talk", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "mask", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { mask: () => `<section class="field" data-part="mask"><div class="st is-in"><div class="st-l">${pots}${say}</div>${face}</div></section>` },
    wire: { mask: (s) => stage($(".st", s)) },
  };
};
