/* YCT 1 Lesson 10: a night trip around the world. Xingxing comes from a planet with no clocks; Yueyue teaches him Earth time.
   The parts hang on a world-clock wall, each brass clock set to the time of its part; the open one glows gold. The landing clock shows the real time now.
   Signature: the clock game (turn the hands, hear the time, or hear a time and set it), "I am the clock" and live clocks for four places. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, hear, toneLine, store, btn, $, $$ }) => {
  const M = U.meta, C = window.PCA_CLOCK, L = (id) => U.lessons.find((x) => x.id === id);
  const WALL = { review: [9, 0], games: [10, 30], bank: [12, 0] }, at = (p) => (p.x && p.x.clock) || WALL[p.id] || [12, 0];
  const STAR = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="st" cx="24" cy="24" r="20"/><path class="st-in" d="M24 24V11M24 24l8 5" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
  /* say a time as recorded pieces: 现在 + hour + minute */
  const tell = (h, m, pre = ["现在"], post = []) => K.say([...pre, ...C.parts(h, m), ...post].filter(Boolean));
  const line = (h, m, a = "现在", b = "。") => `${a}${C.say(h, m)}${b}`;
  const live = (el, fn) => { fn(); const t = setInterval(() => (el.isConnected ? fn() : clearInterval(t)), 15000); };
  const now = () => C.now();
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật các thẻ từ, rồi đưa Tinh Tinh đi một vòng, thắp sáng đủ sáu chiếc đồng hồ."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò nhỏ, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: STAR, walk: { zh: "一天", vi: "Một ngày, sáu chiếc đồng hồ" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="land-in"><div class="land-ask"><p class="land-kick">YCT 1 · Bài 10 · Một vòng quanh thế giới</p><h1><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.title)}</button></h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
        <button class="land-clock" type="button" id="landClock" aria-live="polite"></button></div>`,
    start(root) { const b = $("#landClock", root); live(b, () => { const [h, m] = now(); b.innerHTML = `${C.draw(h, m, { cls: "big" })}<span class="land-now">${rich(line(h, m))}<small>Đồng hồ của bạn: ${C.hm(h, m)}. Chạm để nghe.</small></span>`; b.dataset.t = `${h}:${m}`; });
      b.addEventListener("click", () => { const [h, m] = b.dataset.t.split(":").map(Number); tell(h, m); }); },
    nav: (p) => `${C.draw(...at(p), { nums: false, fine: false, cls: "nav-ck" })}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text, stop }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-plate"><div class="l-ck">${C.draw(...at(stop || {}))}</div><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "clockgame", "strokes", "practice"], 2: ["talk", "words", "grammar", "iamclock", "pair", "strokes", "practice"], 3: ["song", "talk", "words", "grammar", "myday", "strokes", "practice"], 4: ["story", "talk", "words", "grammar", "world", "practice"], 5: ["booktest", "bookread", "tricky", "practice"] },
    parts: {
      /* the clock game: turn the hands, or hear a time and set it */
      clockgame: () => `<section class="field on-pale" data-part="clockgame"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">转一转</span> Quay kim đồng hồ</h3></div>
        <p class="lead">Bấm nút để quay kim giờ và kim phút, rồi nghe đồng hồ nói giờ. Bấm “Đố mình” để nghe một giờ bí mật và tự đặt kim cho đúng.</p>
        <div class="cg"><div class="cg-face"></div><div class="cg-side"><p class="cg-dig"></p><p class="cg-zh"></p>
          <div class="cg-keys"><span>Kim giờ</span><button type="button" class="key" data-k="h:-1" aria-label="Lùi một giờ">−</button><button type="button" class="key" data-k="h:1" aria-label="Thêm một giờ">+</button>
            <span>Kim phút</span><button type="button" class="key" data-k="m:-5" aria-label="Lùi năm phút">−</button><button type="button" class="key" data-k="m:5" aria-label="Thêm năm phút">+</button></div>
          <div class="row"><button class="${btn.a}" type="button" data-k="say">Nghe giờ này</button><button class="${btn.line}" type="button" data-k="quiz">Đố mình</button></div><p class="fb" aria-live="polite"></p></div></div></div></section>`,
      /* "I am the clock", page 45: arms are the hands */
      iamclock: () => `<section class="field" data-part="iamclock"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">我是钟</span> Mình là đồng hồ</h3></div>
        <p class="lead">Trò chơi trong sách: đứng lên, giơ hai tay làm kim đồng hồ. Tay ngắn là kim giờ, tay dài là kim phút. Nghe giờ, làm tay, rồi chạm “Xem tay” để kiểm tra.</p>
        <div class="ic"><div class="ic-ask"></div><div class="ic-fig" aria-live="polite"></div></div></div></section>`,
      /* the song 现在几点？, page 47 */
      song: (x) => `<section class="field on-main twist song" data-twist><div class="wrap">
        <div class="h3"><h3><span lang="zh-CN">现在几点？</span> Bài hát “Bây giờ mấy giờ?”</h3><div class="row"><button class="${btn.a}" type="button" data-twist-play>Hát mẫu</button><button class="${btn.line}" type="button" data-twist-play="slow">Hát chậm</button></div></div>
        <p class="lead">Nắm tay nhau thành vòng tròn và xoay như kim đồng hồ. Đến “一一一” giơ một ngón tay, đến “三三三” giơ ba ngón tay!</p>
        <ol>${x.twister.map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><button type="button" data-say="${t.zh}">${toneLine(K.pinyinOf(t.zh), { w: 90, h: 64, cls: "light" })}<span class="tw-zh">${zh(t.zh)}</span></button>${vi(t.vi)}</li>`).join("")}</ol></div></section>`,
      /* Let's write, page 46: set your own times */
      myday: (x) => `<section class="field on-pale" data-part="myday"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">写一写</span> Viết giờ của mình</h3></div>
        <p class="lead">Ba câu trong phần viết của sách. Đặt giờ thật của bạn, đọc to câu, rồi chép vào vở.</p><ol class="md">${x.myday.map((r, i) => `<li data-i="${i}"></li>`).join("")}</ol></div></section>`,
      /* the mini story, page 46 */
      story: (x) => `<section class="field" data-part="story"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">小故事</span> Truyện nhỏ: bây giờ là mấy giờ?</h3></div>
        <p class="lead">Cùng một lúc mà mỗi nơi trên thế giới một giờ khác nhau. Chạm từng tranh để nghe.</p>
        <ol class="sto">${x.story.map((s) => `<li><button type="button" data-say="${esc(s.say)}"><img src="${s.image}" alt=""><span class="sto-ck">${C.draw(...s.t)}</span><b>${zh(s.zh)}</b><span class="sto-say">${rich(s.say)}</span></button>${vi(s.vi)}</li>`).join("")}</ol>
        <p class="sto-q">${zh("北极现在几点？")} <span class="vi">Ở Bắc Cực, giờ trong truyện là do trang này tự chọn. Bạn đoán giờ khác cũng được!</span></p></div></section>`,
      /* live clocks: the real time in four places now */
      world: (x) => `<section class="field on-main" data-part="world"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">世界的钟</span> Đồng hồ thế giới, ngay lúc này</h3></div>
        <p class="lead">Bốn chiếc đồng hồ chạy theo giờ thật ở bốn nơi. Hỏi bạn ${zh("北京现在几点？")} rồi chạm đồng hồ để nghe câu trả lời.</p>
        <ul class="wc">${x.world.map((w, i) => `<li><button type="button" data-w="${i}"></button></li>`).join("")}</ul></div></section>`,
      /* the book's test, part 1, page 48: listen, choose A, B or C */
      booktest: (x) => `<section class="field" data-part="booktest"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">听一听</span> Nghe rồi chọn hình đúng</h3></div>
        <p class="lead">Câu 1 đến 3: bấm nghe, rồi chạm vào hình A, B hoặc C.</p>
        <ol class="bt">${x.test.map((t, i) => `<li data-i="${i}"><div class="bt-q"><b>${i + 1}</b><button class="btn btn-m" type="button" data-say="${esc(t.say)}">Nghe câu ${i + 1}</button></div>
          <div class="bt-o">${t.o.map(([k, v]) => `<button type="button" data-k="${k}">${Array.isArray(v) ? C.draw(...v) : C.cal(v)}<span>${k}</span></button>`).join("")}</div><p class="fb" aria-live="polite"></p></li>`).join("")}</ol></div></section>`,
      /* the book's test, part 2: choose the word for the gap */
      bookread: (x) => `<section class="field on-pale" data-part="bookread"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">读一读</span> Đọc rồi chọn từ</h3></div>
        <p class="lead">Câu 4 đến 7: nhìn hình, đọc câu, rồi chạm vào chữ cái của từ điền vào chỗ trống.</p>
        <ul class="rb">${x.bank.map(([k, w]) => `<li><b>${k}</b> ${zh(w)}</li>`).join("")}</ul>
        <ol class="rd" start="4">${x.read.map((r, i) => `<li data-i="${i}"><div class="rd-pic">${r.image ? `<img src="${r.image}" alt="">` : C.draw(...r.clock, { tilt: r.tilt || 0 })}</div>
          <div class="rd-txt"><p class="rd-zh"><span>A：</span>${rich(r.q[0])}</p><p class="rd-zh"><span>B：</span>${rich(r.q[1])}</p><div class="row">${x.bank.map(([k]) => `<button type="button" class="tf rd-k" data-k="${k}">${k}</button>`).join("")}</div><p class="fb" aria-live="polite"></p></div></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      clockgame(sec) {
        let t = store.get("cg", [11, 10]), goal = null; const face = $(".cg-face", sec), fb = $(".fb", sec);
        const draw = () => { const [h, m] = t; face.innerHTML = C.draw(h, m, { cls: "big" }); $(".cg-dig", sec).textContent = C.hm(h, m); $(".cg-zh", sec).innerHTML = goal ? "？" : rich(line(h, m)); };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const k = b.dataset.k;
          if (k === "say") { if (goal) tell(...goal); else tell(...t); return; }
          if (k === "quiz") { if (goal) { const ok = goal[0] % 12 === t[0] % 12 && goal[1] === t[1]; fb.innerHTML = ok ? `Đúng rồi! ${rich(line(...goal))}` : `Chưa đúng. Nghe lại rồi quay kim tiếp nhé.`; if (ok) { goal = null; b.textContent = "Đố mình"; tell(...t); } else tell(...goal); draw(); return; }
            goal = [1 + Math.floor(Math.random() * 12), 5 * Math.floor(Math.random() * 12)]; b.textContent = "Kiểm tra"; fb.textContent = "Nghe giờ bí mật, quay kim cho đúng rồi bấm Kiểm tra."; draw(); tell(...goal); return; }
          const [w, d] = k.split(":"); let [h, m] = t; if (w === "h") h = ((h - 1 + +d + 12) % 12) + 1; else { m += +d; if (m >= 60) { m -= 60; h = (h % 12) + 1; } if (m < 0) { m += 60; h = ((h + 10) % 12) + 1; } }
          t = [h, m]; store.set("cg", t); draw(); });
        draw();
      },
      iamclock(sec) {
        const T = [[3, 0], [6, 0], [9, 0], [12, 0], [12, 15], [6, 45], [9, 30], [12, 30]]; let i = 0, open = false;
        const draw = () => { const [h, m] = T[i]; $(".ic-ask", sec).innerHTML = `<p class="ic-zh">${rich(C.say(h, m))}</p><p class="ic-dig">${C.hm(h, m)}</p><div class="row"><button class="btn btn-m" type="button" data-ic="say">Nghe</button><button class="btn btn-a" type="button" data-ic="show">Xem tay</button><button class="btn btn-line" type="button" data-ic="next">Giờ khác</button></div>`;
          $(".ic-fig", sec).innerHTML = open ? C.stick(h, m) : '<p class="ic-wait">？</p>'; };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-ic]"); if (!b) return; const a = b.dataset.ic;
          if (a === "next") { i = (i + 1) % T.length; open = false; draw(); tell(...T[i], []); } else if (a === "show") { open = true; draw(); } else tell(...T[i], []); });
        draw();
      },
      myday(sec, x) {
        const S = store.get("myday", {}), t = x.myday.map((r) => S[r.key] || r.start || now());
        const row = (r, i) => { const [h, m] = t[i]; return `${C.draw(h, m, { cls: "md-ck" })}<div class="md-b"><p class="md-vi">${esc(r.vi)}</p><p class="md-zh">${rich(`${r.frame[0]}${C.say(h, m)}${r.frame[1] || "。"}`)}</p>
          <div class="md-keys"><button type="button" class="key" data-d="h:-1" aria-label="Sớm hơn một giờ">−</button><b>${C.hm(h, m)}</b><button type="button" class="key" data-d="h:1" aria-label="Muộn hơn một giờ">+</button><button type="button" class="key is-m" data-d="m:-5" aria-label="Sớm hơn năm phút">−5′</button><button type="button" class="key is-m" data-d="m:5" aria-label="Muộn hơn năm phút">+5′</button>
          <button class="btn btn-m" type="button" data-d="say">Nghe</button>${r.key === "now" ? '<button class="btn btn-line" type="button" data-d="now">Giờ bây giờ</button>' : ""}</div></div>`; };
        const draw = (i) => { $(`[data-i="${i}"]`, sec).innerHTML = row(x.myday[i], i); };
        x.myday.forEach((_, i) => draw(i));
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (!b) return; const i = +b.closest("li").dataset.i, r = x.myday[i], d = b.dataset.d; let [h, m] = t[i];
          if (d === "say") { K.say([r.frame[0], ...C.parts(h, m), r.frame[1] || ""].filter(Boolean)); return; }
          if (d === "now") [h, m] = now(); else { const [w, n] = d.split(":"); if (w === "h") h = ((h % 12) + 12 + +n - 1) % 12 + 1; else { m += +n; if (m >= 60) { m -= 60; h = (h % 12) + 1; } if (m < 0) { m += 60; h = ((h + 10) % 12) + 1; } } }
          t[i] = [h, m]; S[r.key] = t[i]; store.set("myday", S); draw(i); });
      },
      world(sec, x) {
        const draw = () => x.world.forEach((w, i) => { const [h, m] = C.now(w.zone), b = $(`[data-w="${i}"]`, sec); b.dataset.t = `${h}:${m}`; b.innerHTML = `${C.draw(h, m)}<b>${zh(w.zh)}</b><span class="wc-vi">${esc(w.vi)} · ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}</span><span class="wc-zh">${rich(`${w.zh}${line(h, m)}`)}</span>`; });
        live(sec, draw);
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-w]"); if (!b) return; const w = x.world[+b.dataset.w], [h, m] = b.dataset.t.split(":").map(Number); tell(h, m, [w.zh, "现在"]); });
      },
      booktest(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const li = b.closest("li"), t = x.test[+li.dataset.i], ok = b.dataset.k === t.a;
          if (!ok) { b.disabled = true; b.classList.add("is-wrong"); $(".fb", li).textContent = "Chưa đúng. Nghe lại một lần nữa nhé."; K.say(t.say); return; }
          $$("[data-k]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y === b); });
          $(".fb", li).innerHTML = `Đúng rồi! ${rich(t.say)}: ${esc(t.vi)}. ${esc(t.why || "")}`; K.say(t.say); });
      },
      bookread(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const li = b.closest("li"), r = x.read[+li.dataset.i], ok = b.dataset.k === r.a;
          if (!ok) { b.disabled = true; b.classList.add("is-wrong"); $(".fb", li).textContent = "Chưa hợp. Đọc lại cả câu nhé."; return; }
          $$("[data-k]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y === b); });
          $(".fb", li).innerHTML = `Đúng rồi! ${rich(r.full)} ${hear(r.full)} <span>${esc(r.vi)}</span>`; K.say(r.full); });
      },
    },
  };
};
