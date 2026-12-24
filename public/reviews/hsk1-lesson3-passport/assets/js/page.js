/* HSK 1 Lesson 3: a passport. The landing is its data page (choose a country, hear the sentence); every part is an ink stamp. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, py, store, btn, $, $$ }) => {
  const M = U.meta, C = U.countries, cur = () => C.find((c) => c[0] === store.get("country")) || C[0];
  const RING = (n) => `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="38" stroke-dasharray="${n ? "3 4" : "none"}"/></svg>`;
  const STAMP = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="20"/><circle class="i" cx="24" cy="24" r="15"/><path class="p" d="M10 27l13-4 6-10 3 1-3 8 8-2 1 3-9 4-1 7-3 1-3-7-11 2z"/></svg>';
  const data = () => { const [z, v, code] = cur(); return `<p class="pp-say">${zh(`我是${z}人。`)}<button type="button" class="hear" data-say="我是${z}人。" aria-label="Nghe câu này">▶</button></p><p class="pp-vi">Tôi là người ${esc(v)}.</p><p class="mrz" aria-hidden="true">P&lt;${code}HSK&lt;&lt;ONE&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br>003${code}2026&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;03</p>`; };
  return {
    names: {
      review: { time: "复习", zh: "护照", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi qua sáu cửa kiểm tra."] },
      games: { time: "游戏", zh: "玩儿", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "做题", vi: "Tất cả câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: STAMP, walk: { zh: "过关", vi: "Qua sáu cửa kiểm tra" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="pp"><div class="pp-l"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Mở hộ chiếu</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
        <div class="pp-r"><div class="pp-pick" role="group" aria-label="Chọn nước của bạn">${C.map(([z, v]) => `<button type="button" data-ct="${z}" aria-pressed="${cur()[0] === z}">${esc(v)}</button>`).join("")}</div><div class="pp-data" aria-live="polite">${data()}</div></div></div>`,
    start(root) { root.addEventListener("click", (e) => { const b = e.target.closest("[data-ct]"); if (!b) return; store.set("country", b.dataset.ct); $$("[data-ct]", root).forEach((x) => x.setAttribute("aria-pressed", x === b)); $(".pp-data", root).innerHTML = data(); K.say(`我是${b.dataset.ct}人。`); }); },
    nav: (p, on, i) => `${RING(i % 2)}<time lang="zh-CN">${p.time}</time><b lang="zh-CN">${p.zh}</b><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text, stop }) => `<header class="l-head"><div class="pg-l"><img src="${img}" alt=""></div><div class="pg-r"><span class="big-stamp" aria-hidden="true">${RING(1)}<b lang="zh-CN">${stop.zh}</b></span><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["sounds", "grammar", "tricky", "fill", "look", "pair", "strokes", "practice"], 1: ["words", "talk", "grammar", "strokes", "practice"] },
  };
};
