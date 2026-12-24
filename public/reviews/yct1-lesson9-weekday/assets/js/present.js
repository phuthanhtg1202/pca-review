/* YCT 1 Lesson 9 on the class screen, one class session for children. Each part is a stone on the panda's way across the river:
   课文 1   birthday words come out of the blur, the party talk, 几月几号, month before day, build the sentence, write
   课文 2   hear each word first, the seven days as a table, the talk, 星期几, 喜欢, hear-and-answer
   故事     the panda's week day by day (picture, sentence, meaning), all the story words on one wall, day first, yì tiān, build a sentence
   儿歌     the chant line by line and then all together, the book's test (pick the picture), ask a neighbour (blanks stay on the review page)
   复习     match, three stones of the river walk, can-do, the end */
PcaPresent.start({
  coverArt: () => "", me: "yueyue", endImage: "assets/img/hero.webp", endSay: "同学们，明天见！", mapTitle: "Gấu trúc qua sông",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><ellipse class="r" cx="24" cy="31" rx="21" ry="11"/><ellipse class="o" cx="24" cy="27" rx="18" ry="11"/><path class="w" d="M15 25c3-4 8-5 12-4"/><circle class="d" cx="24" cy="15" r="6"/><circle class="d" cx="18.5" cy="10.5" r="2.6"/><circle class="d" cx="29.5" cy="10.5" r="2.6"/></svg>',
  covers: {
    1: { zh: "几月几号？", title: "Sinh nhật Nguyệt Nguyệt là ngày nào?", say: "你的生日是几月几号？" },
    2: { zh: "星期几？", title: "Hôm nay thứ mấy?", say: "今天星期几？" },
    3: { zh: "熊猫的一周", title: "Truyện: một tuần của gấu trúc", say: "熊猫的一周" },
    4: { zh: "星期歌", title: "Cùng hát, rồi làm bài kiểm tra trong sách", say: "星期歌" },
    big: { zh: "一周", title: "Gấu trúc qua sông", sub: "Ôn cả bài 9", say: "一周有七天。" },
  },
  replies: [["今天星期几？", "今天星期五。", "Hôm nay thứ Sáu."], ["明天星期几？", "明天星期六。", "Ngày mai thứ Bảy."], ["你喜欢星期几？", "我喜欢星期天。", "Tớ thích Chủ nhật."]],
  teams: ["Đội Gấu Trúc", "Đội Cây Tre"],
  kinds: {
    /* the mini story: one day per slide, the day's stone, the picture and the sentence; the meaning comes on the second tap */
    week(_, { add, ch, K }) {
      const L = ch.L, D = K.U.days, hearB = (t, w) => `<button type="button" class="p-hear" data-say="${K.esc(t)}" data-who="${w}"><span>Nghe</span></button>`;
      L.dialogue.forEach(([w, t, v], i) => add(`Ngày ${i + 1}`, 2, (f) => `<article class="duo s-week"><figure class="pic"><img src="${L.panels[i]}" alt=""></figure><div class="txt"><p class="wk-stone"><b>${K.zh(D[i][0])}</b><span>${K.esc(D[i][1])}</span></p><p class="tw is-long">${K.zh(t)}</p>${hearB(t, w)}${f >= 1 ? `<p class="w-vi${f === 1 ? " is-new" : ""}">${K.esc(v)}</p>` : ""}</div></article>`, () => [[t, w]]));
    },
    /* the chant: one line per slide (picture, then meaning), then the whole song with the line that is sung lit up */
    chant(_, { add, tap, ch, K }) {
      const C = ch.L.chant, hearB = (t) => `<button type="button" class="p-hear" data-say="${K.esc(t)}"><span>Nghe</span></button>`;
      C.forEach((l, i) => add(`Bài hát ${i + 1}`, 2, (f) => `<article class="duo s-tw s-chant"><figure class="pic"><img src="${l.image}" alt=""></figure><div class="txt"><p class="tw is-long">${K.zh(l.zh)}</p>${hearB(l.zh)}${f >= 1 ? `<p class="w-vi${f === 1 ? " is-new" : ""}">${K.esc(l.vi)}</p>` : ""}</div></article>`, () => l.zh));
      const sing = tap((m) => K.say(C.map((l) => [l.zh]), { slow: m === "slow", each: (i) => document.querySelectorAll(".ch-all li").forEach((r, j) => r.classList.toggle("is-on", i === j)) }));
      add("Cả bài hát", 1, () => `<article class="s-twall"><h2>${K.zh("星期歌")}</h2><ol class="tw-all ch-all">${C.map((l) => `<li><p class="tw">${K.zh(l.zh)}</p></li>`).join("")}</ol><div class="row"><button type="button" class="p-btn"${sing("slow")}>Hát chậm</button><button type="button" class="p-btn"${sing("")}>Hát cùng nhau</button></div></article>`);
    },
    /* the book's test: listen or read, then pick the picture */
    booktest(_, { choose, ch, K }) {
      ch.L.test.forEach((t, i) => choose(t.kind === "listen" ? "Nghe rồi chọn hình" : "Đọc rồi chọn hình",
        t.kind === "listen" ? `<span class="bm-n">${i + 1}</span>Nghe, rồi chọn hình đúng.` : `<span class="bm-n">${i + 1}</span>${K.rich(t.say)}<small>Hình nào hợp với câu này?</small>`,
        t.pics, t.pics[t.a], { first: t.kind === "listen" ? t.say : "", html: (p) => `<img src="${p}" alt=""><b>${"ABCD"[t.pics.indexOf(p)]}</b>`, after: `${K.rich(t.say)} ${K.esc(t.why)}`, say: t.say, cls: `is-pics n${t.pics.length}` }));
    },
  },
  flow: {
    1: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "words:listen", "structure:1", "dialogue", "structure:2", "structure:3", "reply"],
    3: ["cover", "week", "wall", "structure:1", "structure:2"],
    4: ["cover", "chant", "booktest", "pair"],
    big: ["match", "day:1-4", "cando", "end"],
  },
  end: "Gấu trúc đã qua sông. Hẹn gặp lại ở bài 10!",
});
