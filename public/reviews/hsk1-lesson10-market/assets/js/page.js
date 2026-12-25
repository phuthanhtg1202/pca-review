/* HSK 1 Lesson 10: a market stall. Goods on the counter say their price; the parts are price tags on a rail; lesson 1 has a till to pay at. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id), yuan = (v) => (v / 10).toLocaleString("vi-VN"); let g = 0;
  const BADGE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>', AWN = '<div class="awn" aria-hidden="true"></div>';
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi chợ qua sáu quầy."] },
      games: { time: "游戏", zh: "玩一玩", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "去买东西", vi: "Đi chợ qua sáu quầy" },
    landing: () => `<div class="mk"><img class="mk-bg" src="${U.hero.image}" alt="">${AWN}<div class="mk-sign"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="btn btn-w" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="mk-tb"><p class="mk-say" aria-live="polite"></p><div class="mk-gd"></div></div></div>`,
    start(root) { const box = $(".mk-gd", root), s = $(".mk-say", root), draw = () => { box.innerHTML = U.goods.map((x, i) => `<button type="button" data-g="${i}" aria-pressed="${i === g}" aria-label="${esc(x[2])}">${U.drawing(x[0])}<span class="tag">${yuan(x[3])} 元</span></button>`).join(""); s.innerHTML = `<button type="button" data-say="${U.goods[g][1]}">${zh(U.goods[g][1])}</button><span>${esc(U.goods[g][2])}</span>`; };
      box.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; g = +b.dataset.g; draw(); K.say(U.goods[g][1]); $(`[data-g="${g}"]`, box).focus(); }); draw(); },
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt="">${AWN}<div class="l-tag"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "till", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["fill", "look", "pair", "strokes", "practice"] },
    parts: {
      /* hear a price, lay down the right notes and coins */
      till: () => `<section class="field on-main" data-part="till"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">多少钱？</span> Đếm tiền trả</h3></div><div class="tl"><div class="tl-l" aria-live="polite"></div><div class="tl-r"><div class="tl-tray"></div><div class="tl-m"></div></div></div></div></section>`,
    },
    wire: {
      till(sec) { let i = 0, on = []; const L = $(".tl-l", sec), T = $(".tl-tray", sec), sum = () => on.reduce((a, k) => a + U.money[k][1], 0);
        $(".tl-m", sec).innerHTML = U.money.map((m, k) => `<button type="button" data-m="${k}" aria-label="${m[1] > 5 ? `${m[0]} tệ` : `${m[0]} hào`}">${U.cash(k)}</button>`).join("");
        const draw = () => { const x = U.goods[i], s = sum(), ok = s === x[3]; L.innerHTML = `${U.drawing(x[0])}<p class="tl-q">${ok ? zh(`${x[4]}。`) : zh("多少钱？")}</p><p>${ok ? `Đúng ${yuan(x[3])} tệ. Bán!` : s > x[3] ? "Đưa hơi nhiều rồi. Lấy bớt lại nhé." : `Nghe giá rồi đặt tiền lên khay. Đang có ${yuan(s)} tệ.`}</p><div class="row"><button type="button" class="${ok ? btn.line : btn.a}" data-say="${x[1]}">Nghe giá</button>${ok ? `<button type="button" class="${btn.a}" data-nx>Mua món khác</button>` : ""}</div>`; T.innerHTML = on.length ? on.map((k, j) => `<button type="button" data-t="${j}" aria-label="Lấy lại ${U.money[k][0]}">${U.cash(k)}</button>`).join("") : "<p>Khay tiền đang trống</p>"; return ok; };
        sec.addEventListener("click", (e) => { const m = e.target.closest("[data-m]"), t = e.target.closest("[data-t]"), n = e.target.closest("[data-nx]"); if (m && on.length < 12 && sum() !== U.goods[i][3]) { on.push(+m.dataset.m); on.sort((a, b) => a - b); K.say(draw() ? U.goods[i][4] : U.money[+m.dataset.m][2]); } if (t) { on.splice(+t.dataset.t, 1); draw(); } if (n) { i = (i + 1) % U.goods.length; on = []; draw(); K.say(U.goods[i][1]); } }); draw(); },
    },
  };
};
