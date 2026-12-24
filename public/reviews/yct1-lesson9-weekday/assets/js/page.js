/* YCT 1 Lesson 9: a panda crosses a river on seven stepping stones, one stone for each day of the week.
   On the landing the child taps the stone for today (the panda hops there and the page says today and tomorrow), marks the day they like,
   and sets their birthday on a cake. The navigation is a bamboo stalk, one node per part. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, store, btn, $, $$ }) => {
  const M = U.meta, D = U.days, NUM = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];
  const cn = (n) => (n <= 10 ? NUM[n] : n < 20 ? `十${NUM[n - 10]}` : `${NUM[Math.floor(n / 10)]}十${n % 10 ? NUM[n % 10] : ""}`);
  const real = () => (new Date().getDay() + 6) % 7;                         /* Monday is stone 0 */
  const today = () => store.get("today", real()), liked = () => store.get("like", 5), bday = () => store.get("bday", [1, 1]);
  const day = (i) => `星期${D[i][0]}`, LEN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const STONE = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><ellipse class="r" cx="24" cy="31" rx="21" ry="11"/><ellipse class="o" cx="24" cy="27" rx="18" ry="11"/><path class="w" d="M15 25c3-4 8-5 12-4"/><circle class="d" cx="24" cy="15" r="6"/><circle class="d" cx="18.5" cy="10.5" r="2.6"/><circle class="d" cx="29.5" cy="10.5" r="2.6"/></svg>';
  const stones = () => D.map(([n, v], i) => `<li class="${i === today() ? "is-today" : ""}${i === liked() ? " is-liked" : ""}" style="--i:${i}"><button type="button" class="stone" data-day="${i}" aria-pressed="${i === today()}" aria-label="${v}"><b lang="zh-CN">${n}</b><em>${v}</em></button>${i === today() ? `<img class="panda" src="assets/img/w-xiongmao.webp" alt="">` : ""}</li>`).join("");
  const dayLine = () => { const t = today(), m = (t + 1) % 7; return `<button type="button" class="rv-zh" data-say="今天${day(t)}，明天${day(m)}。">${zh(`今天${day(t)}，明天${day(m)}。`)}</button>${vi(`Hôm nay ${D[t][1].toLowerCase()}, ngày mai ${D[m][1].toLowerCase()}.`)}`; };
  const likeLine = () => `<button type="button" class="rv-zh is-small" data-say="我喜欢${day(liked())}。">${zh(`我喜欢${day(liked())}。`)}</button>${vi(`Tớ thích ${D[liked()][1].toLowerCase()}.`)}`;
  const bdLine = () => { const [m, d] = bday(); return `<button type="button" class="rv-zh" data-bday>${zh(`我的生日是${cn(m)}月${cn(d)}号。`)}</button>${vi(`Sinh nhật tớ là ngày ${d} tháng ${m}.`)}`; };
  const sayBday = () => { const [m, d] = bday(); K.say([["我的生日是"], [`${cn(m)}月`], [`${cn(d)}号`]]); };
  const opts = (n, at, f) => Array.from({ length: n }, (_, i) => `<option value="${i + 1}"${i + 1 === at ? " selected" : ""}>${f(i + 1)}</option>`).join("");
  const lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const PICK = "ABCD";
  return {
    names: {
      review: { time: "复习", zh: "一周", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật lại từ mới, rồi giúp gấu trúc nhảy qua bảy hòn đá."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: STONE, walk: { zh: "过河", vi: "Gấu trúc qua sông" }, guide: "assets/img/guide.webp",
    landing: () => `<div class="rv-in">
      <div class="rv-text"><figure class="rv-hero"><img src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}"></figure><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="rv-play">
        <div class="river"><h2>Hôm nay thứ mấy? Chạm một hòn đá.</h2><ol class="stones" aria-label="Bảy ngày trong tuần">${stones()}</ol>
          <div class="rv-say" aria-live="polite" data-line="day">${dayLine()}</div>
          <div class="rv-like"><button type="button" class="btn btn-plain" data-like>♥ Mình thích ngày này</button><div data-line="like">${likeLine()}</div></div></div>
        <div class="cake"><h2>Sinh nhật bạn là ngày nào?</h2><div class="cake-pick"><label>Tháng <select data-m>${opts(12, bday()[0], (n) => `${n} (${cn(n)}月)`)}</select></label><label>Ngày <select data-d>${opts(LEN[bday()[0] - 1], bday()[1], (n) => `${n} (${cn(n)}号)`)}</select></label></div>
          <div class="cake-say" aria-live="polite" data-line="bday">${bdLine()}</div><p class="cake-tip">Tháng trước, ngày sau: tiếng Trung ngược với tiếng Việt.</p></div>
      </div></div>`,
    start(root) {
      const redraw = () => { $(".stones", root).innerHTML = stones(); $('[data-line="day"]', root).innerHTML = dayLine(); $('[data-line="like"]', root).innerHTML = likeLine(); $('[data-line="bday"]', root).innerHTML = bdLine(); };
      root.addEventListener("click", (e) => {
        const s = e.target.closest("[data-day]");
        if (s) { store.set("today", +s.dataset.day); redraw(); const t = today(); K.say(`今天${day(t)}，明天${day((t + 1) % 7)}。`); const f = $(`[data-day="${t}"]`, root); if (f) f.focus({ preventScroll: true }); }
        else if (e.target.closest("[data-like]")) { store.set("like", today()); redraw(); K.say(`我喜欢${day(today())}。`); }
        else if (e.target.closest("[data-bday]")) sayBday();
      });
      root.addEventListener("change", (e) => {
        const ms = $("[data-m]", root), ds = $("[data-d]", root); if (e.target !== ms && e.target !== ds) return;
        const m = +ms.value, d = Math.min(+ds.value, LEN[m - 1]); if (e.target === ms) ds.innerHTML = opts(LEN[m - 1], d, (n) => `${n} (${cn(n)}号)`);
        store.set("bday", [m, d]); $('[data-line="bday"]', root).innerHTML = bdLine(); sayBday();
      });
    },
    nav: (p, cur, i) => `<span class="node n${i % 3}">${lesson(p) ? `<img src="${lesson(p).image}" alt="">` : ""}<b lang="zh-CN">${p.zh}</b></span><span class="nm"><time lang="zh-CN">${p.time}</time> ${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="wrap"><figure class="pond"><img src="${img}" alt=""></figure><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["week", "words", "grammar", "strokes", "practice"], 4: ["chant", "booktest", "fill", "pair", "strokes", "practice"] },
    parts: {
      /* the mini story as seven stones of a week: a picture and a sentence for each day */
      week: (x) => `<section class="field on-pale week" data-part="week"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">故事</span> Truyện ${zh("熊猫的一周")}</h3>
        <div class="row"><button class="btn btn-a" type="button" data-week-play>Nghe cả truyện</button><button class="btn btn-line" type="button" data-week-play="slow">Nghe chậm</button></div></div>
        <p class="lead">${esc(x.letter)} Đọc xong, thử kể lại một tuần của mình: 今天星期一，我……</p>
        <ol class="wk">${x.dialogue.map(([w, t, v], i) => `<li data-i="${i}"><img src="${x.panels[i]}" alt=""><span class="wk-day"><b lang="zh-CN">${D[i][0]}</b>${esc(D[i][1])}</span><button type="button" class="wk-zh" data-say="${esc(t)}" data-who="${w}">${zh(t)}</button>${vi(v)}</li>`).join("")}</ol></div></section>`,
      chant: (x) => `<section class="field on-pale chant" data-part="chant"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">儿歌</span> Bài hát ${zh("星期歌")}</h3>
        <div class="row"><button class="btn btn-a" type="button" data-chant-play>Hát mẫu</button><button class="btn btn-line" type="button" data-chant-play="slow">Hát chậm</button></div></div>
        <p class="lead">Nghe cả bài, rồi chạm từng dòng để hát theo. Hát xong, đổi hai câu cuối thành hôm nay, ngày mai và hôm qua thật của lớp mình (${zh("昨天")} là hôm qua).</p>
        <ol class="ch-lines">${x.chant.map((l, i) => `<li data-i="${i}"><img src="${l.image}" alt=""><div><button type="button" class="ch-zh" data-say="${esc(l.zh)}">${zh(l.zh)}</button>${vi(l.vi)}</div></li>`).join("")}</ol></div></section>`,
      /* the book's test, page 43: listen or read, then pick the picture */
      booktest: (x) => `<section class="field" data-part="booktest"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">测试</span> Bài kiểm tra trong sách</h3></div>
        <p class="lead">Câu 1 đến 3: nghe rồi chọn hình. Câu 4 đến 7: đọc câu rồi chọn hình hợp với câu.</p>
        <ol class="bt">${x.test.map((t, i) => `<li data-i="${i}"><div class="bt-q"><span class="bt-n">${i + 1}</span>${t.kind === "listen" ? `<button class="btn btn-m" type="button" data-say="${esc(t.say)}">Nghe câu ${i + 1}</button><p class="bt-say" hidden>${rich(t.say)}</p>` : `<p class="bt-word"><button type="button" data-say="${esc(t.say)}">${rich(t.say)}</button></p>`}</div>
          <ul class="bt-pics n${t.pics.length}">${t.pics.map((p, j) => `<li><button type="button" data-pic="${j}"><img src="${p}" alt=""><b>${PICK[j]}</b></button></li>`).join("")}</ul><p class="fb" aria-live="polite"></p></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      week(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-week-play]"); if (!b) return; const rows = $$(".wk > li", sec);
          K.say(x.dialogue.map((d) => [d[1], d[0]]), { slow: b.dataset.weekPlay === "slow", each: (i) => rows.forEach((r, j) => r.classList.toggle("is-on", j === i)), onEnd: () => rows.forEach((r) => r.classList.remove("is-on")) });
        });
      },
      chant(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-chant-play]"); if (!b) return; const rows = $$(".ch-lines li", sec);
          K.say(x.chant.map((l) => [l.zh]), { slow: b.dataset.chantPlay === "slow", each: (i) => rows.forEach((r, j) => r.classList.toggle("is-on", j === i)), onEnd: () => rows.forEach((r) => r.classList.remove("is-on")) });
        });
      },
      booktest(sec, x) {
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-pic]"); if (!b) return; const li = b.closest(".bt > li"), t = x.test[+li.dataset.i], j = +b.dataset.pic, ok = j === t.a;
          if (!ok && !li.dataset.miss) { li.dataset.miss = "1"; b.classList.add("is-wrong"); b.disabled = true; $(".fb", li).textContent = "Chưa đúng. Nghe hoặc đọc lại, rồi thử lần nữa."; return; }
          $$("[data-pic]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", +y.dataset.pic === t.a); });
          const s = $(".bt-say", li); if (s) s.hidden = false;
          $(".fb", li).innerHTML = `${ok ? "Đúng rồi! " : `Đáp án: hình ${PICK[t.a]}. `}“${esc(t.vi)}” ${esc(t.why)}`; K.say(t.say);
        });
      },
    },
  };
};
