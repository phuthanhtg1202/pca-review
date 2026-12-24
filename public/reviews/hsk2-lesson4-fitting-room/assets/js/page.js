/* HSK 2 Lesson 4: a fitting room. Choose a piece and a colour; Xiaoxue wears it and the whole room takes that colour. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const SHIRT = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M17 6q7 6 14 0l13 7-5 11-6-3v21H15V21l-6 3L4 13z"/><path class="p" d="M24 20l2.500 5 5.500.8-4 4 1 5.500-5-2.600-5 2.600 1-5.500-4-4 5.500-.8z"/></svg>';
  const other = (n) => [0, 1, 2].map((k) => (n + k) % U.why.length).sort((a, b) => ((a * 3 + n) % 4) - ((b * 3 + n) % 4));
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi hết buổi mua sắm."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SHIRT, walk: { zh: "去商场", vi: "Một buổi mua sắm" },
    landing: () => `<div class="fr"><div class="fr-t"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="fr-m"></div><div class="fr-c"><div class="fr-i" role="group" aria-label="Chọn món đồ"></div><div class="fr-k" role="group" aria-label="Chọn màu"></div><div class="fr-s" aria-live="polite"></div></div></div>`,
    start(root) {
      const box = $(".fr", root), st = [0, 1, 2]; let it = 0;
      const draw = () => { const c = st[it]; box.style.setProperty("--room", U.colors[c][3]); $(".fr-m", box).innerHTML = U.doll(st);
        $(".fr-i", box).innerHTML = U.items.map((x, i) => `<button type="button" data-item="${i}" aria-pressed="${i === it}">${zh(x[0])}<small>${esc(x[2])}</small></button>`).join("");
        $(".fr-k", box).innerHTML = U.colors.map((x, i) => `<button type="button" data-color="${i}" aria-pressed="${i === c}"><i style="background:${x[2]}"></i>${zh(x[0])}</button>`).join("");
        $(".fr-s", box).innerHTML = `<button type="button" data-say="${U.buy(it, c)}">${zh(U.buy(it, c))}</button><p>${esc(U.buyVi(it, c))}</p><p class="fr-h">Nói gọn:</p><button type="button" data-say="${U.short(c)}">${zh(U.short(c))}</button>`; };
      box.addEventListener("click", (e) => { const a = e.target.closest("[data-item]"), c = e.target.closest("[data-color]"); if (a) { it = +a.dataset.item; draw(); K.say(U.buy(it, st[it])); $(`button[data-item="${it}"]`, box).focus(); } if (c) { st[it] = +c.dataset.color; draw(); K.say(U.buy(it, st[it])); $(`[data-color="${st[it]}"]`, box).focus(); } }); draw();
    },
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "why", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "fill", "look", "pair", "strokes", "practice"] },
    parts: { why: () => `<section class="field on-main" data-part="why"><div class="wrap"><div class="h3"><h3>Vì sao thế?</h3></div><p class="lead">Chọn một lý do, rồi tìm kết quả khớp với nó.</p><div class="wy"><div class="wy-a" role="group" aria-label="Lý do"></div><div class="wy-b" aria-live="polite"></div></div></div></section>` },
    wire: { why(sec) { let n = 0, ok = false, bad = []; const draw = () => { $(".wy-a", sec).innerHTML = U.why.map((w, i) => `<button type="button" data-cause="${i}" aria-pressed="${i === n}">${zh(w[0])}<small>${esc(w[1])}</small></button>`).join(""); $(".wy-b", sec).innerHTML = other(n).map((i) => `<button type="button" data-so="${i}" class="${ok && i === n ? "is-ok" : bad.includes(i) ? "is-no" : ""}"${ok && i !== n || bad.includes(i) ? " disabled" : ""}>${zh(U.why[i][2])}<small>${esc(U.why[i][3])}</small></button>`).join("") + `<p>${ok ? "Đúng rồi, đọc cả câu nhé." : bad.length ? "Chưa khớp, thử câu khác." : ""}</p>`; };
      sec.addEventListener("click", (e) => { const a = e.target.closest("[data-cause]"), b = e.target.closest("[data-so]"); if (a) { n = +a.dataset.cause; ok = false; bad = []; draw(); K.say(U.why[n][0]); } if (b) { if (+b.dataset.so === n) { ok = true; K.say(U.why[n][0] + U.why[n][2]); } else bad.push(+b.dataset.so); draw(); } }); draw(); } },
  };
};
