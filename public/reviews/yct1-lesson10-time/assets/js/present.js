/* YCT 1 Lesson 10 on the class screen, one class session for children (about 50 slides). Each part runs its own way:
   读一读 1  the three words out of a blur, the talk at home, 现在几点, the book's eight pair-work clocks read one by one, 两点, write 点 and 分
   读一读 2  hear each word first, the talk on the football pitch, 明天几点见, 早上 + time, 太…了, "I am the clock", pairs make a date, write 见 and 早
   唱一唱     the song line by line and all together, the teacher's questions, 我七点去学校, 我早上六点起床, the three writing lines, write 现 and 在
   小故事     the four story pictures one by one, the talk on the saucer, place + 现在几点, the live clocks of four places
   练一练     the book's three listening items, then its four reading gaps
   复习       match, six stops of the day, can-do clocks
   `clock`, `iamclock`, `song`, `myday`, `story`, `world`, `booktest` and `bookread` are this lesson's own slide kinds. */
PcaPresent.start({
  me: "yueyue", endSay: "明天见！", endImage: "assets/img/hero.webp", mapTitle: "Một ngày, một vòng quanh thế giới",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="st" cx="24" cy="24" r="20"/><path class="st-in" d="M24 24V11M24 24l8 5" stroke-width="4" stroke-linecap="round" fill="none"/></svg>',
  covers: {
    1: { title: "Tinh Tinh không biết xem đồng hồ!" },
    2: { zh: "明天几点见？", tone: "míng tiān jǐ diǎn jiàn", title: "Hẹn giờ tập bóng", say: "明天几点见？" },
    3: { zh: "现在几点？", tone: "xiàn zài jǐ diǎn", title: "Cùng hát, rồi kể giờ của mình", say: "现在几点？" },
    4: { zh: "北京现在几点？", tone: "Běi jīng xiàn zài jǐ diǎn", title: "Bay một vòng quanh thế giới", say: "北京现在几点？" },
    5: { title: "Làm bài trong sách nào!" },
    big: { zh: "现在几点？", tone: "xiàn zài jǐ diǎn", title: "Ôn lại cả ngày hôm nay", sub: "Ôn cả bài 10", say: "现在几点？" },
  },
  plan: { 1: [["现在几点", "Hỏi giờ, đọc giờ"], ["明天几点见", "Hẹn giờ gặp nhau"], ["唱一唱", "Hát và kể giờ của mình"], ["小故事", "Giờ ở bốn nơi trên thế giới"], ["考考你", "Bài kiểm tra trong sách"]] },
  kinds: {
    /* the book's pair-work clocks: see the clock, say it, then Next shows it */
    clock(_, { add, ch, K }) { const C = window.PCA_CLOCK, T = ch.L.grammar[1].table.slice(1).map(([d]) => d.split(":").map(Number));
      add("Đọc giờ", T.length * 2, (f) => { const [h, m] = T[f >> 1], o2 = f % 2; return `<article class="duo s-ck"><figure class="pic is-clock">${C.draw(h, m)}</figure><div class="txt"><p class="ask">${o2 ? "" : `<span class="bm-n">${(f >> 1) + 1}</span>Đồng hồ chỉ mấy giờ? Cả lớp nói!`}</p><p class="ck-dig">${C.hm(h, m)}</p>${o2 ? `<div class="is-new"><p class="w-zh">${K.rich(`现在${C.say(h, m)}。`)}</p></div>` : ""}</div></article>`; }, (f) => (f % 2 ? `现在${window.PCA_CLOCK.say(...T[f >> 1])}。` : "")); },
    /* "I am the clock": read the time, everyone makes it with their arms, Next shows the arms */
    iamclock(_, { add, K }) { const C = window.PCA_CLOCK, T = [[3, 0], [6, 0], [9, 0], [12, 0], [12, 15], [6, 45]];
      add("Mình là đồng hồ", T.length * 2, (f) => { const [h, m] = T[f >> 1], o2 = f % 2; return `<article class="duo s-ic"><figure class="pic is-clock">${o2 ? C.stick(h, m) : '<p class="ic-wait">？</p>'}</figure><div class="txt"><h2>Cả lớp đứng lên, giơ tay làm kim đồng hồ!</h2><p class="w-zh">${K.rich(C.say(h, m))}</p><p class="ck-dig">${C.hm(h, m)}</p>${o2 ? '<p class="w-vi is-new">Tay ngắn là kim giờ, tay dài là kim phút.</p>' : ""}</div></article>`; }, (f) => window.PCA_CLOCK.say(...T[f >> 1])); },
    /* the song 现在几点？, line by line, then all together */
    song(_, { add, tap, ch, K }) { const T = ch.L.twister, line = (t) => `<p class="tw${t.zh.length > 7 ? " is-long" : ""}">${K.zh(t.zh)}</p>`;
      T.forEach((t, i) => add(`Câu hát ${i + 1}`, 2, (f) => `<article class="duo s-tw"><figure class="pic"><img src="${t.image}" alt=""></figure><div class="txt">${K.toneLine(K.pinyinOf(t.zh), { w: 150, h: 120, cls: "light" })}${line(t)}
        <button type="button" class="p-hear" data-say="${K.esc(t.zh)}"><span>Nghe</span></button>${f ? `<div class="is-new"><p class="w-vi">${K.esc(t.vi)}</p></div>` : ""}</div></article>`, () => t.zh));
      const sing = tap((m) => K.say(T.map((t) => [t.zh]), { slow: m === "slow", each: (i) => document.querySelectorAll(".tw-all li").forEach((l, j) => l.classList.toggle("is-on", i === j)) }));
      add("Cả bài hát", 1, () => `<article class="s-twall"><h2>${K.rich("现在几点？")}</h2><ol class="tw-all">${T.map((t) => `<li>${line(t)}<p class="vi">${K.esc(t.vi)}</p></li>`).join("")}</ol>
        <div class="row"><button type="button" class="p-btn"${sing("slow")}>Hát chậm</button><button type="button" class="p-btn"${sing("")}>Vừa hát vừa xoay vòng</button></div></article>`); },
    /* Let's write, page 46: the three lines with gaps; Next fills each with Yueyue's times */
    myday(_, { add, K }) { const R = [["现在", "三点", "。", "Bây giờ là ba giờ."], ["我", "七点", "去学校。", "Tớ đi học lúc bảy giờ."], ["我早上", "六点", "起床。", "Tớ dậy lúc sáu giờ sáng."]];
      add("Viết giờ của mình", R.length + 1, (f) => `<article class="s-md"><h2>${f ? "Nguyệt Nguyệt viết thế này. Còn em thì sao?" : "Viết giờ của em vào chỗ trống"}</h2><ol>${R.map(([a, t, b, v], i) => `<li class="${i === f - 1 ? "is-new" : ""}"><p class="big">${K.rich(a)}<span class="gap${i < f ? " is-in" : ""}">${i < f ? K.rich(t) : ""}</span>${K.rich(b)}</p>${i < f ? `<p class="vi">${K.esc(v)}</p>` : ""}</li>`).join("")}</ol></article>`, (f) => (f ? R[f - 1].slice(0, 3).join("") : "")); },
    /* the mini story: one picture and its clock per step */
    story(_, { add, ch, K }) { const C = window.PCA_CLOCK, S = ch.L.story;
      add("Truyện nhỏ", S.length + 1, (f) => `<article class="s-sto"><h2>${K.rich("现在几点？")}</h2><ol>${S.map((s, i) => `<li class="${i < f ? "is-open" : ""}${i === f - 1 ? " is-new" : ""}"><img src="${s.image}" alt=""><b>${K.zh(s.zh)}</b>${i < f ? `<span class="ck">${C.draw(...s.t)}</span><p>${K.rich(s.say)}</p>` : ""}</li>`).join("")}</ol></article>`, (f) => (f ? S[f - 1].say : "")); },
    /* live clocks of four places; a tap reads one */
    world(_, { add, tap, ch, K }) { const C = window.PCA_CLOCK, W = ch.L.world, t = tap((i) => { const w = W[+i], [h, m] = C.now(w.zone); K.say([w.zh, "现在", ...C.parts(h, m)]); });
      add("Đồng hồ thế giới", 1, () => `<article class="s-wc"><h2>Ngay lúc này, mỗi nơi mấy giờ?</h2><ul>${W.map((w, i) => { const [h, m] = C.now(w.zone); return `<li><button type="button"${t(i)}>${C.draw(h, m)}<b>${K.zh(w.zh)}</b><span>${K.esc(w.vi)}</span><p>${K.rich(`${w.zh}现在${C.say(h, m)}。`)}</p></button></li>`; }).join("")}</ul></article>`); },
    /* the book's test, part 1: listen, choose A, B or C */
    booktest(_, { choose, ch }) { const C = window.PCA_CLOCK; ch.L.test.forEach((t, i) => choose("Nghe: hình nào?", `<span class="bm-n">${i + 1}</span>Nghe, rồi chọn hình đúng.`,
      t.o.map((o) => o[0]), t.a, { html: (k) => { const v = t.o.find((o) => o[0] === k)[1]; return `${Array.isArray(v) ? C.draw(...v) : C.cal(v)}<b>${k}</b>`; }, first: t.say, after: `${window.PcaKit.rich(t.say)} ${window.PcaKit.esc(t.vi)}`, say: t.say, cls: "is-bt" })); },
    /* the book's test, part 2: which word goes in the gap? */
    bookread(_, { choose, ch, K }) { const C = window.PCA_CLOCK, B = ch.L.bank; ch.L.read.forEach((r, i) => choose("Đọc: điền từ nào?", `${r.image ? "" : `<span class="rd-ck">${C.draw(...r.clock, { tilt: r.tilt || 0 })}</span>`}<span class="bm-n">${i + 4}</span><span class="rd-l">${K.rich(r.q[0])}</span><span class="rd-l">${K.rich(r.q[1])}</span>`,
      B.map((b) => b[0]), r.a, { html: (k) => `<b>${k}</b>${K.zh(B.find((b) => b[0] === k)[1])}`, img: r.image, after: `${K.rich(r.full)} ${K.esc(r.vi)}`, say: r.full, cls: "is-rd" })); },
  },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "table:2", "clock", "structure:3", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "structure:2", "structure:3", "iamclock", "pair", "write"],
    3: ["cover", "song", "dialogue", "structure:1", "structure:2", "myday", "write"],
    4: ["cover", "story", "dialogue", "structure:1", "world"],
    5: ["cover", "booktest", "bookread"],
    big: ["match", "day:0-3", "day:3-6", "cando", "end"],
  },
  end: "Hết một ngày, hết một vòng quanh thế giới. Tinh Tinh đã biết xem giờ rồi. Hẹn gặp lại ở bài 11!",
});
