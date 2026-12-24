/* YCT 1 Lesson 4: a dollhouse with its front wall open. On the landing the child moves their own family into the rooms
   (and the pets into the garden); the page counts the people and says the sentence. Every part of the lesson is a lit window. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, store, btn, $, $$ }) => {
  const M = U.meta, F = U.family, PETS = U.pets, CN = " 一两三四五六七";
  const on = () => store.get("family", ["爸爸", "妈妈"]), pets = () => store.get("pets", []);
  const people = () => F.filter((f) => on().includes(f[0])), animals = () => PETS.filter((p) => pets().includes(p[0]));
  const count = () => `我家有${CN[people().length + 1]}口人。`;
  const petLine = () => { const a = animals(); return a.length ? `我有${a.map((p) => `一只${p[0]}`).join("和")}。` : ""; };
  const ROOF = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="r" d="M4 22L24 5l20 17z"/><rect class="o" x="9" y="21" width="30" height="22" rx="2"/><rect class="w" x="14" y="26" width="8" height="8"/><rect class="w" x="27" y="26" width="8" height="8"/><rect class="d" x="21" y="35" width="6" height="8"/></svg>';
  const say = () => {
    const p = people(), names = p.map((f) => f[0]);
    const t = p.length ? `我家有${CN[p.length + 1]}口人，${names.join("、")}和我。` : "我家有一口人。";
    const viT = p.length ? `Nhà tớ có ${p.length + 1} người: ${p.map((f) => f[1]).join(", ")} và tớ.` : "Nhà tớ có một người.";
    const pl = petLine(), a = animals();
    return `<button type="button" class="say-all">${zh(t)}${pl ? `<br>${zh(pl)}` : ""}</button>${vi(viT + (a.length ? ` Tớ có ${a.map((x) => `một ${x[1]}`).join(" và ")}.` : ""))}`;
  };
  const play = () => K.say([[count()], ...people().map((f) => [f[0]]), ...(people().length ? [["和我"]] : []), ...(petLine() ? [[petLine()]] : [])]);
  const rooms = () => {
    const cells = [["我", "tớ", ""], ...people().map((f) => [f[0], f[1], f[2]])]; while (cells.length < 6) cells.push(null);
    return cells.map((c, i) => (c ? `<li class="room is-in${i ? "" : " is-me"}">${c[2] ? `<img src="assets/img/${c[2]}.webp" alt="">` : '<span class="me" aria-hidden="true">★</span>'}<span class="nm">${zh(c[0])}</span></li>` : '<li class="room" aria-hidden="true"></li>')).join("");
  };
  const garden = () => animals().map((a) => `<li><img src="assets/img/${a[2]}.webp" alt=""><span>${zh(a[0])}</span></li>`).join("");
  const lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const stick = ([z, v, i], kind) => `<li><button type="button" class="stk" data-${kind}="${z}" aria-pressed="${(kind === "fam" ? on() : pets()).includes(z)}"><img src="assets/img/${i}.webp" alt=""><span>${zh(z)}<em>${v}</em></span></button></li>`;
  return {
    names: {
      review: { time: "复习", zh: "我的家", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật lại từ mới, rồi giúp Tinh Tinh thắp sáng sáu ô cửa sổ."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: ROOF, walk: { zh: "我的家", vi: "Thắp đèn cửa sổ" }, guide: "assets/img/guide.webp",
    landing: () => `<div class="dh-in">
      <div class="dh-text"><figure class="dh-hero"><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></figure><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="dh-house"><div class="roof" aria-hidden="true"></div><ol class="rooms" aria-label="Các phòng trong nhà">${rooms()}</ol><ul class="garden" aria-label="Vườn">${garden()}</ul></div>
      <div class="dh-pick"><h2>Nhà bạn có ai? Chạm để đưa vào nhà.</h2><ul class="fam">${F.map((f) => stick(f, "fam")).join("")}${PETS.map((p) => stick(p, "pet")).join("")}</ul>
        <div class="w-say" aria-live="polite">${say()}</div></div></div>`,
    start(root) {
      const redraw = () => { $(".rooms", root).innerHTML = rooms(); $(".garden", root).innerHTML = garden(); $(".w-say", root).innerHTML = say(); };
      root.addEventListener("click", (e) => {
        const b = e.target.closest("[data-fam],[data-pet]");
        if (b) {
          const fam = "fam" in b.dataset, key = fam ? "family" : "pets", z = fam ? b.dataset.fam : b.dataset.pet, l = fam ? on() : pets();
          store.set(key, l.includes(z) ? l.filter((x) => x !== z) : [...l, z]); b.setAttribute("aria-pressed", (fam ? on() : pets()).includes(z)); redraw(); K.say(z);
        } else if (e.target.closest(".say-all")) play();
      });
    },
    nav: (p, cur, i) => `<span class="win w${i % 3}">${lesson(p) ? `<img src="${lesson(p).image}" alt="">` : ""}<b lang="zh-CN">${p.zh}</b></span><span class="nm"><time lang="zh-CN">${p.time}</time> ${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="wrap"><figure class="hs"><img src="${img}" alt=""></figure><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["chant", "look", "fill", "pair", "strokes", "practice"] },
    parts: {
      chant: (x) => `<section class="field on-pale chant" data-part="chant"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">儿歌</span> Bài hát ${zh("我爱我的家")}</h3>
        <div class="row"><button class="btn btn-a" type="button" data-chant-play>Hát mẫu</button><button class="btn btn-line" type="button" data-chant-play="slow">Hát chậm</button></div></div>
        <p class="lead">Nghe cả bài, rồi chạm từng dòng để hát theo. Hát xong, đổi tên người trong bài thành người nhà mình.</p>
        <ol class="ch-lines">${x.chant.map((l, i) => `<li data-i="${i}"><img src="${l.image}" alt=""><div><button type="button" class="ch-zh" data-say="${esc(l.zh)}">${zh(l.zh)}</button>${vi(l.vi)}</div></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      chant(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-chant-play]"); if (!b) return; const rows = $$(".ch-lines li", sec);
          K.say(x.chant.map((l) => [l.zh]), { slow: b.dataset.chantPlay === "slow", each: (i) => rows.forEach((r, j) => r.classList.toggle("is-on", j === i)), onEnd: () => rows.forEach((r) => r.classList.remove("is-on")) });
        });
      },
    },
  };
};
