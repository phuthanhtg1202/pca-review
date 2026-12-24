/* YCT 1 Lesson 8: a toy town on a play mat. On the landing the child picks who (我, 我们, 妈妈, 姐姐), picks 去 or 在, then taps a
   building; the little bus drives along the road to it and the page says the sentence. Every part of the lesson is a bus stop. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, store, btn, $, $$ }) => {
  const M = U.meta, W = U.who, P = U.places;
  const st = () => ({ w: store.get("who", 0), v: store.get("verb", "去"), p: store.get("place", 2) });
  const sentence = () => { const s = st(); return U.line(W[s.w][0], s.v, P[s.p][0]); };
  const meaning = () => { const s = st(), p = P[s.p]; return `${W[s.w][1]} ${s.v === "去" ? p[2] : p[3]}.`; };
  const BUS = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><rect class="b" x="4" y="12" width="40" height="22" rx="6"/><rect class="w" x="9" y="16" width="8" height="7" rx="1.5"/><rect class="w" x="20" y="16" width="8" height="7" rx="1.5"/><rect class="w" x="31" y="16" width="8" height="7" rx="1.5"/><circle class="t" cx="14" cy="36" r="5"/><circle class="t" cx="34" cy="36" r="5"/></svg>';
  const say = () => `<button type="button" class="say-all">${zh(sentence())}</button>${vi(meaning())}`;
  const town = () => { const s = st(); return `${P.map(([z, v, , , i], k) => `<li><button type="button" class="blk b${k}" data-place="${k}" aria-pressed="${s.p === k}"><img src="assets/img/${i}.webp" alt=""><span>${zh(z)}<em>${esc(v)}</em></span></button></li>`).join("")}`; };
  const lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const chips = () => { const s = st(); return `<div class="tw-row" role="group" aria-label="Ai?"><span>Ai?</span>${W.map(([z, v], k) => `<button type="button" class="pill" data-who="${k}" aria-pressed="${s.w === k}">${zh(z)}<em>${esc(v)}</em></button>`).join("")}</div>
    <div class="tw-row" role="group" aria-label="Đi hay ở?"><span>Làm gì?</span>${[["去", "đi"], ["在", "ở"]].map(([z, v]) => `<button type="button" class="pill" data-verb="${z}" aria-pressed="${s.v === z}">${zh(z)}<em>${v}</em></button>`).join("")}</div>`; };
  return {
    names: {
      review: { time: "复习", zh: "去哪儿", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật lại từ mới, rồi lái xe buýt qua sáu trạm."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BUS, walk: { zh: "去哪儿", vi: "Xe buýt đi đâu?" }, guide: "assets/img/guide.webp",
    landing: () => { const s = st(); return `<div class="tt-in">
      <div class="tt-text"><figure class="tt-hero"><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></figure><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="tt-town"><h2>Chọn người, chọn đi hay ở, rồi chạm một ngôi nhà.</h2><div class="tt-pick">${chips()}</div>
        <ol class="blocks" aria-label="Thị trấn">${town()}</ol>
        <div class="road" aria-hidden="true"><i class="bus" style="--at:${s.p}">${BUS}</i></div>
        <div class="w-say" aria-live="polite">${say()}</div></div></div>`; },
    start(root) {
      const redraw = () => { const s = st(); $(".tt-pick", root).innerHTML = chips(); $(".blocks", root).innerHTML = town(); $(".bus", root).style.setProperty("--at", s.p); $(".w-say", root).innerHTML = say(); };
      root.addEventListener("click", (e) => {
        const b = e.target.closest("[data-who],[data-verb],[data-place]");
        if (b) {
          if ("who" in b.dataset) store.set("who", +b.dataset.who); else if ("verb" in b.dataset) store.set("verb", b.dataset.verb); else store.set("place", +b.dataset.place);
          redraw(); K.say(sentence());
        } else if (e.target.closest(".say-all")) K.say(sentence());
      });
    },
    nav: (p, cur, i) => `<span class="stop s${i % 3}">${lesson(p) ? `<img src="${lesson(p).image}" alt="">` : ""}<b lang="zh-CN">${p.zh}</b></span><span class="nm"><time lang="zh-CN">${p.time}</time> ${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="wrap"><figure class="hs"><img src="${img}" alt=""></figure><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "match", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["chant", "words", "grammar", "look", "fill", "pair", "strokes", "practice"] },
    parts: {
      chant: (x) => `<section class="field on-pale chant" data-part="chant"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">读一读，指一指</span> Bài vè ${zh("鼻子在这儿")}</h3>
        <div class="row"><button class="btn btn-a" type="button" data-chant-play>Đọc mẫu</button><button class="btn btn-line" type="button" data-chant-play="slow">Đọc chậm</button></div></div>
        <p class="lead">Nghe cả bài, rồi chạm từng dòng để đọc theo. Đọc đến đâu, chỉ vào mũi, tai, mắt, tóc của mình đến đó. Dòng cuối thì giơ tay ra xa.</p>
        <ol class="ch-lines">${x.chant.map((l, i) => `<li data-i="${i}"><img src="${l.image}" alt=""><div><button type="button" class="ch-zh" data-say="${esc(l.zh)}">${zh(l.zh)}</button>${vi(l.vi)}</div></li>`).join("")}</ol></div></section>`,
      /* the book's 连一连: a question, three answers; the right one turns green */
      match: (x) => `<section class="field match" data-part="match"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">连一连</span> Nối câu hỏi với câu trả lời</h3></div>
        <p class="lead">Sách trang 36. Đọc câu hỏi, rồi chạm câu trả lời đúng.</p>
        <ol class="mt-list">${x.match.map(([q, qv], i) => `<li><div class="mt-q"><button type="button" class="ch-zh" data-say="${esc(q)}">${zh(q)}</button>${vi(qv)}</div>
          <div class="mt-a" role="group" aria-label="Câu trả lời">${x.match.map(([, , a], j) => `<button type="button" class="pill" data-mt="${i}-${j}" aria-pressed="false">${zh(a)}</button>`).join("")}</div><p class="mt-v" aria-live="polite"></p></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      chant(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-chant-play]"); if (!b) return; const rows = $$(".ch-lines li", sec);
          K.say(x.chant.map((l) => [l.zh]), { slow: b.dataset.chantPlay === "slow", each: (i) => rows.forEach((r, j) => r.classList.toggle("is-on", j === i)), onEnd: () => rows.forEach((r) => r.classList.remove("is-on")) });
        });
      },
      match(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-mt]"); if (!b) return; const [i, j] = b.dataset.mt.split("-").map(Number), li = b.closest("li"), ok = i === j;
          $$("[data-mt]", li).forEach((c) => c.setAttribute("aria-pressed", c === b)); b.classList.toggle("is-right", ok); b.classList.toggle("is-wrong", !ok);
          $(".mt-v", li).innerHTML = ok ? `${esc(x.match[i][3])} Đúng rồi!` : "Chưa đúng. Thử câu khác nhé!"; if (ok) K.say([[x.match[i][0]], [x.match[i][2]]]);
        });
      },
    },
  };
};
