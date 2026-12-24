/* HSK 1 Lesson 5: a calendar. The landing shows the current month; a tap on a day tears off its sheet and reads the date. The navigation is one week. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, now = new Date(), VI = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"]; let y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
  const RING = '<svg class="hand" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M62 9C32 3 8 24 8 52s22 41 47 39 39-22 37-46S70 7 40 12"/></svg>';
  const BADGE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="5" y="8" width="38" height="36" rx="5"/><path class="t" d="M5 18V13a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v5z"/><path class="p" d="M29 21c-8-2-14 2-14 9s6 10 11 9 9-5 8-11-6-9-13-7"/></svg>';
  const words = () => { const w = new Date(y, m, d).getDay(); return { w, mo: `${U.num(m + 1)}月`, da: `${U.num(d)}号`, we: `星期${U.WEEK[w]}` }; };
  const sheet = () => { const s = words(); return `<p class="sh-top"><span>Tháng ${m + 1}, ${y}</span></p><p class="sh-num">${d}${RING}</p><p class="sh-vi">${VI[s.w]}</p><button type="button" class="sh-say" aria-label="Nghe đọc ngày này">${zh(`${s.mo}${s.da}`)}<br>${zh(`${s.we}。`)}</button>`; };
  const grid = () => { const first = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(); return `<table class="cal"><thead><tr>${[..."一二三四五六日"].map((c, i) => `<th lang="zh-CN"><abbr title="${VI[(i + 1) % 7]}">${c}</abbr></th>`).join("")}</tr></thead><tbody>${Array.from({ length: Math.ceil((first + n) / 7) }, (_, r) => `<tr>${Array.from({ length: 7 }, (_, c) => { const k = r * 7 + c - first + 1; return k < 1 || k > n ? "<td></td>" : `<td><button type="button" data-day="${k}"${k === d ? ' aria-current="date"' : ""}>${k}</button></td>`; }).join("")}</tr>`).join("")}</tbody></table>`; };
  const play = () => { const s = words(); K.say([["今天"], [s.mo], [s.da], [s.we]], { each() {} }); };
  return {
    names: {
      review: { time: "复习", zh: "一个星期", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi hết một tuần từ thứ Hai đến thứ Bảy."] },
      games: { time: "游戏", zh: "玩一玩", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "做一做", vi: "Tất cả câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "一个星期", vi: "Một tuần của tôi" },
    landing: () => `<div class="desk"><div class="d-l"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div><img src="${U.hero.image}" alt=""></div>
      <div class="d-r"><div class="d-m"><button type="button" class="mv" data-mv="-1" aria-label="Tháng trước">‹</button><h2>Chạm vào một ngày để nghe</h2><button type="button" class="mv" data-mv="1" aria-label="Tháng sau">›</button></div><div class="d-cal"><div class="d-grid">${grid()}</div><div class="sheet" aria-live="polite">${sheet()}</div></div></div></div>`,
    start(root) { const draw = () => { $(".d-grid", root).innerHTML = grid(); const s = $(".sheet", root); s.innerHTML = sheet(); s.classList.remove("is-torn"); void s.offsetWidth; s.classList.add("is-torn"); };
      root.addEventListener("click", (e) => { const b = e.target.closest("[data-day]"), v = e.target.closest("[data-mv]"); if (b) { d = +b.dataset.day; draw(); play(); $(`[data-day="${d}"]`, root).focus(); } else if (v) { const t = new Date(y, m + +v.dataset.mv, 1); y = t.getFullYear(); m = t.getMonth(); d = 1; draw(); } else if (e.target.closest(".sh-say")) play(); }); },
    nav: (p, cur, i) => `<i lang="zh-CN">${"一二三四五六日"[i]}</i><b lang="zh-CN">${p.zh}</b><span>${esc(p.vi)}</span>${cur ? RING : ""}`,
    head: ({ img, title, text, stop }) => { const i = ["lesson-1", "lesson-2", "lesson-3", "lesson-4", "review", "games", "questions"].findIndex((x) => location.hash.includes(x)); return `<header class="l-head"><img src="${img}" alt=""><div class="lh"><div class="sheet"><p class="sh-top"><span lang="zh-CN">星期${"一二三四五六日"[Math.max(0, i)]}</span></p><p class="sh-kai" lang="zh-CN">${stop.zh}</p></div><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`; },
    order: { 1: ["words", "talk", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["fill", "look", "pair", "strokes", "practice"] },
  };
};
