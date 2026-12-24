/* YCT 1 Lesson 7 on the class screen, one class session for children (about 50 slides). Each part runs its own way:
   读一读 1  the four words out of a blur, the talk at the park gate, 这 and 那, 谁的, name + 的, the owner game, write 这 and 狗
   读一读 2  hear each word first, the talk by the stream, 这儿 and 那儿, 有很多 (你看 is on the review page), pairs point and talk, write 鱼 and 鸟
   猜一猜     six peeking pictures, the guessing talk, 这是什么, the chant 动物歌 line by line and all together, write 牛 and 羊
   十二生肖   the 12 paper-cut animals one by one, 你属什么, 我属…, ask a neighbour
   练一练     the book's four listening pictures, then its four reading sentences
   复习       match, two park stops, can-do paws
   `owners`, `guess`, `chant`, `zodiac`, `booktest` and `bookread` are this lesson's own slide kinds. */
PcaPresent.start({
  me: "yueyue", endSay: "小狗，再见！", endImage: "assets/img/hero.webp", mapTitle: "Một vòng công viên thú cưng",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><ellipse class="st" cx="24" cy="31" rx="11" ry="9.5"/><ellipse class="st" cx="11" cy="19" rx="4.6" ry="6"/><ellipse class="st" cx="19.5" cy="11" rx="4.6" ry="6.2"/><ellipse class="st" cx="28.5" cy="11" rx="4.6" ry="6.2"/><ellipse class="st" cx="37" cy="19" rx="4.6" ry="6"/></svg>',
  covers: {
    1: { title: "Chú cún nâu này của ai?" },
    2: { zh: "你看！", tone: "nǐ kàn", title: "Dưới suối có gì? Trên cây có gì?", say: "你看，这儿有很多小鱼。" },
    3: { zh: "这是什么？", tone: "zhè shì shén me", title: "Đoán con vật, rồi cùng hát!", say: "这是什么？" },
    4: { zh: "你属什么？", tone: "nǐ shǔ shén me", title: "Bạn tuổi con gì?", say: "你属什么？" },
    5: { title: "Làm bài trong sách nào!" },
    big: { zh: "这是谁的狗？", tone: "zhè shì shéi de gǒu", title: "Đi lại một vòng công viên", sub: "Ôn cả bài 7", say: "这是谁的狗？" },
  },
  plan: { 1: [["这是谁的狗", "Hỏi con vật là của ai"], ["这儿有很多小鱼", "Chỗ này, chỗ kia có gì"], ["猜一猜", "Đoán hình và hát bài con vật"], ["十二生肖", "Mười hai con giáp"], ["对不对", "Bài kiểm tra trong sách"]] },
  names: { 4: [["", "你属什么？", "Bạn tuổi con gì?"], ["", "我属…。", "Tớ tuổi con …"], ["", "你爸爸属什么？", "Bố bạn tuổi con gì?"], ["", "我爸爸属…。", "Bố tớ tuổi con …"]] },
  namesTitle: "Hai bạn một cặp, hỏi tuổi con gì",
  kinds: {
    /* tap a pet, see its owner; Next opens the next pair */
    owners(_, { add, K }) { const O = K.U.owners, C = K.U.cast;
      add("Ai là chủ?", O.length + 1, (f) => `<article class="s-own"><h2>${f ? "这是谁的？" : "Con vật nào của ai?"}</h2><ul>${O.map((o, i) => { const c = C[o.who]; return `<li class="${i < f ? "is-open" : ""}${i === f - 1 ? " is-new" : ""}"><img class="pet" src="${o.image}" alt="">${i < f ? `<img class="who" src="${c.image}" alt=""><p>${K.rich(o.say)}</p>` : `<p class="q">？</p>`}</li>`; }).join("")}</ul>${f ? `<p class="vi">${K.esc(O[f - 1].vi)}</p>` : ""}</article>`, (f) => (f ? O[f - 1].say : "")); },
    /* Let's guess: six peeking pictures; a tap (or Next) opens one */
    guess(_, { add, tap, ch, K }) { const G = ch.L.guess, open = new Set(), t = tap((i) => { open.add(+i); PcaShow.redraw(); K.say(`这是${G[i].zh}。`); });
      const s = add("Đoán xem", G.length + 1, () => `<article class="s-guess"><h2>${K.rich("这是什么？")}</h2><ul>${G.map((g, i) => `<li><button type="button" class="${open.has(i) ? "is-open" : ""}"${t(i)}><span class="pk"><img src="${g.image}" alt="" style="object-position:${g.peek};transform-origin:${g.peek}"></span><b>${open.has(i) ? K.rich(`这是${g.zh}。`) : "？"}</b></button></li>`).join("")}</ul></article>`);
      s.step = () => { const i = G.findIndex((_, j) => !open.has(j)); if (i < 0) return false; open.add(i); K.say(`这是${G[i].zh}。`); return true; }; s.reset = () => open.clear(); },
    /* the chant 动物歌, line by line, then all together */
    chant(_, { add, tap, ch, K }) { const T = ch.L.twister, line = (t) => `<p class="tw${t.zh.length > 6 ? " is-long" : ""}">${K.zh(t.zh)}</p>`;
      T.forEach((t, i) => add(`Câu hát ${i + 1}`, 2, (f) => `<article class="duo s-tw"><figure class="pic"><img src="${t.image}" alt=""></figure><div class="txt">${K.toneLine(K.pinyinOf(t.zh), { w: 150, h: 120, cls: "light" })}${line(t)}
        <button type="button" class="p-hear" data-say="${K.esc(t.zh)}"><span>Nghe</span></button>${f ? `<div class="is-new"><p class="w-vi">${K.esc(t.vi)}</p></div>` : ""}</div></article>`, () => t.zh));
      const sing = tap((m) => K.say(T.map((t) => [t.zh]), { slow: m === "slow", each: (i) => document.querySelectorAll(".tw-all li").forEach((l, j) => l.classList.toggle("is-on", i === j)) }));
      add("Cả bài hát", 1, () => `<article class="s-twall"><h2>${K.rich("动物歌")}</h2><ol class="tw-all">${T.map((t) => `<li>${line(t)}<p class="vi">${K.esc(t.vi)}</p></li>`).join("")}</ol>
        <div class="row"><button type="button" class="p-btn"${sing("slow")}>Hát chậm</button><button type="button" class="p-btn"${sing("")}>Hát và làm tiếng kêu</button></div></article>`); },
    /* the 12 paper-cut animals, one by one */
    zodiac(_, { add, tap, K }) { const Z = K.U.zodiac.list, open = new Set(), t = tap((i) => { open.add(+i); PcaShow.redraw(); K.say(Z[i][0]); });
      const s = add("Mười hai con giáp", Z.length + 1, () => `<article class="s-zod"><h2>${K.rich("十二生肖")}</h2><ol>${Z.map((z, i) => `<li><button type="button" class="${open.has(i) ? "is-open" : ""}"${t(i)}><img src="${z[3]}" alt=""><b>${open.has(i) ? K.zh(z[0]) : i + 1}</b><span>${open.has(i) ? K.esc(z[1]) : ""}</span></button></li>`).join("")}</ol></article>`);
      s.step = () => { const i = Z.findIndex((_, j) => !open.has(j)); if (i < 0) return false; open.add(i); K.say(Z[i][0]); return true; }; s.reset = () => open.clear(); },
    /* the book's test, part 1: listen, look, true or false */
    booktest(_, { choose, ch, K }) { ch.L.test.forEach((t, i) => choose("Nghe: đúng hay sai?", `<span class="bm-n">${i + 1}</span>Nghe, rồi nhìn hình. Đúng hay sai?`,
      ["Đúng", "Sai"], t.a, { img: t.image, first: t.say, html: (x) => (x === "Đúng" ? "✓ Đúng" : "✗ Sai"), after: `${K.rich(t.say)} ${K.esc(t.why)}`, say: t.say, cls: "is-tf" })); },
    /* the book's test, part 2: which picture goes with this sentence? */
    bookread(_, { choose, ch, K }) { const P = ch.L.pics; ch.L.read.forEach((r, i) => choose("Đọc: hình nào?", `<span class="bm-n">${i + 5}</span>${K.rich(r.zh)}<small>Câu này hợp với hình nào?</small>`,
      P.map((p) => p[0]), r.a, { html: (k) => `<img src="${P.find((p) => p[0] === k)[1]}" alt=""><b>${k}</b>`, after: `${K.rich(r.zh)} ${K.esc(r.vi)}`, say: r.zh, cls: "is-rd" })); },
  },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "structure:3", "owners", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "structure:2", "pair", "write"],
    3: ["cover", "guess", "dialogue", "structure:1", "chant", "write"],
    4: ["cover", "zodiac", "dialogue", "structure:1", "names"],
    5: ["cover", "booktest", "bookread"],
    big: ["match", "day:0-1", "day:3-4", "cando", "end"],
  },
  end: "Hết ngày hội rồi. Chú cún vẫy đuôi chào cả lớp. Hẹn gặp lại ở bài 8!",
});
