/* HSK 4B Lesson 13: a revolving lantern in the dark. Choose a festival: the lantern turns to that side and glows */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), ORDER = [...U.lessons.map((l) => `lesson-${l.id}`), "review", "games", "bank"];
  const LAMP = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="t" d="M20 1v6M20 32v7" fill="none"/><path class="o" d="M11 7h18l6 12-6 13H11L5 19z"/></svg>';
  /* a moon that grows with every part of the page */
  const moon = (id) => { const f = (ORDER.indexOf(id) + 1) / ORDER.length, c = Math.cos(Math.PI * f); return `<svg class="moon" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/><path d="M20 3A17 17 0 0 1 20 37A${Math.max(.1, Math.abs(c) * 17).toFixed(1)} 17 0 0 ${c > 0 ? 0 : 1} 20 3z"/></svg>`; };
  const lamp = (box) => { const bs = [...box.querySelectorAll("[data-k]")], fs = [...box.querySelectorAll(".f")], body = $(".body", box), s = $(".ln-s", box); let turn = 0, at = 0;
    const tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${zh(z)}</button><p>${esc(v)}</p>`; };
    const go = (i, quiet) => { let d = (i - at + 6) % 6; if (d > 3) d -= 6; turn += d; at = i; body.style.transform = `rotateY(${turn * -60}deg)`; fs.forEach((f, k) => f.classList.toggle("is-on", k === i)); if (quiet) return; bs.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); const r = U.sides[i]; tell(r[1], r[2]); K.say(r[1]); };
    bs.forEach((b, i) => { b.onclick = () => go(i); }); $(".lan", box).onclick = () => go((at + 1) % 6); go(4, true);
    tell("今天是什么节日？", "Hôm nay là ngày lễ gì? Chọn một ngày, hoặc chạm vào đèn cho đèn quay."); };
  const lan = `<div class="lan" aria-hidden="true"><i class="cord"></i><i class="cap"></i><div class="room"><div class="body">${U.sides.map((r, i) => `<div class="f" style="--a:${i * 60}deg">${U.side(i)}</div>`).join("")}</div></div><i class="cap is-low"></i><i class="tas"></i></div>`;
  const pick = `<div class="ln-p" role="group" aria-label="Sáu ngày lễ">${U.sides.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${zh(r[0])}</button>`).join("")}</div>`, say = `<div class="ln-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi thắp sáng sáu mặt đèn."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: LAMP, walk: { zh: "一年的节日", vi: "Ngày vui trong năm" },
    landing: () => `<div class="ln"><div class="ln-t"><h1>${rich(M.title)}</h1><p class="li">${esc(M.line)}</p><p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>${lan}<div class="ln-r">${pick}${say}</div></div>`,
    start: (root) => lamp($(".ln", root)),
    nav: (p) => `${moon(p.id)}<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div><figure><i></i><img src="${img}" alt=""><i></i></figure></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["lamp", "words", "talk", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { lamp: () => `<section class="field" data-part="lamp"><div class="ln is-in">${lan}<div class="ln-r">${pick}${say}</div></div></section>` },
    wire: { lamp: (s) => lamp($(".ln", s)) },
  };
};
