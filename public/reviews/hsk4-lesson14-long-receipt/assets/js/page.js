/* HSK 4B Lesson 14: a paper receipt on a pink counter. Tap a thing: the printer adds its line and the total goes up */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const SLIP = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M8 3h24v34l-4-4-4 4-4-4-4 4-4-4-4 4z"/><path class="t" d="M13 12h14M13 19h14M13 26h8" fill="none"/></svg>';
  const till = (box) => { const bs = [...box.querySelectorAll("[data-k]")], list = $(".rl", box), sum = $(".rs", box), s = $(".rc-s", box), got = [];
    const tell = (z, v) => { s.innerHTML = `<button type="button" data-say="${esc(z)}">${zh(z)}</button><p>${esc(v)}</p>`; };
    const draw = (n) => { list.innerHTML = U.goods.map((_, i) => { const r = U.goods[got[i]]; return r ? `<li class="${i === got.length - 1 && n ? "is-new" : ""}">${zh(r[0])}<i></i><b>${r[1]}</b></li>` : "<li class=\"no\"><i></i></li>"; }).join(""); sum.innerHTML = `<span>Tổng cộng</span><b>¥${got.reduce((a, i) => a + U.goods[i][1], 0)}</b>`; $(".tear", box).hidden = !got.length; };
    bs.forEach((b, i) => { b.onclick = () => { const r = U.goods[i], isNew = !got.includes(i); if (isNew) got.push(i); b.classList.add("is-got"); bs.forEach((x, k) => x.setAttribute("aria-pressed", k === i)); draw(isNew); tell(r[2], got.length === 6 && isNew ? `${r[3]} Đủ sáu món rồi, tỉnh táo chút nào!` : r[3]); K.say(r[2]); }; });
    $(".tear", box).onclick = () => { got.length = 0; bs.forEach((x) => { x.classList.remove("is-got"); x.setAttribute("aria-pressed", false); }); draw(); tell("太多了！冷静一点儿！", "Nhiều quá rồi! Tỉnh táo chút nào! Chọn lại từ đầu."); K.say("太多了！冷静一点儿！"); };
    draw(); tell("你想买什么？", "Bạn muốn mua gì? Chạm vào một món."); };
  const goods = `<div class="rc-g" role="group" aria-label="Sáu món trên quầy">${U.goods.map((r, i) => `<button type="button" data-k="${i}" aria-pressed="false">${U.thing(i)}<span>${zh(r[0])}</span></button>`).join("")}</div>`, say = `<div class="rc-s" aria-live="polite"></div>`, slip = (h) => `<div class="slot"><div class="paper">${h}<ol class="rl"></ol><p class="rs"></p><button type="button" class="tear" hidden>Xé hoá đơn, chọn lại</button></div></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi in đủ sáu dòng hoá đơn."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SLIP, walk: { zh: "我的购物单", vi: "Hoá đơn của tôi" },
    landing: () => `<div class="rc"><div class="rc-l">${goods}${say}</div>${slip(`<h1>${rich(M.title)}</h1><p class="ln">${esc(M.line)}</p>`)}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div>`,
    start: (root) => till($(".rc", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p><i class="bar"></i></div></header>`,
    order: { 1: ["words", "talk", "till", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["talk", "words", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { till: () => `<section class="field" data-part="till"><div class="rc is-in"><div class="rc-l">${goods}${say}</div>${slip("")}</div></section>` },
    wire: { till: (s) => till($(".rc", s)) },
  };
};
