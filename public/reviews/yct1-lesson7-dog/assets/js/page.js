/* YCT 1 Lesson 7: a Sunday pet show in the park. Xingxing meets Earth pets for the first time and asks whose each one is.
   The parts are paw prints across the grass; the open one is stamped in sunny yellow. A right answer prints a paw.
   Signature: the owner game (tap a pet, then its owner) and the zodiac finder (type a birth year, meet your animal). */
window.PCA_PAGE = ({ K, U, esc, rich, zh, py, vi, hear, toneLine, store, btn, $, $$ }) => {
  const M = U.meta, Z = U.zodiac, C = U.cast;
  const PAW = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><ellipse class="st" cx="24" cy="31" rx="11" ry="9.5"/><ellipse class="st" cx="11" cy="19" rx="4.6" ry="6"/><ellipse class="st" cx="19.5" cy="11" rx="4.6" ry="6.2"/><ellipse class="st" cx="28.5" cy="11" rx="4.6" ry="6.2"/><ellipse class="st" cx="37" cy="19" rx="4.6" ry="6"/></svg>';
  /* the animal of a year: the book starts the wheel at 1972 (鼠) */
  const animal = (y) => Z.list[(((y - Z.from) % 12) + 12) % 12];
  const zcard = (z, big) => `<div class="ztag${big ? " is-big" : ""}"><img src="${z[3]}" alt=""><p class="zt-zh">${zh(z[0])}</p><p class="zt-vi">${esc(z[1])}</p><p class="zt-vn">Việt Nam: ${esc(z[2])}</p><button class="btn btn-m" type="button" data-say="我属${z[0]}。">${zh(`我属${z[0]}。`)}</button></div>`;
  const tag = (z) => `<div class="tag"><span class="tag-hole" aria-hidden="true"></span>${z ? `<p>${zh(`我属${z[0]}`)}</p><small>${esc(z[1])}</small>` : `<p>${zh("这是谁的狗？")}</p><small>${esc(M.titleVi)}</small>`}</div>`;
  const saved = () => { const y = +store.get("year", 0); return y >= 1900 && y <= 2100 ? animal(y) : null; };
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật các thẻ từ, rồi dẫn Tinh Tinh đi một vòng công viên, in đủ sáu dấu chân."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò nhỏ, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PAW, walk: { zh: "小脚印", vi: "Đi một vòng công viên, in sáu dấu chân" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="land-in"><div class="land-ask"><p class="land-kick">YCT 1 · Bài 7 · Ngày hội thú cưng</p><h1><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.title)}</button></h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
        <div class="collar" id="landTag" aria-live="polite">${tag(saved())}</div></div>`,
    nav: (p) => `${PAW}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "owners", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["guess", "talk", "grammar", "chant", "words", "strokes", "practice"], 4: ["zodiac", "talk", "grammar", "practice"], 5: ["booktest", "bookread", "tricky", "practice"] },
    parts: {
      /* the owner game: tap a pet, then its owner */
      owners: () => `<section class="field on-pale" data-part="owners"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">谁的？</span> Ai là chủ?</h3></div>
        <p class="lead">Chạm một con vật, rồi chạm người chủ của nó. Nghe câu ${zh("这是…的…。")} và đọc to theo nhé.</p><div class="own"></div></div></section>`,
      /* Let's guess, page 31: a little of a picture shows; guess, then ask whose it is */
      guess: (x) => `<section class="field on-pale" data-part="guess"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">猜一猜</span> Đoán xem con gì</h3></div>
        <p class="lead">Mỗi ô chỉ hé một góc nhỏ. Hỏi bạn ${zh("这是什么？")} rồi chạm ô để xem bạn đoán đúng không.</p>
        <ul class="gs">${x.guess.map((g, i) => `<li><button type="button" data-g="${i}" aria-expanded="false"><span class="gs-pic"><img src="${g.image}" alt="" style="object-position:${g.peek};transform-origin:${g.peek}"></span><span class="gs-a">${zh(`这是${g.zh}。`)}<small>${esc(g.vi)}</small></span><span class="gs-q">?</span></button></li>`).join("")}</ul>
        <div class="gs-box"><p><b>A:</b> ${zh("这是什么？")} <b>B:</b> ${zh("这是狗。")}</p><p><b>A:</b> ${zh("这是谁的狗？")} <b>B:</b> ${zh("这是我的狗。")}</p><p class="vi">Đổi 这 thành 那 khi hình ở xa, đổi 狗 thành con vật bạn đoán.</p></div></div></section>`,
      /* the chant 动物歌, page 32 */
      chant: (x) => `<section class="field on-main twist chant" data-twist><div class="wrap">
        <div class="h3"><h3><span lang="zh-CN">动物歌</span> Bài hát các con vật</h3><div class="row"><button class="${btn.a}" type="button" data-twist-play>Hát mẫu</button><button class="${btn.line}" type="button" data-twist-play="slow">Hát chậm</button></div></div>
        <p class="lead">Đội mũ con vật (hoặc giơ tay làm tai), vừa hát vừa làm tiếng kêu. Câu cuối cả lớp đuổi nhau một vòng!</p>
        <ol>${x.twister.map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><button type="button" data-say="${t.zh}">${toneLine(K.pinyinOf(t.zh), { w: 90, h: 64, cls: "light" })}<span class="tw-zh">${zh(t.zh)}</span></button>${vi(t.vi)}</li>`).join("")}</ol></div></section>`,
      /* Chinese culture, page 31: the 12 animals, and the finder */
      zodiac: () => `<section class="field" data-part="zodiac"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">十二生肖</span> Mười hai con giáp</h3></div>
        <p class="lead">Chạm một con giáp để nghe. Rồi nhập năm sinh của bạn, của bố, của mẹ để biết mỗi người tuổi con gì.</p>
        <ol class="zd">${Z.list.map((z, i) => `<li><button type="button" data-z="${i}"><img src="${z[3]}" alt=""><b>${zh(z[0])}</b><span>${esc(z[1])}</span><small>${[0, 1, 2, 3].map((k) => Z.from + i + 12 * k).join(" ")}</small></button></li>`).join("")}</ol>
        <div class="zf"><form class="zf-in"><label for="zYear">Năm sinh</label><input id="zYear" inputmode="numeric" maxlength="4" placeholder="2018" value="${esc(store.get("year", ""))}"><button class="btn btn-a" type="submit">Tìm con giáp</button>
          <p class="zf-note">Sinh vào tháng 1 hoặc đầu tháng 2, trước Tết? Hỏi bố mẹ nhé, có thể bạn thuộc con giáp của năm trước.</p></form><div class="zf-out" aria-live="polite">${saved() ? zcard(saved(), true) : ""}</div></div>
        <p class="zd-vn">Con giáp Việt Nam gần giống Trung Quốc, chỉ khác ba con: Sửu là con trâu (Trung Quốc: 牛 con bò), Mão là con mèo (Trung Quốc: 兔 con thỏ), Mùi là con dê (Trung Quốc: 羊 con cừu).</p></div></section>`,
      /* the book's test, part 1, page 33: listen, look at the picture, true or false */
      booktest: (x) => `<section class="field" data-part="booktest"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">听一听</span> Nghe rồi nhìn hình: đúng hay sai?</h3></div>
        <p class="lead">Câu 1 đến 4: bấm nghe, nhìn hình, rồi chọn đúng hay sai.</p>
        <ol class="bt">${x.test.map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><div class="bt-q"><button class="btn btn-m" type="button" data-say="${esc(t.say)}">Nghe câu ${i + 1}</button><p class="bt-say" hidden>${rich(t.say)}</p>
          <div class="row"><button type="button" class="tf" data-tf="Đúng">✓ Đúng</button><button type="button" class="tf" data-tf="Sai">✗ Sai</button></div><p class="fb" aria-live="polite"></p></div></li>`).join("")}</ol></div></section>`,
      /* the book's test, part 2: read a sentence, find its picture A–D */
      bookread: (x) => `<section class="field on-pale" data-part="bookread"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">读一读</span> Đọc câu, tìm hình</h3></div>
        <p class="lead">Câu 5 đến 8: đọc câu, rồi chạm vào chữ cái của hình hợp với câu.</p>
        <ul class="rp">${x.pics.map(([k, src]) => `<li><img src="${src}" alt=""><b>${k}</b></li>`).join("")}</ul>
        <ol class="rd" start="5">${x.read.map((r, i) => `<li data-i="${i}"><p class="rd-zh">${rich(r.zh)} ${hear(r.zh)}</p><div class="row">${x.pics.map(([k]) => `<button type="button" class="tf rd-k" data-k="${k}">${k}</button>`).join("")}</div><p class="fb" aria-live="polite"></p></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      owners(sec) {
        const host = $(".own", sec), O = U.owners, R = K.shuffle(O.map((_, i) => i)); let pick = -1, done = [], bad = -1;
        const draw = () => { host.innerHTML = `<div class="own-cols"><ul class="own-pets">${O.map((o, i) => `<li><button type="button" data-p="${i}" class="${done.includes(i) ? "is-got" : i === pick ? "is-on" : ""}"${done.includes(i) ? " disabled" : ""}><img src="${o.image}" alt="">${zh(o.pet)}</button></li>`).join("")}</ul>
            <ul class="own-who">${R.map((i) => { const c = C[O[i].who]; return `<li><button type="button" data-w="${i}" class="${done.includes(i) ? "is-got" : bad === i ? "is-wrong" : ""}"${done.includes(i) ? " disabled" : ""}><img src="${c.image}" alt="">${zh(c.zh)}</button></li>`; }).join("")}</ul></div>
            <p class="own-say" aria-live="polite">${done.length ? `${rich(O[done[done.length - 1]].say)} ${vi(O[done[done.length - 1]].vi)}` : ""}</p>
            <p class="fb">${done.length === O.length ? "Tìm đủ chủ cho cả bốn con vật rồi! Chỉ vào từng con và nói 这是…的…。" : bad >= 0 ? "Chưa đúng chủ. Thử người khác nhé." : pick < 0 ? "Chạm một con vật trước." : "Giờ chạm vào người chủ."}</p>${done.length === O.length ? '<button class="btn btn-m" type="button" data-again>Chơi lại</button>' : ""}`; };
        host.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
          if ("again" in d) { done = []; pick = bad = -1; } else if ("p" in d) { pick = +d.p; bad = -1; K.say(`这是谁的${O[pick].pet}？`); }
          else if ("w" in d && pick >= 0) { if (+d.w === pick) { done.push(pick); K.say(O[pick].say); pick = bad = -1; } else bad = +d.w; }
          draw(); });
        draw();
      },
      guess(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; b.setAttribute("aria-expanded", "true"); K.say(`这是${x.guess[+b.dataset.g].zh}。`); });
      },
      zodiac(sec) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-z]"); if (b) { const z = Z.list[+b.dataset.z]; K.say(z[0]); } });
        $(".zf-in", sec).addEventListener("submit", (e) => { e.preventDefault(); const y = parseInt($("#zYear", sec).value, 10), out = $(".zf-out", sec);
          if (!(y >= 1900 && y <= 2100)) { out.innerHTML = '<p class="fb">Nhập năm sinh có bốn chữ số, ví dụ 2018.</p>'; return; }
          store.set("year", String(y)); const z = animal(y); out.innerHTML = zcard(z, true); $$(".zd button", sec).forEach((b) => b.classList.toggle("is-me", Z.list[+b.dataset.z] === z));
          const l = $("#landTag"); if (l) l.innerHTML = tag(z); K.say(`我属${z[0]}。`); });
        const s = saved(); if (s) $$(".zd button", sec).forEach((b) => b.classList.toggle("is-me", Z.list[+b.dataset.z] === s));
      },
      booktest(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-tf]"); if (!b) return; const li = b.closest("li"), t = x.test[+li.dataset.i], ok = b.dataset.tf === t.a;
          $$("[data-tf]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y.dataset.tf === t.a); y.classList.toggle("is-wrong", y === b && !ok); });
          $(".bt-say", li).hidden = false;
          $(".fb", li).innerHTML = `${ok ? "Đúng rồi! " : `Đáp án: ${t.a}. `}${esc(`“${t.vi}”. `)}${esc(t.why)}`; K.say(t.say); });
      },
      bookread(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const li = b.closest("li"), r = x.read[+li.dataset.i], ok = b.dataset.k === r.a;
          if (!ok) { b.disabled = true; b.classList.add("is-wrong"); $(".fb", li).textContent = "Chưa hợp. Nhìn lại các hình nhé."; return; }
          $$("[data-k]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y === b); });
          $(".fb", li).innerHTML = `Đúng rồi! ${esc(`“${r.vi}”. `)}${esc(r.why)}`; K.say(r.zh); });
      },
    },
  };
};
