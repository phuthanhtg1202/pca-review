/* YCT 1 Lesson 11: Xingxing's first Earth picnic. On the landing the child picks who (我, 星星, 熊猫, 猴子), picks plain or 爱,
   then taps a dish on the gingham blanket; the dish hops onto the big plate and the page says the sentence (吃 or 喝 comes with the dish).
   Every part of the lesson is a plate on the blanket. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, hear, store, btn, $, $$ }) => {
  const M = U.meta, W = U.who, MO = U.modes, F = U.foods;
  const st = () => ({ w: store.get("who", 1), m: store.get("mode", 1), f: store.get("food", 3) });
  const sentence = () => { const s = st(); return U.line(W[s.w][0], MO[s.m][0], F[s.f][0]); };
  const meaning = () => { const s = st(), f = F[s.f]; return `${W[s.w][1]} ${s.m ? "thích " : ""}${f[2] === "吃" ? "ăn" : "uống"} ${f[1]}.`; };
  const PLATE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="b" cx="24" cy="24" r="21"/><circle class="w" cx="24" cy="24" r="14"/><rect class="t" x="22.5" y="13" width="3" height="22" rx="1.5"/><rect class="t" x="19" y="12" width="2" height="8" rx="1"/><rect class="t" x="27" y="12" width="2" height="8" rx="1"/></svg>';
  const say = () => `<button type="button" class="say-all">${zh(sentence())}</button>${vi(meaning())}`;
  const dishes = () => { const s = st(); return F.map(([z, v, verb, i], k) => `<li><button type="button" class="dish" data-food="${k}" aria-pressed="${s.f === k}"><img src="assets/img/${i}.webp" alt=""><span>${zh(z)}<em>${esc(v)}</em></span></button></li>`).join(""); };
  const lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const chips = () => { const s = st(); return `<div class="tw-row" role="group" aria-label="Ai?"><span>Ai?</span>${W.map(([z, v], k) => `<button type="button" class="pill" data-who="${k}" aria-pressed="${s.w === k}">${zh(z)}<em>${esc(v)}</em></button>`).join("")}</div>
    <div class="tw-row" role="group" aria-label="Thích không?"><span>Thích?</span>${MO.map(([, z, v], k) => `<button type="button" class="pill" data-mode="${k}" aria-pressed="${s.m === k}">${zh(z)}<em>${v}</em></button>`).join("")}</div>`; };
  const gap = (t, a) => rich(t.replace("___", "（　）")).replace("（　）", `<span class="hole">${a ? rich(a) : "（　）"}</span>`);
  return {
    names: {
      review: { time: "复习", zh: "爱吃什么", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật lại từ mới, rồi bày sáu đĩa lên khăn picnic."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PLATE, walk: { zh: "爱吃什么", vi: "Bày đĩa lên khăn picnic" }, guide: "assets/img/guide.webp",
    landing: () => { const s = st(); return `<div class="pk-in">
      <div class="pk-text"><figure class="pk-hero"><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></figure><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="pk-mat"><h2>Chọn ai, chọn có thích không, rồi chạm một món trên khăn.</h2><div class="pk-pick">${chips()}</div>
        <ol class="dishes" aria-label="Khăn picnic">${dishes()}</ol>
        <div class="pk-plate" aria-hidden="true"><img src="assets/img/${F[s.f][3]}.webp" alt=""></div>
        <div class="w-say" aria-live="polite">${say()}</div></div></div>`; },
    start(root) {
      const redraw = (hop) => { const s = st(); $(".pk-pick", root).innerHTML = chips(); $(".dishes", root).innerHTML = dishes(); $(".w-say", root).innerHTML = say();
        const p = $(".pk-plate", root); $("img", p).src = `assets/img/${F[s.f][3]}.webp`; if (hop) { p.classList.remove("is-hop"); void p.offsetWidth; p.classList.add("is-hop"); } };
      root.addEventListener("click", (e) => {
        const b = e.target.closest("[data-who],[data-mode],[data-food]");
        if (b) {
          if ("who" in b.dataset) store.set("who", +b.dataset.who); else if ("mode" in b.dataset) store.set("mode", +b.dataset.mode); else store.set("food", +b.dataset.food);
          redraw("food" in b.dataset); K.say(sentence());
        } else if (e.target.closest(".say-all")) K.say(sentence());
      });
    },
    nav: (p, cur, i) => `<span class="plate p${i % 3}">${lesson(p) ? `<img src="${lesson(p).image}" alt="">` : ""}<b lang="zh-CN">${p.zh}</b></span><span class="nm"><time lang="zh-CN">${p.time}</time> ${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="wrap"><figure class="hs"><img src="${img}" alt=""></figure><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "match", "strokes", "practice"],
      4: ["chant", "swap", "words", "grammar", "look", "fill", "pair", "strokes", "practice"], 5: ["booktest", "bookread", "tricky", "practice"] },
    parts: {
      /* the book's chant, page 52 */
      chant: (x) => `<section class="field on-pale chant" data-part="chant"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">念一念</span> Bài vè ${zh("熊猫爱吃竹子")}</h3>
        <div class="row"><button class="btn btn-a" type="button" data-chant-play>Đọc mẫu</button><button class="btn btn-line" type="button" data-chant-play="slow">Đọc chậm</button></div></div>
        <p class="lead">Nghe cả bài, rồi chạm từng dòng để đọc theo. Dòng cuối đọc chữ ${zh("果")} thật nhanh, năm lần liền.</p>
        <ol class="ch-lines">${x.twister.map((l, i) => `<li data-i="${i}"><img src="${l.image}" alt=""><div><button type="button" class="ch-zh" data-say="${esc(l.zh)}">${zh(l.zh)}</button>${vi(l.vi)}</div></li>`).join("")}</ol></div></section>`,
      /* "Replace it with your favourite food": tap a dish, hear the last line with it */
      swap: (x) => `<section class="field swap" data-part="swap"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">换一换</span> ${esc(x.chain.title)}</h3></div>
        <p class="lead">${rich(x.chain.vi)} Chạm một món để nghe dòng cuối với món đó.</p>
        <p class="sw-line" aria-live="polite">${zh("我爱吃苹果，果果果果果。")}</p>
        <ul class="sw-dish">${x.chain.items.map(([t, v, im], i) => `<li><button type="button" data-sw="${i}"><img src="${im}" alt=""><span>${zh(t.split("，")[0])}</span></button></li>`).join("")}</ul></div></section>`,
      /* the book's Let's match, page 51: a question, three answers; the right one turns green */
      match: (x) => `<section class="field on-pale match" data-part="match"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">连一连</span> Nối câu hỏi với câu trả lời</h3></div>
        <p class="lead">Sách trang 51. Đọc câu hỏi, rồi chạm câu trả lời đúng.</p>
        <ol class="mt-list">${x.match.map(([q, qv], i) => `<li><div class="mt-q"><button type="button" class="ch-zh" data-say="${esc(q)}">${zh(q)}</button>${vi(qv)}</div>
          <div class="mt-a" role="group" aria-label="Câu trả lời">${x.match.map(([, , a], j) => `<button type="button" class="pill" data-mt="${i}-${j}" aria-pressed="false">${zh(a)}</button>`).join("")}</div><p class="mt-v" aria-live="polite"></p></li>`).join("")}</ol></div></section>`,
      /* the book's test, part 1: listen, look, true or false */
      booktest: (x) => `<section class="field" data-part="booktest"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">听一听</span> Nghe rồi nhìn hình: đúng hay sai?</h3></div>
        <p class="lead">Sách trang 53, câu 1 đến 4: bấm nghe, nhìn hình, rồi chọn đúng hay sai.</p>
        <ol class="bt">${x.test.map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><div class="bt-q"><button class="btn btn-m" type="button" data-say="${esc(t.say)}">Nghe câu ${i + 1}</button><p class="bt-say" hidden>${rich(t.say)}</p>
          <div class="row"><button type="button" class="tf" data-tf="Đúng">✓ Đúng</button><button type="button" class="tf" data-tf="Sai">✗ Sai</button></div><p class="fb" aria-live="polite"></p></div></li>`).join("")}</ol></div></section>`,
      /* the book's test, part 2: one word is missing; choose it from A to D */
      bookread: (x) => `<section class="field on-pale" data-part="bookread"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">读一读</span> Đọc rồi chọn từ còn thiếu</h3></div>
        <p class="lead">Câu 5 đến 8: đọc hai câu, rồi chạm chữ cái của từ còn thiếu.</p>
        <ul class="rb">${x.bank.map(([k, w]) => `<li><b>${k}</b>${zh(w)}</li>`).join("")}</ul>
        <ol class="rd" start="5">${x.read.map((r, i) => `<li data-i="${i}"><img src="${r.image}" alt=""><div><p class="rd-zh"><b>A</b> ${gap(r.q)}</p><p class="rd-zh"><b>B</b> ${gap(r.b)}</p>
          <div class="row">${x.bank.map(([k]) => `<button type="button" class="tf rd-k" data-k="${k}">${k}</button>`).join("")}</div><p class="fb" aria-live="polite"></p></div></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      chant(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-chant-play]"); if (!b) return; const rows = $$(".ch-lines li", sec);
          K.say(x.twister.map((l) => [l.zh]), { slow: b.dataset.chantPlay === "slow", each: (i) => rows.forEach((r, j) => r.classList.toggle("is-on", j === i)), onEnd: () => rows.forEach((r) => r.classList.remove("is-on")) });
        });
      },
      swap(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-sw]"); if (!b) return; const it = x.chain.items[+b.dataset.sw], t = x.chain.frame.replace("___", it[0]);
          $$("[data-sw]", sec).forEach((y) => y.setAttribute("aria-pressed", y === b)); $(".sw-line", sec).innerHTML = `${zh(t)}${vi(it[1])}`; K.say(t);
        });
      },
      match(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-mt]"); if (!b) return; const [i, j] = b.dataset.mt.split("-").map(Number), li = b.closest("li"), ok = i === j;
          $$("[data-mt]", li).forEach((c) => c.setAttribute("aria-pressed", c === b)); b.classList.toggle("is-right", ok); b.classList.toggle("is-wrong", !ok);
          $(".mt-v", li).innerHTML = ok ? `${esc(x.match[i][3])} Đúng rồi!` : "Chưa đúng. Thử câu khác nhé!"; if (ok) K.say([[x.match[i][0]], [x.match[i][2]]]);
        });
      },
      booktest(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-tf]"); if (!b) return; const li = b.closest("li"), t = x.test[+li.dataset.i], ok = b.dataset.tf === t.a;
          $$("[data-tf]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y.dataset.tf === t.a); y.classList.toggle("is-wrong", y === b && !ok); });
          $(".bt-say", li).hidden = false;
          $(".fb", li).innerHTML = `${ok ? "Đúng rồi! " : `Đáp án: ${t.a}. `}${esc(`“${t.vi}” `)}${esc(t.why)}`; K.say(t.say); });
      },
      bookread(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const li = b.closest("li"), r = x.read[+li.dataset.i], ok = b.dataset.k === r.a;
          if (!ok) { b.disabled = true; b.classList.add("is-wrong"); $(".fb", li).textContent = "Chưa hợp. Đọc lại hai câu nhé."; return; }
          const w = x.bank.find((k) => k[0] === r.a)[1], q = r.q.replace("___", w), a = r.b.replace("___", w);
          $$("[data-k]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y === b); });
          $$(".rd-zh", li).forEach((p, j) => { p.innerHTML = `<b>${j ? "B" : "A"}</b> ${gap(j ? r.b : r.q, w)}`; });
          $(".fb", li).innerHTML = `Đúng rồi! ${esc(`“${r.vi}” `)}${esc(r.why)}`; K.say([[q], [a]]); });
      },
    },
  };
};
